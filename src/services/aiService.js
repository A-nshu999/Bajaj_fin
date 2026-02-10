/**
 * AI Service - Integrates with Google Gemini or OpenAI
 */

const { GoogleGenerativeAI } = require('@google/generative-ai');
const axios = require('axios');

const AI_PROVIDER = process.env.AI_PROVIDER || 'gemini';
const GEMINI_API_KEY = process.env.GEMINI_API_KEY;
const OPENAI_API_KEY = process.env.OPENAI_API_KEY;

/**
 * Get AI response using Google Gemini
 * @param {string} question - User's question
 * @returns {Promise<string>} Single-word answer
 */
const getGeminiResponse = async (question) => {
  if (!GEMINI_API_KEY) {
    throw new Error('GEMINI_API_KEY is not configured');
  }

  try {
    const genAI = new GoogleGenerativeAI(GEMINI_API_KEY);
    const model = genAI.getGenerativeModel({ model: 'gemini-pro' });

    const prompt = `Answer the following question with a SINGLE WORD only. No explanations, no sentences, just one word: ${question}`;

    const result = await model.generateContent(prompt);
    const response = await result.response;
    let answer = response.text().trim();

    // Extract single word (take first word if multiple words)
    const words = answer.split(/\s+/);
    return words[0];
  } catch (error) {
    throw new Error(`Gemini API error: ${error.message}`);
  }
};

/**
 * Get AI response using OpenAI
 * @param {string} question - User's question
 * @returns {Promise<string>} Single-word answer
 */
const getOpenAIResponse = async (question) => {
  if (!OPENAI_API_KEY) {
    throw new Error('OPENAI_API_KEY is not configured');
  }

  try {
    const prompt = `Answer the following question with a SINGLE WORD only. No explanations, no sentences, just one word: ${question}`;

    const response = await axios.post(
      'https://api.openai.com/v1/chat/completions',
      {
        model: 'gpt-3.5-turbo',
        messages: [
          {
            role: 'user',
            content: prompt
          }
        ],
        max_tokens: 10,
        temperature: 0.3
      },
      {
        headers: {
          'Authorization': `Bearer ${OPENAI_API_KEY}`,
          'Content-Type': 'application/json'
        }
      }
    );

    let answer = response.data.choices[0].message.content.trim();
    
    // Extract single word (take first word if multiple words)
    const words = answer.split(/\s+/);
    return words[0];
  } catch (error) {
    throw new Error(`OpenAI API error: ${error.response?.data?.error?.message || error.message}`);
  }
};

/**
 * Get AI response based on configured provider
 * @param {string} question - User's question
 * @returns {Promise<string>} Single-word answer
 */
const getAIResponse = async (question) => {
  if (!question || typeof question !== 'string' || question.trim().length === 0) {
    throw new Error('Question must be a non-empty string');
  }

  if (AI_PROVIDER.toLowerCase() === 'openai') {
    return await getOpenAIResponse(question);
  } else {
    return await getGeminiResponse(question);
  }
};

module.exports = {
  getAIResponse
};

