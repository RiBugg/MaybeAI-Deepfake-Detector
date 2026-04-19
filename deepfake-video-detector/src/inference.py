import torch
import numpy as np
from tqdm import tqdm
import torch.nn.functional as F

from .config import DEVICE, THRESHOLD
from .video_processor import extract_frames
from .face_detector import detect_face


def predict_video(video_path, model):
    frames = extract_frames(video_path)
    predictions = []

    for frame in tqdm(frames, desc="Processing frames"):
        face = detect_face(frame)

        # skip if no face found
        if face is None:
            continue

        face = face.unsqueeze(0).to(DEVICE)

        with torch.no_grad():
            output = model(face)

            # convert logits → probabilities
            probs = F.softmax(output, dim=1)

            # index 1 = FAKE class
            prob_fake = probs[0][1].item()

        predictions.append(prob_fake)

    # handle no faces case
    if len(predictions) == 0:
        return "No Face Detected", 0.0

    # average prediction
    avg_prob = np.mean(predictions)

    # final decision
    if avg_prob > THRESHOLD:
        return "FAKE", float(avg_prob)
    else:
        return "REAL", float(1 - avg_prob)