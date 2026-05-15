const { GoogleGenAI } = require('@google/genai');

// Initialize Gemini client
const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

const analyzeResume = async (resumeText) => {
  const prompt = `
You are an expert recruiter and advanced Applicant Tracking System (ATS).
Please analyze the following resume text.

Resume Text:
"""
${resumeText}
"""

Task:
1. Calculate an ATS score (0-100) based on standard best practices, clarity, and impact.
2. Identify the strong keywords found in the resume.
3. Identify important keywords or skills that are missing (based on typical modern tech/professional roles).
4. Provide actionable suggestions for improving the resume.

You MUST respond ONLY with a valid JSON object matching the following schema. Do not include markdown code blocks or any other text outside the JSON object.

{
  "atsScore": Number,
  "foundKeywords": [String],
  "missingKeywords": [String],
  "suggestions": [String]
}
`;

  try {
    const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: prompt,
        config: {
            responseMimeType: "application/json",
        }
    });

    const jsonText = response.text();
    return JSON.parse(jsonText);
  } catch (error) {
    console.error('Error calling Gemini API:', error);
    throw new Error('Failed to analyze resume with AI');
  }
};

module.exports = { analyzeResume };
