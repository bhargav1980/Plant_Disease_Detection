/**
 * PlantNetra Robust Offline Inference Engine
 * Stateful Strategy: Detects both Init-time AND Run-time failures.
 * Automatically migrates from WebGL to WASM if hardware-specific bugs (like "Reduce op") occur.
 */
import { LABELS, REMEDIES } from './constants';

const ort = (window as any).ort;

export interface AnalysisResult {
    disease: string;
    confidence: number;
    description: string;
    details: any;
}

if (ort) {
    ort.env.wasm.wasmPaths = '/';
    ort.env.wasm.numThreads = 1;
}

// Track provider status to avoid stuck loops
let sessionCache: Record<string, any> = {};
let failedProviders: Record<string, Set<string>> = {}; 

async function preprocessImage(imageSource: File | Blob | string): Promise<any> {
    let imgSrc: string;
    if (typeof imageSource === 'string') {
        imgSrc = imageSource;
    } else {
        imgSrc = URL.createObjectURL(imageSource);
    }

    const img = await loadImage(imgSrc);
    const canvas = document.createElement('canvas');
    canvas.width = 224;
    canvas.height = 224;
    const ctx = canvas.getContext('2d')!;
    ctx.drawImage(img, 0, 0, 224, 224);
    const imageData = ctx.getImageData(0, 0, 224, 224);
    const { data } = imageData;

    const mean = [0.485, 0.456, 0.406];
    const std  = [0.229, 0.224, 0.225];
    const float32 = new Float32Array(3 * 224 * 224);

    for (let c = 0; c < 3; c++) {
        for (let i = 0; i < 224 * 224; i++) {
            float32[c * 224 * 224 + i] = (data[i * 4 + c] / 255.0 - mean[c]) / std[c];
        }
    }

    if (typeof imageSource !== 'string') {
        URL.revokeObjectURL(imgSrc);
    }

    return new ort.Tensor('float32', float32, [1, 3, 224, 224]);
}

function softmax(arr: Float32Array | number[]): number[] {
    const max = Math.max(...arr);
    const exps = Array.from(arr).map(x => Math.exp(x - max));
    const sum = exps.reduce((a, b) => a + b, 0);
    return exps.map(x => x / sum);
}

async function runRemoteInference(imageFile: File | Blob | string, plantType: string): Promise<AnalysisResult[]> {
    const formData = new FormData();
    formData.append('plant', plantType);
    if (typeof imageFile === 'string') {
        const response = await fetch(imageFile);
        formData.append('file', await response.blob(), 'image.jpg');
    } else {
        formData.append('file', imageFile);
    }

    const response = await fetch('http://127.0.0.1:8000/analyze', { method: 'POST', body: formData });
    if (!response.ok) throw new Error(`Backend Status ${response.status}`);
    const data = await response.json();
    return data.detections.map((det: any) => ({
        disease: det.disease,
        confidence: det.confidence,
        description: det.info?.overview || det.description || '',
        details: det.info || {}
    }));
}

export async function runLocalInference(
    imageFile: File | Blob | string,
    plantType: string
): Promise<AnalysisResult[]> {
    if (!ort) return await runRemoteInference(imageFile, plantType).catch(e => { throw e; });

    const providers = ['webgl', 'wasm', 'cpu'];
    if (!failedProviders[plantType]) failedProviders[plantType] = new Set();

    let lastError: any = null;

    // Outer loop: Try different providers in sequence
    for (const provider of providers) {
        if (failedProviders[plantType].has(provider)) continue;

        try {
            // 1. Ensure session is created for this provider
            if (!sessionCache[plantType] || sessionCache[plantType].provider !== provider) {
                console.log(`[PlantNetra] Activating engine: ${provider} for ${plantType}`);
                const cacheBuster = Date.now();
                const modelUrl = `${window.location.origin}/models/${plantType}.onnx?v=${cacheBuster}`;
                
                const modelResponse = await fetch(modelUrl);
                if (!modelResponse.ok) throw new Error(`Model fetch failed: ${modelResponse.status}`);
                const modelBytes = await modelResponse.arrayBuffer();

                const session = await ort.InferenceSession.create(modelBytes, {
                    executionProviders: [provider],
                    graphOptimizationLevel: 'all',
                });
                
                sessionCache[plantType] = { session, provider };
                console.log(`[PlantNetra] ${provider} session ready.`);
            }

            // 2. Attempt Inference
            const { session } = sessionCache[plantType];
            const inputTensor = await preprocessImage(imageFile);
            
            // This is where "Reduce op" error can happen
            const results = await session.run({ [session.inputNames[0]]: inputTensor });
            
            // 3. Process Success
            const rawOutput = results[session.outputNames[0]].data;
            const probabilities = softmax(Array.from(rawOutput as any));
            const labels = LABELS[plantType] || [];
            
            const topIndices = probabilities
                .map((score, index) => ({ score, index }))
                .sort((a, b) => b.score - a.score)
                .slice(0, 3)
                .filter(x => x.score > 0.01);

            return topIndices.map(item => {
                const diseaseName = labels[item.index] || "Unknown";
                const confidence = Math.round(item.score * 100);
                const remedy = REMEDIES[diseaseName] || REMEDIES["default"];
                return {
                    disease: diseaseName,
                    confidence,
                    description: remedy.overview,
                    details: remedy,
                };
            });

        } catch (error: any) {
            console.warn(`[PlantNetra] ${provider} failed during RUN:`, error.message);
            lastError = error;
            failedProviders[plantType].add(provider); // Mark it as bad
            delete sessionCache[plantType]; // Force recreation of session with next provider
            // Continue to next provider in the loop...
        }
    }

    // If we're here, all local providers failed
    try {
        console.log('[PlantNetra] All local backends failed. Falling back to Cloud...');
        return await runRemoteInference(imageFile, plantType);
    } catch (remoteError: any) {
        return [{
            disease: "Diagnostics Error",
            confidence: 0,
            description: `OFFLINE FAIL: ${lastError?.message || 'Generic Error'} | CLOUD FAIL: ${remoteError.message}`,
            details: {
                overview: `System-wide failure. Local Hardware Error: ${lastError?.message}.`,
                causes: ["GPU Operator Incompatibility", "Memory Constraint"],
                cures: ["Perform a hard refresh", "Try a different browser"],
                prevention: [],
                products: []
            }
        }];
    }
}

function loadImage(src: string): Promise<HTMLImageElement> {
    return new Promise((resolve, reject) => {
        const img = new Image();
        img.crossOrigin = 'anonymous';
        img.onload = () => resolve(img);
        img.onerror = reject;
        img.src = src;
    });
}
