// TASK 7

import { createCounter } from "./counter.js";

let value = createCounter();

value.inc();
value.inc();
value.inc();
value.inc();
console.log(value.get());

value.dec();
value.dec();
console.log(value.get());