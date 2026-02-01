
// Get number from user
let num = Number(prompt("Enter a number between 2 and 20:"));

// Check  cases with(1,2,3,5,7) first
if (num <= 1) {
    console.log(num + " is NOT prime (must be greater than 1)");
}
else if (num === 2) {
    console.log(num + " is PRIME");
}
else if (num % 2 === 0) {
    console.log(num + " is NOT prime (divisible by 2)");
}
else if (num % 3 === 0) {
    console.log(num + " is NOT prime (divisible by 3)");
}
else if (num % 5 === 0) {
    console.log(num + " is NOT prime (divisible by 5)");
}
else if (num % 7 === 0) {
    console.log(num + " is NOT prime (divisible by 7)");
}
else {
    console.log(num + " is PRIME");
}