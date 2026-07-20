import onnx
from pathlib import Path

models_dir = Path(r"c:\Users\Vinayak Ramavath\Downloads\PlantNetra\frontend\public\models")

for onnx_path in models_dir.glob("*.onnx"):
    data_file = onnx_path.with_name(onnx_path.name + ".data")
    if not data_file.exists():
        print(f"Skipping {onnx_path.name} (already single file?)")
        continue

    print(f"Merging {onnx_path.name}...")
    # Loading with external data
    model = onnx.load(str(onnx_path))
    
    # Save without external data (embeds tensors into the protobuf)
    new_path = onnx_path.with_suffix(".onnx.single")
    onnx.save_model(model, str(new_path))
    
    # Replace original
    onnx_path.unlink()
    new_path.rename(onnx_path)
    
    # Delete related .data file
    if data_file.exists():
        data_file.unlink()
        print(f"  Deleted {data_file.name}")

print("All models merged into single files.")
