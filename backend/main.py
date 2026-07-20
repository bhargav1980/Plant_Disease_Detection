"""FastAPI server that runs your 5 .pth PlantDiseaseNet models locally.

Run:
    pip install -r requirements.txt
    uvicorn main:app --reload --host 0.0.0.0 --port 8000
"""
import base64, io, os
from pathlib import Path
from typing import Dict

import torch
import torch.nn.functional as F
from PIL import Image
from torchvision import transforms
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel

from model_def import PlantDiseaseNet # type: ignore
from labels import LABELS, REMEDIES # type: ignore

WEIGHTS_DIR = Path(__file__).parent / "weights"
DEVICE = torch.device("cuda" if torch.cuda.is_available() else "cpu")

# Map plant name -> .pth filename you uploaded
WEIGHT_FILES = {
    "Tomato": "TomatoDiseaseNet_best.pth",
    "Potato": "PotatoDiseaseNet_best.pth",
    "Corn":   "CornDiseaseNet_best.pth",
    "Apple":  "AppleDiseaseNet_best.pth",
    "Grape":  "GrapeDiseaseNet_best.pth",
}

PREPROCESS = transforms.Compose([
    transforms.Resize((224, 224)),
    transforms.ToTensor(),
    transforms.Normalize(mean=[0.485, 0.456, 0.406],
                         std =[0.229, 0.224, 0.225]),
])

from model_def import PlantDiseaseNet

# Lazy model cache
_models: Dict[str, torch.nn.Module] = {}


def load_model(plant: str) -> torch.nn.Module:
    if plant in _models:
        return _models[plant]
    if plant not in WEIGHT_FILES:
        raise HTTPException(400, f"Unknown plant: {plant}")
    path = WEIGHTS_DIR / WEIGHT_FILES[plant]
    if not path.exists():
        raise HTTPException(500, f"Weight file missing: {path}")
    
    num_classes = len(LABELS[plant])
    # All models now use the unified PlantDiseaseNet architecture
    model = PlantDiseaseNet(num_classes=num_classes)
        
    state = torch.load(path, map_location=DEVICE)
    if isinstance(state, dict) and "state_dict" in state:
        state = state["state_dict"]
        
    # We use strict=False because notebooks often have "backbone.", "neck.", etc. 
    # but some might have slightly different names or the wrapper class name
    # However, since they all use the SAME logic in model_def.py now, strict=True should work
    # if the state dict keys match the module names exactly.
    # In the notebooks, they use self.backbone, self.neck, self.head.
    # My model_def.py uses self.backbone, self.neck, self.head.
    model.load_state_dict(state, strict=True)
    model.to(DEVICE).eval()
    _models[plant] = model
    return model
from fastapi import FastAPI, HTTPException, UploadFile, File, Form
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI(title="PlantCare PTH API")
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
def root():
    return {"ok": True, "status": "running"}

@app.post("/analyze")
async def analyze(file: UploadFile = File(...), plant: str = Form(...)):
    try:
        contents = await file.read()
        img = Image.open(io.BytesIO(contents)).convert("RGB")
    except Exception as e:
        raise HTTPException(400, f"Bad image: {e}")

    # Load model and labels
    try:
        model = load_model(plant)
        classes = LABELS[plant]
    except Exception as e:
        raise HTTPException(400, f"Error loading model for {plant}: {e}")

    with torch.no_grad():
        x = PREPROCESS(img).unsqueeze(0).to(DEVICE)
        logits = model(x)
        probs = F.softmax(logits, dim=1)[0]
        
        # Get top-k
        top_k = min(3, len(classes))
        confidences, indices = torch.topk(probs, top_k)

    results = []
    for conf, idx in zip(confidences, indices):
        disease = classes[int(idx)]
        conf_val = float(conf) * 100
        if conf_val < 2: continue # Lower threshold for more inclusivity

        info = REMEDIES.get(f"{plant} {disease}", 
               REMEDIES.get(disease, 
               REMEDIES.get("default")))
        
        results.append({
            "disease": disease,
            "confidence": round(conf_val, 1),
            "description": info["overview"],
            "details": info
        })

    return {
        "status": "success",
        "plant": plant,
        "detections": results if results else [{
            "disease": "Healthy",
            "confidence": 100,
            "description": "Your plant is in great health!",
            "details": REMEDIES.get("Healthy", REMEDIES["default"])
        }]
    }

import uvicorn # type: ignore
if __name__ == "__main__":
    uvicorn.run(app, host="127.0.0.1", port=8000)
