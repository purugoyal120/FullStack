// //Map 
// let nArr= arr.map(n=>n*n*n);
// console.log(nArr);


// //Filter
// nArr= arr.filter(n=>n>3);
// console.log(fArr);


// //Find
// let element= arr.find(n=>n>3);
// console.log(element);


// //Reduce
// let total= arr.reduce((sum,n)=>sum+n,0);
// console.log(total);


//Temperature Conversion

let celsius = 25;
let fahrenheit = (celsius * 9 / 5) + 32;

console.log(fahrenheit);


//Simple Profile Genrator

let name = "John Doe";
let favN = 30;
let occupation = "Software Engineer";

console.log(name, favN, occupation);

//FizzBuzz Basic

for (let i = 1; i <= 100; i++) {
    if (i % 3 === 0 && i % 5 === 0) {
        console.log("FizzBuzz");
    } else if (i % 3 === 0) {
        console.log("Fizz");
    }
    else if (i % 5 === 0) {
        console.log("Buzz");
    }
    else {
        console.log(i);
    }
}


//Factorial Calculator

function factorial(n) {
    if (n === 0 || n === 1) {
        return 1;
    } else {
        return n * factorial(n - 1);
    }}

//Example usage
