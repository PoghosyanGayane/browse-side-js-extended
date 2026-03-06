"use strict";
// SUB-TASK 17
// Render 200 list items efficiently: 
// build them in memory first (e.g., DocumentFragment), then append once.
// Measure roughly using console.time
console.time("listMaking");
console.time("DocFragMaking");

const ul = document.querySelector("ul");
const docFrag = new DocumentFragment();

for(let i = 0; i < 200; ++i) {
    const li = document.createElement("li");
    li.textContent = `list item ${i + 1}`
    docFrag.append(li);
}
console.timeEnd("DocFragMaking");

// console.log(docFrag.childElementCount);
ul.appendChild(docFrag);
// console.log(docFrag.childElementCount);

console.timeEnd("listMaking");
