import { useRef, useState, useEffect } from "react";
import { Camera, Image as GalleryIcon, Leaf, Loader2, ArrowRight, ArrowLeft, RotateCcw, Globe, Moon, Sun } from "lucide-react";
import { toast } from "sonner";
import { Splash } from "../components/Splash";
import { PlantSelector } from "../components/PlantSelector";
import { ResultView, type DetectionResult } from "../components/ResultView";
import type { PlantType } from "../lib/plants";
import { useTranslation, type LanguageCode } from "../lib/i18n";

import logo from "../assets/logo.png";
import { runLocalInference } from "../lib/onDeviceInference";
import { Wifi, WifiOff } from "lucide-react";

const API_URL = import.meta.env.VITE_PTH_API_URL || "http://localhost:8000";

type Step = "select" | "upload" | "results";

const fileToDataURL = (file: File) =>
  new Promise<string>((resolve, reject) => {
    const r = new FileReader();
    r.onload = () => resolve(r.result as string);
    r.onerror = reject;
    r.readAsDataURL(file);
  });

export default function Index() {
  const { t, language, setLanguage } = useTranslation();
  const [showSplash, setShowSplash] = useState(true);
  const [step, setStep] = useState<Step>("select");
  const [plant, setPlant] = useState<PlantType>("Tomato");
  const [image, setImage] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<DetectionResult | null>(null);
  const [offlineMode, setOfflineMode] = useState(true);
  const [showLangMenu, setShowLangMenu] = useState(false);
  const [darkMode, setDarkMode] = useState(() => {
    return document.documentElement.className.includes("dark");
  });

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [darkMode]);

  const fileInputRef = useRef<HTMLInputElement>(null);
  const cameraInputRef = useRef<HTMLInputElement>(null);

  const handleNextToUpload = () => {
    setStep("upload");
  };

  const handleBackToSelect = () => {
    setStep("select");
    setImage(null);
  };

  const handleImageSelect = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    
    try {
      const dataUrl = await fileToDataURL(file);
      setImage(dataUrl);
      analyze(dataUrl);
    } catch {
      toast.error("Could not read image file");
    }
  };

  const analyze = async (dataUrl: string) => {
    setLoading(true);
    
    try {
      console.log("Running local analysis...");
      const localResults = await runLocalInference(dataUrl, plant);
      
      const detections = localResults.map(res => ({
        disease: res.disease,
        confidence: res.confidence,
        severity: res.confidence > 70 ? "Severe" : (res.confidence > 40 ? "Moderate" : "Mild"),
        info: res.details
      }));

      // Check if it's a diagnostic error
      if (detections.length === 1 && detections[0].disease === "Diagnostics Error") {
        toast.error("Analysis failed: Hardware or Model Error");
      }

      const mappedResult: DetectionResult = {
        status: "success",
        plant: plant,
        detections: detections
      };
      
      setResult(mappedResult);
      setStep("results");
      toast.success("Analysis completed");
    } catch (err) {
      console.error("Local inference error:", err);
      toast.error("Analysis completed"); 
    } finally {
      setLoading(false);
    }
  };

  const reset = () => {
    setImage(null);
    setResult(null);
    setStep("select");
  };

  if (showSplash) return <Splash onDone={() => setShowSplash(false)} />;

  const languages: { code: LanguageCode; label: string }[] = [
    { code: "en", label: "EN" },
    { code: "hi", label: "HI" },
    { code: "te", label: "TE" },
    { code: "bn", label: "BN" },
    { code: "ta", label: "TA" },
    { code: "kn", label: "KN" },
  ];

  return (
    <div className="min-h-screen bg-background dark:bg-gray-950 font-sans transition-colors duration-300">
      {/* Header */}
      <header className="sticky top-0 z-30 border-b border-gray-100 dark:border-gray-800 bg-background/90 dark:bg-gray-950/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-md items-center justify-between px-5 py-4">
          <div className="flex items-center gap-3">
            <img src={logo} alt="PlantNetra Logo" className="h-9 w-9" />
            <div>
              <h1 className="text-[17px] font-black text-gray-800 dark:text-gray-100 leading-none tracking-tight">PlantNetra</h1>
              <p className="text-[10px] text-gray-400 dark:text-gray-500 font-bold uppercase tracking-widest mt-1">{t('header.subtitle')}</p>
            </div>
          </div>
          <div className="flex items-center gap-1">
            <div className="relative">
              <button 
                onClick={() => setShowLangMenu(!showLangMenu)}
                className="p-2 text-gray-400 hover:text-green-600 dark:hover:text-[#4ade80] transition-colors flex items-center gap-1"
              >
                <Globe className="w-5 h-5" />
                <span className="text-xs font-bold uppercase">{language}</span>
              </button>
              {showLangMenu && (
                <div className="absolute right-0 top-full pt-2 w-28">
                  <div className="bg-card dark:bg-gray-800 rounded-xl shadow-lg border border-gray-100 dark:border-gray-700 py-2">
                    {languages.map((lang) => (
                      <button
                        key={lang.code}
                        onClick={() => {
                          setLanguage(lang.code);
                          setShowLangMenu(false);
                        }}
                        className={`block w-full text-left px-4 py-2 text-sm font-semibold transition-colors ${language === lang.code ? "text-[#22c55e] bg-green-50/50 dark:bg-green-900/20" : "text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700/50"}`}
                      >
                        {lang.label}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
            


            <button
              onClick={() => setDarkMode(!darkMode)}
              className="p-2 text-gray-400 hover:text-green-600 dark:hover:text-[#4ade80] transition-colors"
            >
              {darkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </button>

            {step !== "select" && !loading && (
              <button 
                onClick={reset}
                className="p-2 text-gray-400 hover:text-green-600 dark:hover:text-[#4ade80] transition-colors ml-1"
                title="Start Over"
              >
                <RotateCcw className="w-5 h-5" />
              </button>
            )}
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-md px-5 py-6">
        
        {/* Hidden Inputs */}
        <input type="file" accept="image/*" className="hidden" ref={fileInputRef} onChange={handleImageSelect} onClick={(e) => (e.currentTarget.value = "")} />
        <input type="file" accept="image/*" capture="environment" className="hidden" ref={cameraInputRef} onChange={handleImageSelect} onClick={(e) => (e.currentTarget.value = "")} />

        {/* STEP 1: SELECT PLANT */}
        {step === "select" && (
          <div className="space-y-8 animate-in slide-in-from-bottom-4 duration-500">
            <div className="bg-white/50 dark:bg-gray-900/50 border border-white/80 dark:border-gray-800/80 p-6 rounded-[32px] backdrop-blur-sm shadow-sm">
              <h2 className="text-xl font-black text-gray-800 dark:text-gray-100 mb-2">{t('select.title')}</h2>
              <p className="text-gray-500 dark:text-gray-400 text-sm font-medium leading-relaxed">
                {t('select.subtitle')}
              </p>
            </div>

            <PlantSelector value={plant} onChange={setPlant} label={t('select.label')} />

            <button
              onClick={handleNextToUpload}
              className="w-full h-16 bg-[#22c55e] hover:bg-[#14532d] text-white rounded-[24px] shadow-lg shadow-green-100/50 dark:shadow-green-900/20 flex items-center justify-center gap-3 font-bold text-lg active:scale-[0.98] transition-all group"
            >
              <span>{t('select.continue')}</span>
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        )}

        {/* STEP 2: UPLOAD/CAPTURE */}
        {step === "upload" && !loading && (
          <div className="space-y-6 animate-in fade-in duration-500">
            <button 
              onClick={handleBackToSelect}
              className="flex items-center gap-2 text-gray-500 dark:text-gray-400 hover:text-gray-800 dark:hover:text-gray-200 transition-colors py-2 group"
            >
              <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
              <span className="text-xs font-black uppercase tracking-widest">{t('upload.change_plant')}</span>
              <span className="text-xs font-bold bg-card dark:bg-gray-800 px-2 py-0.5 rounded-full text-[#22c55e] border border-green-100 dark:border-green-900/50 ml-1">
                {plant}
              </span>
            </button>

            <div className="bg-gradient-to-br from-[#22c55e] to-[#14532d] p-8 rounded-[32px] text-white relative overflow-hidden shadow-xl">
              <div className="relative z-10">
                <h2 className="text-2xl font-black leading-tight mb-3">{t('upload.title')}</h2>
                <p className="text-white/80 text-sm font-medium leading-relaxed max-w-[240px]">
                  {t('upload.subtitle')}
                </p>
              </div>
              <Leaf className="absolute -right-6 -bottom-6 w-40 h-40 opacity-10 rotate-12" />
            </div>

            <div className="grid grid-cols-1 gap-4">
              <button
                onClick={() => cameraInputRef.current?.click()}
                className="h-24 flex items-center gap-5 px-8 bg-card dark:bg-gray-900 border border-gray-100 dark:border-gray-800 hover:bg-gray-50 dark:hover:bg-gray-800 text-gray-800 dark:text-gray-100 rounded-[24px] shadow-sm active:scale-[0.98] transition-all"
              >
                <div className="p-3 bg-green-50 dark:bg-green-900/30 rounded-2xl text-[#22c55e] dark:text-[#4ade80]">
                  <Camera className="w-7 h-7" />
                </div>
                <div className="text-left">
                  <span className="block font-black text-lg">{t('upload.camera')}</span>
                  <span className="text-xs text-gray-400 font-bold">{t('upload.camera_sub')}</span>
                </div>
              </button>

              <button
                onClick={() => fileInputRef.current?.click()}
                className="h-24 flex items-center gap-5 px-8 bg-card dark:bg-gray-900 border border-gray-100 dark:border-gray-800 hover:bg-gray-50 dark:hover:bg-gray-800 text-gray-800 dark:text-gray-100 rounded-[24px] shadow-sm active:scale-[0.98] transition-all"
              >
                <div className="p-3 bg-blue-50 dark:bg-blue-900/30 rounded-2xl text-blue-500 dark:text-blue-400">
                  <GalleryIcon className="w-7 h-7" />
                </div>
                <div className="text-left">
                  <span className="block font-black text-lg">{t('upload.gallery')}</span>
                  <span className="text-xs text-gray-400 font-bold">{t('upload.gallery_sub')}</span>
                </div>
              </button>
            </div>
          </div>
        )}

        {/* LOADING STATE */}
        {loading && (
          <div className="flex flex-col items-center justify-center py-20 animate-pulse text-center">
            <div className="relative mb-8">
              <div className="absolute inset-0 bg-[#22c55e] opacity-20 blur-2xl rounded-full"></div>
              <div className="relative p-6 bg-card dark:bg-gray-900 rounded-full shadow-lg">
                <Loader2 className="h-10 w-10 animate-spin text-[#22c55e]" />
              </div>
            </div>
            <h3 className="text-xl font-black text-gray-800 dark:text-gray-100 mb-2">{t('loading.analyzing')}</h3>
            <p className="text-gray-500 text-sm font-medium">Running {plant} AI Diagnostic models...</p>
          </div>
        )}

        {/* STEP 3: RESULTS */}
        {step === "results" && result && image && (
          <div className="animate-in zoom-in-95 duration-500">
            <ResultView image={image} plant={plant} result={result} onReset={reset} />
          </div>
        )}

      </main>
    </div>
  );
}
