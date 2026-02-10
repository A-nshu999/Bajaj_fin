/**
 * BFHL Controller - Handles all BFHL endpoint logic
 */

const { sendSuccess, sendError } = require('../utils/response');
const { generateFibonacci } = require('../services/fibonacciService');
const { filterPrimes } = require('../services/primeService');
const { calculateLCM } = require('../services/lcmService');
const { calculateHCF } = require('../services/hcfService');
const { getAIResponse } = require('../services/aiService');

/**
 * Handle POST /bfhl request
 */
const handleBFHL = async (req, res, next) => {
  try {
    const { fibonacci, prime, lcm, hcf, AI } = req.body;
    let result;

    if (fibonacci !== undefined) {
      // Handle Fibonacci request
      result = generateFibonacci(fibonacci);
      return sendSuccess(res, result);
    }

    if (prime !== undefined) {
      // Handle Prime request
      result = filterPrimes(prime);
      return sendSuccess(res, result);
    }

    if (lcm !== undefined) {
      // Handle LCM request
      result = calculateLCM(lcm);
      return sendSuccess(res, result);
    }

    if (hcf !== undefined) {
      // Handle HCF request
      result = calculateHCF(hcf);
      return sendSuccess(res, result);
    }

    if (AI !== undefined) {
      // Handle AI request
      try {
        result = await getAIResponse(AI);
        return sendSuccess(res, result);
      } catch (aiError) {
        return sendError(res, aiError.message, 502);
      }
    }

    // This should not happen due to validation, but just in case
    return sendError(res, 'Invalid request: no valid operation specified', 400);
  } catch (error) {
    next(error);
  }
};

module.exports = {
  handleBFHL
};

