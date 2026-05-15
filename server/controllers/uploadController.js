const fs = require('fs');
const pdfParse = require('pdf-parse');
const mammoth = require('mammoth');
const aiService = require('../services/aiService');
const Analysis = require('../models/Analysis');

const uploadAndAnalyze = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: 'No file uploaded' });
    }

    const { path, originalname, mimetype } = req.file;
    let extractedText = '';

    // Extract text based on file type
    if (mimetype === 'application/pdf') {
      const dataBuffer = fs.readFileSync(path);
      const pdfData = await pdfParse(dataBuffer);
      extractedText = pdfData.text;
    } else if (
      mimetype === 'application/vnd.openxmlformats-officedocument.wordprocessingml.document' ||
      originalname.endsWith('.docx')
    ) {
      const result = await mammoth.extractRawText({ path: path });
      extractedText = result.value;
    } else {
      // Cleanup unsupported file
      fs.unlinkSync(path);
      return res.status(400).json({ error: 'Unsupported file type. Please upload PDF or DOCX.' });
    }

    if (!extractedText || extractedText.trim().length === 0) {
       fs.unlinkSync(path);
       return res.status(400).json({ error: 'Could not extract text from the document.' });
    }

    // Call Gemini API to analyze the text
    const aiResult = await aiService.analyzeResume(extractedText);

    // Save to database
    const analysisRecord = new Analysis({
      originalFileName: originalname,
      fileType: mimetype,
      extractedText,
      atsScore: aiResult.atsScore,
      foundKeywords: aiResult.foundKeywords,
      missingKeywords: aiResult.missingKeywords,
      suggestions: aiResult.suggestions
    });

    await analysisRecord.save();

    // Clean up uploaded file
    fs.unlinkSync(path);

    // Return the results
    res.status(200).json(analysisRecord);
  } catch (error) {
    console.error('Error processing file:', error);
    // Attempt to cleanup if file exists
    if (req.file && fs.existsSync(req.file.path)) {
       fs.unlinkSync(req.file.path);
    }
    res.status(500).json({ error: 'An error occurred while processing the resume.', details: error.message });
  }
};

module.exports = { uploadAndAnalyze };
