import express from 'express';
import Transcript from '../models/Transcript.js';
import { downloadReel, cleanup } from '../services/instagramDownloader.js';
import { transcribe } from '../services/whisperTranscriber.js';

const router = express.Router();

// POST /api/transcribe - Transcribe an Instagram reel
router.post('/transcribe', async (req, res) => {
  const { url } = req.body;

  if (!url) {
    return res.status(400).json({ error: 'URL is required' });
  }

  // Basic Instagram URL validation
  if (!url.includes('instagram.com')) {
    return res.status(400).json({ error: 'Please provide a valid Instagram URL' });
  }

  let videoPath = null;

  try {
    // Step 1: Download the reel
    console.log('Starting download...');
    videoPath = await downloadReel(url);

    // Step 2: Transcribe the audio
    console.log('Starting transcription...');
    const transcriptText = await transcribe(videoPath);

    if (!transcriptText || transcriptText.length === 0) {
      return res.status(400).json({ error: 'No speech detected in the reel' });
    }

    // Step 3: Save to database
    const transcript = new Transcript({
      url,
      transcript: transcriptText
    });

    await transcript.save();

    res.json({
      success: true,
      data: {
        id: transcript._id,
        url: transcript.url,
        transcript: transcript.transcript,
        createdAt: transcript.createdAt
      }
    });

  } catch (error) {
    console.error('Transcription error:', error);
    res.status(500).json({ error: error.message || 'Failed to transcribe reel' });

  } finally {
    // Clean up downloaded files
    if (videoPath) {
      cleanup(videoPath);
    }
  }
});

// GET /api/history - Get all transcripts
router.get('/history', async (req, res) => {
  try {
    const transcripts = await Transcript.find()
      .sort({ createdAt: -1 })
      .limit(50);

    res.json({ success: true, data: transcripts });

  } catch (error) {
    console.error('History error:', error);
    res.status(500).json({ error: 'Failed to fetch history' });
  }
});

// DELETE /api/transcript/:id - Delete a transcript
router.delete('/transcript/:id', async (req, res) => {
  try {
    const result = await Transcript.findByIdAndDelete(req.params.id);

    if (!result) {
      return res.status(404).json({ error: 'Transcript not found' });
    }

    res.json({ success: true, message: 'Transcript deleted' });

  } catch (error) {
    console.error('Delete error:', error);
    res.status(500).json({ error: 'Failed to delete transcript' });
  }
});

export default router;
