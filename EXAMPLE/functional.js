//const numbers = [1, 2, 3, 4];

//const hasilFilter = numbers.filter(function (n) {
    //return n % 2 === 0;
//});    

//console.log("Filter:", hasilFilter); // Output: [2, 4, 6, 8, 10]

//const numbers = [1, 2, 3, 4];

//const hasilReduce = numbers.reduce(function (acc, n) {
    //return acc + n;
//}, 0);    

//console.log("Reduce:", hasilReduce); // Output: [2, 4, 6, 8, 10]

//const kali = (a, b) => a * b;

//console.log(kali(3, 4)); // Output: 12

//let total = 10;

//function tambahNilai(x) {
    //total = total + x;
    //return total;
//}

//console.log(tambahNilai(5)); // Output: 15
//console.log(total); // Output: 25

const tambah = (a, b) => a + b;
console.log("Pure:", tambah(2, 3)); // Output: 5

let nilai = 0;
function tambahGlobal(x) {
    nilai += x;
    return nilai;
}

console.log("Non-Pure:", tambahGlobal(5)); // Output: 5
console.log("Non-Pure:", tambahGlobal(3)); // Output: 8