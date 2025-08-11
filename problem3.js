function square(number) {
  return number * number;
}

function double(number) {
  return number * 2;
}

function addFive(number) {
  return number + 5;
}

function squareDoubleAddFive(number) {
  const res = addFive(double(square(number)));

  console.log(res);
}

squareDoubleAddFive(5);
