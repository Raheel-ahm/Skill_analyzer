const express = require('express');
const multer = require('multer');
const { uploadAndAnalyze } = require('../controllers/uploadController');

const router = express.Router();

// Set up Multer for file storage in the 'uploads/' folder
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, 'uploads/');
  },
  filename: function (req, file, cb) {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    cb(null, file.fieldname + '-' + uniqueSuffix + '-' + file.originalname);
  }
});

const upload = multer({ storage: storage });

// Define the POST route for file uploads
router.post('/', upload.single('resume'), uploadAndAnalyze);

module.exports = router;
