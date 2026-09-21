let c: number = 5;
console.log(c);
function a(): number {
    return c;
}

c = a();
console.log(c);

var tuple = [10, "alma"];

enum napok {
    hetfo = "pizza1",
    kedd = "pizza2",
    szerda = "pizza3"
}

console.log(napok.hetfo);