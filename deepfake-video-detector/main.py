from src.model import load_model
from src.inference import predict_video

VIDEO_PATH = "data/sample.mp4"

def main():
    print("Loading model...")
    model = load_model("models/deepfake_model.pth")

    print("Running inference...")
    result, confidence = predict_video(VIDEO_PATH, model)

    print(f"\nResult: {result}")
    print(f"Confidence: {confidence:.4f}")

if __name__ == "__main__":
    main()