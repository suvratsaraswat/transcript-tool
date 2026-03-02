# Instagram Reel Transcript Generator

A MERN stack application that transcribes Instagram Reels using local Whisper.

## Prerequisites

Install these system dependencies:

```bash
# FFmpeg (for audio extraction)
sudo apt update && sudo apt install -y ffmpeg

# yt-dlp (for downloading Instagram reels)
pip install yt-dlp

# OpenAI Whisper (for transcription)
pip install openai-whisper
```

## MongoDB Setup

You need a MongoDB instance. Options:

1. **MongoDB Atlas (Recommended - Free tier available)**
   - Go to https://mongodb.com/atlas
   - Create a free cluster
   - Get your connection string
   - Update `server/.env` with your connection string

2. **Local MongoDB**
   ```bash
   sudo apt install mongodb
   sudo systemctl start mongodb
   ```

## Installation

```bash
# Install all dependencies
npm run install-all
```

## Configuration

Edit `server/.env`:

```
MONGODB_URI=mongodb+srv://<username>:<password>@cluster.mongodb.net/insta-transcript
PORT=5000
WHISPER_MODEL=small
```

## Running the App

```bash
# Start both frontend and backend
npm run dev
```

- Frontend: http://localhost:3000
- Backend: http://localhost:5000

## Usage

1. Copy an Instagram Reel URL
2. Paste it in the text box
3. Click "Transcribe"
4. Wait for the transcript (this may take 1-2 minutes)
5. View your transcript history below

## Project Structure

```
├── client/          # React frontend (Vite)
├── server/          # Express backend
│   ├── models/      # MongoDB models
│   ├── routes/      # API routes
│   └── services/    # Download & transcription services
└── package.json     # Root package with scripts
```
