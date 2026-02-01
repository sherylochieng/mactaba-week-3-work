

//for loop
// for (let num = 1; num < 10; num ++){
//     console.log(num);
// }
// // //1,2,3,4.....9

// //write a for loop that prints numbers from 0 t0 20
// for ( let score = 0; score <= 20; score++){
//     console.log(score)

// }

//write a js program that print all even numbers between 1 and 100

// for(let points = 1; points<=100; points++){

//     if (points % 2 === 0){
//         console.log(`point ${points} is an even number`)
//     }

//     else if(points % 2 ===1){
//         console.log(`point ${points} is an odd number`)
//     }


// }

// // arrays - data structure
// names = ["Jake","John","Jude","Jake"]
// numbers=[1,2,3,4,5,6,7,8,9]
// mix_arr=[1,"home",true,10,"Kenya"]
// arr_arr=[[1,2,3],["names","trand"]]


 
// names.push("bona")
// names.pop()
// names.unshift("Ogeto")
// names.shift()


//write a js program that returns the maximum age in the array below
// let ages=[34,78,12,1000,56,89,98]
// let maxAge=ages[0]

// for(let i=1; i<ages.length ; i++){
//     if (ages[i]>maxAge){
//         maxAge=ages[i]

//     }
    

 
// }
// console.log(maxAge)

// let minAge=ages[0]
//  for(let i=1; i<ages.length; i++){

//     if(ages[i]<minAge){
//         minAge=ages[i]
//     }

//  }
//  console.log(minAge)

// let prices = [15, 50, 25, 100, 75];

// // Your code here:
// // 1. Define minPrice as first item
// // 2. Loop from index 1 to end
// // 3. If current price is SMALLER, replace minPrice
// // 4. Print final answer

// let minPrice = prices[0]

// for(i=1; i<prices.length; i++){

//     if (prices[i] < minPrice){
//         minPrice = prices[i]
//     } 
// }
//  console.log(minPrice)

//GIVEN AN ARRAY OF NUMBERS ,USE A FOR LOOP TO CALCULATE THE SUM
// let prices = [15, 50, 25, 100, 75];

// let sum=prices[0] 

// for (i=1; i<prices.length; i++){
   
//     sum = sum + prices[i]
// }
//  console.log(sum)

 //USING A FOR LOOP,COUNT HOW MANY EVEN NUMBERS ARE IN ARRAY
//  let prices = [15, 50, 25, 100, 75];

//  let countIsEven = 0

// for(i=0; i<prices.length; i++){

//     if (prices[i] % 2===0){
//         //countIsEven = countIsEven +1
//         countIsEven++
//     }
// }

// console.log(countIsEven)

//FIND THE SECOND LARGEST NUMBER IN AN ARRAY USING FOR LOOP
let prices = [15, 50, 25, 100, 75];

// largest
let largest = prices[0];
for (let i = 1; i < prices.length; i++) {
    if (prices[i] > largest) {
        largest = prices[i];
    }
}


let secondLargest = -Infinity;
for (let i = 0; i < prices.length; i++) {
    if (prices[i] > secondLargest && prices[i] < largest) {
        secondLargest = prices[i];
    }
}


console.log( secondLargest)