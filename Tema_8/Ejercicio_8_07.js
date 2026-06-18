function quickSort(arr) {
    if (arr.length <= 1) return arr;

    let pivote = arr[0];
    let menores = arr.slice(1).filter(x => x <= pivote);
    let mayores = arr.slice(1).filter(x => x > pivote);

    return [...quickSort(menores), pivote, ...quickSort(mayores)];
}

let arr = Array.from({ length: 100000 }, () => Math.random());

console.time("quickSort");
quickSort(arr);
console.timeEnd("quickSort");