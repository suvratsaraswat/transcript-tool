import { exec } from 'child_process';
import { promisify } from 'util';
import path from 'path';
import fs from 'fs';
import { v4 as uuidv4 } from 'uuid';

const execAsync = promisify(exec);

const TEMP_DIR = '/tmp/insta-transcript';

// Ensure temp directory exists
if (!fs.existsSync(TEMP_DIR)) {
  fs.mkdirSync(TEMP_DIR, { recursive: true });
}

export async function downloadReel(url) {
  const fileId = uuidv4();
  const outputPath = path.join(TEMP_DIR, `${fileId}.mp4`);

  try {
    // Use yt-dlp to download the Instagram reel
    const command = `yt-dlp -f "best[ext=mp4]/best" -o "${outputPath}" "${url}"`;

    console.log(`Downloading reel from: ${url}`);
    const { stdout, stderr } = await execAsync(command, { timeout: 120000 });

    if (stderr && !stderr.includes('Downloading')) {
      console.warn('yt-dlp warning:', stderr);
    }

    // Verify file exists
    if (!fs.existsSync(outputPath)) {
      throw new Error('Download failed - file not created');
    }

    console.log(`Downloaded to: ${outputPath}`);
    return outputPath;

  } catch (error) {
    // Clean up on error
    if (fs.existsSync(outputPath)) {
      fs.unlinkSync(outputPath);
    }
    throw new Error(`Failed to download reel: ${error.message}`);
  }
}

export function cleanup(filePath) {
  try {
    if (fs.existsSync(filePath)) {
      fs.unlinkSync(filePath);
    }
    // Also clean up any related files (audio, etc.)
    const baseName = filePath.replace(/\.[^/.]+$/, '');
    const relatedFiles = [`${baseName}.wav`, `${baseName}.mp3`];
    relatedFiles.forEach(file => {
      if (fs.existsSync(file)) {
        fs.unlinkSync(file);
      }
    });
  } catch (error) {
    console.warn('Cleanup warning:', error.message);
  }
}
