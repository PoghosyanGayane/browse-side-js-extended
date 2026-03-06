"use strict";
// SUB-TASK 8
// Create a page with a few elements 
// and write JS that reads: heading text, a data-* attribute,
// and the count of list items. Print results

const heading = document.querySelector("h1");
console.log(`heading says ${heading.innerHTML}`);

const dataIndexedEl = document.querySelectorAll("[data-index]");
console.log(dataIndexedEl);
console.log(dataIndexedEl.length);

dataIndexedEl[1].dataset.priority = "40";
console.log(dataIndexedEl[1]);

