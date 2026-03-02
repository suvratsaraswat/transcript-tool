import { exec } from 'child_process';
import { promisify } from 'util';
import path from 'path';
import fs from 'fs';

const execAsync = promisify(exec);

const WHISPER_MODEL = process.env.WHISPER_MODEL || 'small';

export async function transcribe(videoPath) {
  const audioPath = videoPath.replace(/\.[^/.]+$/, '.wav');

  try {
    // Step 1: Extract audio from video using FFmpeg
    console.log('Extracting audio from video...');
    const ffmpegCommand = `ffmpeg -i "${videoPath}" -vn -acodec pcm_s16le -ar 16000 -ac 1 "${audioPath}" -y`;

    await execAsync(ffmpegCommand, { timeout: 60000 });

    if (!fs.existsSync(audioPath)) {
      throw new Error('Audio extraction failed');
    }

    // Step 2: Run Whisper transcription
    console.log(`Running Whisper transcription with model: ${WHISPER_MODEL}`);
    const outputDir = path.dirname(audioPath);
    const whisperCommand = `whisper "${audioPath}" --model ${WHISPER_MODEL} --output_dir "${outputDir}" --output_format txt --language en`;

    const { stdout, stderr } = await execAsync(whisperCommand, { timeout: 300000 });

    // Read the transcript file
    const transcriptPath = audioPath.replace('.wav', '.txt');

    if (!fs.existsSync(transcriptPath)) {
      throw new Error('Transcription failed - no output file');
    }

    const transcript = fs.readFileSync(transcriptPath, 'utf-8').trim();

    // Clean up transcript file
    fs.unlinkSync(transcriptPath);

    // Also clean up the .json file if it exists
    const jsonPath = audioPath.replace('.wav', '.json');
    if (fs.existsSync(jsonPath)) {
      fs.unlinkSync(jsonPath);
    }

    return transcript;

  } finally {
    // Always clean up the audio file
    if (fs.existsSync(audioPath)) {
      fs.unlinkSync(audioPath);
    }
  }
}
