/**
 * LCM (Least Common Multiple) service
 */

/**
 * Calculate GCD (Greatest Common Divisor) using Euclidean algorithm
 * @param {number} a - First number
 * @param {number} b - Second number
 * @returns {number} GCD of a and b
 */
const gcd = (a, b) => {
  a = Math.abs(a);
  b = Math.abs(b);
  
  while (b !== 0) {
    const temp = b;
    b = a % b;
    a = temp;
  }
  
  return a;
};

/**
 * Calculate LCM of two numbers
 * @param {number} a - First number
 * @param {number} b - Second number
 * @returns {number} LCM of a and b
 */
const lcmOfTwo = (a, b) => {
  if (a === 0 || b === 0) {
    return 0;
  }
  return Math.abs(a * b) / gcd(a, b);
};

/**
 * Calculate LCM of an array of numbers
 * @param {Array<number>} numbers - Array of numbers
 * @returns {number} LCM of all numbers in the array
 */
const calculateLCM = (numbers) => {
  if (!Array.isArray(numbers) || numbers.length === 0) {
    throw new Error('Input must be a non-empty array');
  }

  // Validate all elements are integers
  if (!numbers.every(num => typeof num === 'number' && Number.isInteger(num))) {
    throw new Error('All array elements must be integers');
  }

  // Filter out zeros (LCM with zero is zero)
  const nonZeroNumbers = numbers.filter(num => num !== 0);
  if (nonZeroNumbers.length === 0) {
    return 0;
  }

  let result = Math.abs(nonZeroNumbers[0]);
  for (let i = 1; i < nonZeroNumbers.length; i++) {
    result = lcmOfTwo(result, Math.abs(nonZeroNumbers[i]));
  }

  return result;
};

module.exports = {
  calculateLCM
};

