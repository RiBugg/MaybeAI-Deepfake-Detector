from facenet_pytorch import MTCNN
import torch
import cv2
from .config import DEVICE

device = torch.device(DEVICE)

mtcnn = MTCNN(
    image_size=224,
    margin=20,
    min_face_size=20,
    thresholds=[0.6, 0.7, 0.7],
    device=device
)

def detect_face(frame):
    # Convert BGR → RGB (CRUCIAL FIX)
    frame = cv2.cvtColor(frame, cv2.COLOR_BGR2RGB)
    
    face = mtcnn(frame)
    return face