function diferenciaArrays(arr1, arr2) {
    let set2 = new Set(arr2);
    return arr1.filter(num => !set2.has(num));
}

let arr1 = [1, 2, 3, 4, 5];
let arr2 = [3, 5];

console.log("Diferencia:", diferenciaArrays(arr1, arr2));