/**
 * Fibonacci service - generates first N Fibonacci numbers
 */

/**
 * Generate first N Fibonacci numbers
 * @param {number} n - Number of Fibonacci numbers to generate
 * @returns {Array<number>} Fibonacci series
 */
const generateFibonacci = (n) => {
  if (n < 0) {
    throw new Error('Fibonacci number must be non-negative');
  }

  if (n === 0) {
    return [0];
  }

  if (n === 1) {
    return [0, 1];
  }

  const series = [0, 1];
  
  // Generate first n numbers (already have 2, need n-2 more)
  for (let i = 2; i < n; i++) {
    series.push(series[i - 1] + series[i - 2]);
  }

  return series;
};

module.exports = {
  generateFibonacci
};

