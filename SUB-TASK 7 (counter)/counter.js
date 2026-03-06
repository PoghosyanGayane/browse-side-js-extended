// TASK 7
// Create a counter module: export createCounter() 
// that returns {inc, dec, get}. Use it from 
// another file via ES modules.

export function createCounter() {
    let count = 0;

    function inc() {
        count++;
    }

    function dec() {
        count--;
    }

    function get() {
        return count;
    }

    return {inc, dec, get};
}