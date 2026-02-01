
//FUNCTIONS

//write a function that checks whether a number is divisible by 7

// let num1Input=Number(prompt('Enter a number'))
// function divisibleSeven (num1Input){
    
//     if (num1Input % 7 ===0){
//         console.log(`${num1Input} is divisible by 7`)}
//         else{
//             console.log('not divisible by 7')
//         }


// }


// divisibleSeven(num1Input)

//write afunction that takes in a list of student scores as aparameter 
// and returns the maximum score



// function maxScore(scores){
    
    
//     let highScore = scores[0]

//     for (i=1; i<scores.length; i++)
//    {

//         if( scores[i] > highScore){
//             highScore = scores[i]
//         }
//         //return highScore(this was incorrect you cannot return inside a for loop,you return)
    
//     }

//    console.log(highScore)

// }


// maxScore([15, 50, 25, 100, 75]);


const maxScore = (scores)=>{
    
     let highScore = scores[0]

    for (i=1; i<scores.length; i++){

        if( scores[i] > highScore){
            highScore = scores[i]
        }
        
    }

    return highScore

}

console.log(maxScore([15, 50, 25, 100, 75]))
