"use strict"

// TASK 4 
// Create a script that takes an array of numbers and produces: 
// min, max, average, and a histogram object (value -> count).
function findMax(max, value, index, array) {
    if (max <= value) {
        max = value;
    }
    return max;
}

function findMin(min, value, index, array) {
    if (min >= value) {
        min = value;
    }
    return min;
}

function findSum(array) {
    return array.reduce((sum, value) => sum += value);
}

function findAverage(array) {
    return findSum(array)/array.length;
}

function createHistogram(array) {
    const histogram = {};

    array.forEach((value) => histogram[value] = 0);

    for (let i = 0; i < array.length; ++i){
        histogram[array[i]]++;
    }

    return histogram;
}

const nums = [456, 8520, 456210, 787, 555, 4, 4];

const maxEl = nums.reduce(findMax);
const minEl = nums.reduce(findMin);
const average = findAverage(nums);

const histogram = createHistogram(nums);

console.log(maxEl, minEl, average, histogram);

