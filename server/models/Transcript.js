import mongoose from 'mongoose';

const transcriptSchema = new mongoose.Schema({
  url: {
    type: String,
    required: true
  },
  transcript: {
    type: String,
    required: true
  },
  duration: {
    type: Number,
    default: null
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

export default mongoose.model('Transcript', transcriptSchema);
