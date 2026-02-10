/**
 * Prime service - filters prime numbers from an array
 */

/**
 * Check if a number is prime
 * @param {number} num - Number to check
 * @returns {boolean} True if prime, false otherwise
 */
const isPrime = (num) => {
  if (num < 2) return false;
  if (num === 2) return true;
  if (num % 2 === 0) return false;

  const sqrt = Math.sqrt(num);
  for (let i = 3; i <= sqrt; i += 2) {
    if (num % i === 0) return false;
  }

  return true;
};

/**
 * Filter prime numbers from an array
 * @param {Array<number>} numbers - Array of numbers
 * @returns {Array<number>} Array of prime numbers
 */
const filterPrimes = (numbers) => {
  if (!Array.isArray(numbers)) {
    throw new Error('Input must be an array');
  }

  return numbers.filter(num => {
    if (typeof num !== 'number' || !Number.isInteger(num)) {
      return false;
    }
    return isPrime(num);
  });
};

module.exports = {
  filterPrimes,
  isPrime
};

