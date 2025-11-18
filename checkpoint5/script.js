// STRING MANIPULATION FUNCTIONS

function reverseString(str) {
    return str.split("").reverse().join("");
}
console.log("Reversed:", reverseString("hello"));


function countCharacters(str) {
    return str.length;
}
console.log("Character Count:", countCharacters("hello world"));


function capitalizeWords(sentence) {
    let words = sentence.split(" ");
    for (let i = 0; i < words.length; i++) {
        words[i] = words[i][0].toUpperCase() + words[i].slice(1);
    }
    return words.join(" ");
}
console.log("Capitalized:", capitalizeWords("i love javascript"));


// ARRAY FUNCTIONS

function findMax(arr) {
    return Math.max(...arr);
}
console.log("Max:", findMax([3, 7, 2, 9, 4]));


function findMin(arr) {
    return Math.min(...arr);
}
console.log("Min:", findMin([3, 7, 2, 9, 4]));


function sumArray(arr) {
    let sum = 0;
    for (let num of arr) {
        sum += num;
    }
    return sum;
}
console.log("Sum:", sumArray([3, 7, 2, 9, 4]));


function filterArray(arr, condition) {
    return arr.filter(condition);
}
console.log("Filtered (greater than 5):", filterArray([3, 7, 2, 9, 4], x => x > 5));


// MATHEMATICAL FUNCTIONS

function factorial(n) {
    let result = 1;
    for (let i = 1; i <= n; i++) {
        result *= i;
    }
    return result;
}
console.log("Factorial of 5:", factorial(5));


function isPrime(n) {
    if (n < 2) return false;
    for (let i = 2; i <= Math.sqrt(n); i++) {
        if (n % i === 0) return false;
    }
    return true;
}
console.log("Is 7 Prime?", isPrime(7));


function fibonacci(n) {
    let seq = [0, 1];
    for (let i = 2; i < n; i++) {
        seq.push(seq[i - 1] + seq[i - 2]);
    }
    return seq.slice(0, n);
}
console.log("Fibonacci (10 terms):", fibonacci(10));