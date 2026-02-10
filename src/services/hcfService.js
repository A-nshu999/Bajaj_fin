/**
 * HCF (Highest Common Factor) / GCD (Greatest Common Divisor) service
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
 * Calculate HCF/GCD of an array of numbers
 * @param {Array<number>} numbers - Array of numbers
 * @returns {number} HCF/GCD of all numbers in the array
 */
const calculateHCF = (numbers) => {
  if (!Array.isArray(numbers) || numbers.length === 0) {
    throw new Error('Input must be a non-empty array');
  }

  // Validate all elements are integers
  if (!numbers.every(num => typeof num === 'number' && Number.isInteger(num))) {
    throw new Error('All array elements must be integers');
  }

  // Filter out zeros (GCD with zero is the other number)
  const nonZeroNumbers = numbers.filter(num => num !== 0);
  if (nonZeroNumbers.length === 0) {
    return 0;
  }

  let result = Math.abs(nonZeroNumbers[0]);
  for (let i = 1; i < nonZeroNumbers.length; i++) {
    result = gcd(result, Math.abs(nonZeroNumbers[i]));
  }

  return result;
};

module.exports = {
  calculateHCF
};

