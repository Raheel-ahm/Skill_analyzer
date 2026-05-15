const mongoose = require('mongoose');

const analysisSchema = new mongoose.Schema({
  originalFileName: { type: String, required: true },
  fileType: { type: String, required: true },
  extractedText: { type: String, required: true },
  atsScore: { type: Number, required: true },
  foundKeywords: { type: [String], default: [] },
  missingKeywords: { type: [String], default: [] },
  suggestions: { type: [String], default: [] },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Analysis', analysisSchema);
