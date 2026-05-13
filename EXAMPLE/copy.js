const user = {
    name: "Aubrey",
    address : {
        city: "Bandung",
    },
};

const userCopy = {...user};

userCopy.name = "Aubrey Putra";
userCopy.address.city = "Jakarta";

console.log("User Asli:", user);
console.log("User Copy:", userCopy);

const numbers = [{value: 1}, {value: 2}];

numbersCopy = [0].value = 99;

console.log("Numbers Asli:", numbers);
console.log("Numbers Copy:", numbersCopy);

const userDeep = JSON.parse(JSON.stringify(user));

userDeep.address.city = "Jakarta";

console.log("User Asli:", user);
console.log("User Deep Copy:", userDeep);