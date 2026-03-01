// - For each number from 1-100, the program prints the number
for(let i:number = 1; i <= 100; i++){
    fizzBuzz(i);
}

// - If the number is evenly divisible by 3, the program also prints "fizz"
// - If the number is evenly divisible by 5, the program also prints "buzz"
// - If it's evenly divisible by both, it prints "fizzbuzz"
// - The program should use a method to determine what to print.

function fizzBuzz(num:number){
    if (num % 3 === 0 && num % 5 === 0)  {
        console.log("fizzbuzz")
    } else if (num % 3 === 0) {
        console.log("fizz")
    } else if (num % 5 === 0) {
        console.log("buzz")
    }
}

// console.log();
// fizzBuzz(15)