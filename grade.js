//grade assigning program
let grade = Number(prompt("Enter your grade"));
if (grade >= 80 && grade <= 100) {
    console.log("A");
}
else if (grade >= 70 ) {
    console.log("B");
}
else if (grade >= 60) {
    console.log("C");
}
else if (grade >= 50 ) {
    console.log("D");
}
else if (grade >= 0 ) {
    console.log("E");
}
else {
    console.log("Invalid score");
}
