import torch
import torch.nn as nn
from torchvision import models
from .config import DEVICE

def build_model():
    model = models.efficientnet_b0(weights=None)

    # CHANGE HERE: output = 2 (not 1)
    model.classifier[1] = nn.Linear(1280, 2)

    return model

def load_model(model_path):
    model = build_model()
    model.load_state_dict(torch.load(model_path, map_location=DEVICE))
    model.to(DEVICE)
    model.eval()
    return model