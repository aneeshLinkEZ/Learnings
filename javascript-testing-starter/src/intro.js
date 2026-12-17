// Lesson: Writing your first tests
export function max(a, b) {
  return (a > b) ? a : b;
}

// Exercise
export function fizzBuzz(n) {
  if (n % 3 === 0 && n % 5 === 0) return 'FizzBuzz';
  if (n % 3 === 0) return 'Fizz';
  if (n % 5 === 0) return 'Buzz';
  return n.toString();
}

export function calculateAvg(numbers) {
  if (numbers.length === 1) {
    return numbers[0];
  }

  if (numbers.length > 1) {
    return numbers.reduce((sum, num) => sum + num) / numbers.length
  }
  return (numbers.length === 1) ? numbers[0] : NaN;
}

export function calFactorial(n) {
  if(n < 0) return undefined;
  
  if(n === 0 || n === 1) return 1;
  
  return n * calFactorial(n - 1);
}