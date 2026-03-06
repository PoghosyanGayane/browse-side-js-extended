// TASK 6
// Create a 'profile' object. 
// Write a function that returns an updated copy when changing nested
// fields (no mutation). Show before/after.

const profile = {
    name: "Gayane",
    surname: "Poghosyan",
    citizenship: ["Armenian"],
    age: 21,
    registeredAdress: {
        city: "Yerevan",
        steet: "Adonts",
    },
}

function createCopy(obj){
    const newObj = { };
    for (key in obj) {
        if (typeof obj[key] === 'object'){
            newObj[key] = createCopy(obj[key]);
        }
        else {
            newObj[key] = obj[key];
        }
    }
    return newObj;
}

newProfile = createCopy(profile);
newProfile.registeredAdress.street = "Malkasyants";
console.log(`original profile below`);
console.log(profile);
console.log(`changed profile below`);
console.log(newProfile);
