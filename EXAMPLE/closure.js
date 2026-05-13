//function buatCounter() {
    //let count = 0; // Variabel count berada dalam scope fungsi buatCounter
    //return function() {
        //count++;
        //console.log(count);
    //};
//}

//const counter = buatCounter();
//counter(); // Output: 1
//counter(); // Output: 2
//counter(); // Output: 3

function buatState(nilaiAwal) {
    let state = nilaiAwal; // Variabel state berada dalam scope fungsi buatState

    return function(nilaiBaru) {
        if (nilaiBaru !== undefined) {
            state = nilaiBaru; // Memperbarui nilai state jika nilaiBaru diberikan
        }
        return state; // Mengembalikan nilai state saat ini
    };
}

const hitung = buatState(0);
console.log(hitung());
console.log(hitung(5));
console.log(hitung());