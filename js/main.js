function Prime(num) {
  if (num < 2) return false;
  for (let i = 2; i <= Math.sqrt(num); i++) {
    if (num % i === 0) {
      return false;
    }
  }
  return true;
}
function factorial(num) {
  if (num < 0) return "not defined";
  let result = 1;
  for (let i = 1; i <= num; i++) {
    result *= i;
  }
  return result;
}
let number = +prompt("Please enter a number : ");
if (Prime(number)) {
  document.write(
    `<div class="frame prime">${number} is the prime number</div>`
  );
} else {
  document.write(
    `<div class="frame notPrime">${number} is not a prime number</div>`
  );
}
document.write(
  `<div class="frame factorial"> factorial ${number} = ${factorial(
    number
  )}</div>`
);
