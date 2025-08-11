const numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

function sumEvenNumbers(numbers) {
  return numbers.reduce((sum, number) => {
    if (number % 2 === 0) {
      return sum + number;
    }
    return sum;
  }, 0);
}

const res = sumEvenNumbers(numbers);

console.log(res);
