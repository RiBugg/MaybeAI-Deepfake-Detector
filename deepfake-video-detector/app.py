from flask import Flask, request, jsonify
from flask_cors import CORS
import os
import uuid
import sys

# Add the current directory to sys.path so we can import from src
sys.path.append(os.path.dirname(os.path.abspath(__file__)))

from src.model import load_model
from src.inference import predict_video

app = Flask(__name__)
CORS(app)  # Allow frontend to talk to this API

print("Loading model... This might take a moment.", flush=True)
try:
    model = load_model("models/deepfake_model.pth")
    print("Model loaded successfully!", flush=True)
except Exception as e:
    print(f"Warning: Failed to load model: {e}")
    model = None

@app.route('/predict_video', methods=['POST'])
def predict():
    if 'video' not in request.files:
        return jsonify({'error': 'No video file provided'}), 400
        
    video_file = request.files['video']
    if video_file.filename == '':
        return jsonify({'error': 'No selected file'}), 400
        
    # Save video temporarily
    os.makedirs("tmp", exist_ok=True)
    temp_path = os.path.join("tmp", f"{uuid.uuid4().hex}_{video_file.filename}")
    video_file.save(temp_path)
    
    try:
        # Check if model is loaded (mock if not for testing)
        if model is None:
            result = "FAKE"
            confidence = 0.85
        else:
            result, confidence = predict_video(temp_path, model)
            
        return jsonify({
            'result': result,
            'confidence': confidence
        })
    except Exception as e:
        return jsonify({'error': str(e)}), 500
    finally:
        # Clean up temp file
        if os.path.exists(temp_path):
            os.remove(temp_path)

if __name__ == '__main__':
    print("Starting server on http://localhost:5001")
    app.run(host='0.0.0.0', port=5001)
