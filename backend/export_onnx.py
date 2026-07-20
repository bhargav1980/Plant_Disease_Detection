"""
Export all PlantDiseaseNet PyTorch models to ONNX format for browser inference.
Output: ../frontend/public/models/{Plant}.onnx
"""
import torch
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).parent))
from model_def import PlantDiseaseNet

WEIGHTS_DIR = Path(__file__).parent / "weights"
OUTPUT_DIR = Path(__file__).parent / ".." / "frontend" / "public" / "models"
OUTPUT_DIR.mkdir(parents=True, exist_ok=True)

PLANTS = {
    "Tomato": {"weights": "TomatoDiseaseNet_best.pth", "classes": 10},
    "Potato": {"weights": "PotatoDiseaseNet_best.pth", "classes": 3},
    "Corn":   {"weights": "CornDiseaseNet_best.pth",   "classes": 4},
    "Apple":  {"weights": "AppleDiseaseNet_best.pth",   "classes": 4},
    "Grape":  {"weights": "GrapeDiseaseNet_best.pth",   "classes": 4},
}

def export_all():
    for plant, info in PLANTS.items():
        pth_path = WEIGHTS_DIR / info["weights"]
        onnx_path = OUTPUT_DIR / f"{plant}.onnx"

        if not pth_path.exists():
            print(f"[SKIP] {plant}: {pth_path} not found")
            continue

        print(f"\n--- Exporting {plant} ({info['classes']} classes) ---")

        model = PlantDiseaseNet(num_classes=info["classes"])
        state = torch.load(pth_path, map_location="cpu")
        if isinstance(state, dict) and "state_dict" in state:
            state = state["state_dict"]
        model.load_state_dict(state, strict=True)
        model.eval()

        dummy = torch.randn(1, 3, 224, 224)
        torch.onnx.export(
            model,
            dummy,
            str(onnx_path),
            export_params=True,
            opset_version=11,
            do_constant_folding=True,
            input_names=["input"],
            output_names=["output"],
            dynamic_axes=None,  # Fixed shape only
        )

        size_kb = onnx_path.stat().st_size / 1024
        print(f"[OK] {onnx_path.name}  ({size_kb:.0f} KB)")

    print("\n=== All exports complete ===")

if __name__ == "__main__":
    export_all()
