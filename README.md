# MaybeAI Deepfake Detector

A comprehensive, multimodal application designed to identify and detect AI-generated or manipulated content across **Video**, **Image**, **Text**, and **Audio**. 

The project features a sleek, responsive React frontend integrated with a locally-hosted Python (Flask) backend for video analysis, and remote Google Colab-based endpoints for analyzing images, text, and audio using heavy deep learning models.

## 🌟 Features

- **Video Analysis**: Uses a local Flask backend to process and detect deepfakes in video files.
- **Image Analysis**: Connects to a Google Colab endpoint for high-accuracy image manipulation detection.
- **Text Analysis**: Detects AI-generated text or LLM-written patterns via a dedicated Colab endpoint.
- **Audio Analysis**: Identifies synthetic voices and audio artifacts.
- **Beautiful UI**: Built with React, Tailwind CSS, and Shadcn UI, featuring seamless micro-animations, dark-mode, and responsive design.

## 🛠️ Tech Stack

- **Frontend**: React, Vite, TypeScript, Tailwind CSS, Shadcn UI, Framer Motion
- **Video Backend**: Python, Flask, PyTorch (running locally on port `5001`)
- **Remote Endpoints**: Google Colab implementations using ngrok/localtunnel for Image, Text, and Audio models.

## 🚀 Getting Started

### 1. Starting the Frontend
1. Make sure you have [Node.js](https://nodejs.org/) installed.
2. Install the dependencies:
   ```bash
   npm install
   ```
3. Start the development server:
   ```bash
   npm run dev
   ```
4. Access the app locally (usually at `http://localhost:8080`).

### 2. Starting the Video Backend (Local)
The video backend must be run locally to process video files.
1. Navigate to the `deepfake-video-detector` directory:
   ```bash
   cd deepfake-video-detector
   ```
2. Create and activate a Python virtual environment:
   ```bash
   python -m venv venv
   source venv/bin/activate  # On macOS/Linux
   ```
3. Install dependencies:
   ```bash
   pip install -r requirements.txt
   ```
4. Run the Flask application:
   ```bash
   python app.py
   ```
   *The server will start on `http://localhost:5001`.*

### 3. Configuring Remote Endpoints (Image, Text, Audio)
Image, Text, and Audio predictions require their respective Google Colab notebooks to be running.
1. Run your Google Colab notebooks and generate Public URLs (e.g., using ngrok or localtunnel).
2. Through the frontend website (or in your browser's Local Storage), update the endpoint URLs:
   - `colabUrl`: Image endpoint
   - `textColabUrl`: Text endpoint
   - `audioColabUrl`: Audio endpoint
   
*Note: Make sure your Colab endpoints are configured to bypass tunnel reminders.*

## 📂 Project Structure

- `/src`: Contains the React frontend code (Pages, Components, Lib, Hooks).
- `/deepfake-video-detector`: Contains the Python Flask backend for video inference.
- `/public`: Static assets.

## 📜 License
This project is an open-source initiative designed to increase awareness and combat the spread of malicious synthetic media.
