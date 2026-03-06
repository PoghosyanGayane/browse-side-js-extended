"use strict";
// TASK 1
console.log("Script started.");

const title = document.getElementById("title");

console.log("DOM element:", title);


// TASK 2
// Write a script that demonstrates: 
// let/const, 5 different types, truthy/falsy examples, 
// and 3 equality comparisons (including a surprising one)

let myAge = 20;                 
const myName = "Gayane";

console.log("My Name:", myName);
console.log("My Age:", myAge);

let numberType = 42;          
let stringType = "Hello";     
let booleanType = true;       
let undefinedType;            
let objectType = { city: "Yerevan" }; 

console.log(typeof numberType);
console.log(typeof stringType);
console.log(typeof booleanType);
console.log(typeof undefinedType);
console.log(typeof objectType);
  
let falsyValues = [0, "", null, undefined, NaN, []];         

falsyValues.forEach((value) => {
    if (value === true)
        console.log("Imposible");
})

console.log(5 == "5");   
console.log(5 === "5"); 

// TASK 3
// Implement utility functions: 
// (1) formatName(first, last), 
// (2) clamp(value, min, max), 
// (3)isEmailLike(text).
// Log test cases

function formatName(first, last) {
    const formatFirst = first.slice(0, 1).toUpperCase() + first.slice(1).toLowerCase();
    const formatLast = last.slice(0, 1).toUpperCase() + last.slice(1).toLowerCase();
    return formatFirst + " " + formatLast;
}

const properName = formatName("gaYanE","PoGHosYan");
console.log(properName);

function clamp(value, min, max){
    if (min > max){
        return "WRONG INPUT";
    }
    if (value < min) {
        return min;
    }
    if (value > max){
        return max;
    }
    return value;
}

console.log(clamp(10, 1, 5));
console.log(clamp(10, 4, 15));
console.log(clamp(10, 14, 555));
console.log(clamp(120, 130, 500));
console.log(clamp(111, 501, 500));

function isEmailLike(text){
    const emailRegEx = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    return emailRegEx.test(text);
}

console.log(isEmailLike("gayane.poghosyan04@gmail.com"));
console.log(isEmailLike("lalala@gmail.ru"));
console.log(isEmailLike("marShniKmail.ru"));
console.log(isEmailLike("gayane.poghosyan04@gmail.c"));