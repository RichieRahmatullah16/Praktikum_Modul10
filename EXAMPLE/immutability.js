//let task = ["Belajar JavaScript", "Mengerjakan tugas", "Istirahat"];
//task.push("Bermain game");
//console.log("Mutable:", task); // Output: ["Belajar JavaScript", "Mengerjakan tugas", "Istirahat", "Bermain game"]

//let tasks = ["Belajar JavaScript", "Mengerjakan tugas", "Istirahat"];
//let newTasks = [...tasks, "Bermain game"];
//console.log("Immutable:", newTasks); // Output: ["Belajar JavaScript", "Mengerjakan tugas", "Istirahat", "Bermain game"]
//console.log("Original tasks:", tasks); // Output: ["Belajar JavaScript", "Mengerjakan tugas", "Istirahat"]

let state = {
    count: 0
};

function increment() {
    state = {
    ...state,    
    count: state.count + 1,
};

console.log(state); // Output: { count: 0 }
}

increment(); // Output: { count: 1 }
increment(); // Output: { count: 2 }
increment(); // Output: { count: 3 }
