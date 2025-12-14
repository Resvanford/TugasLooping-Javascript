const prompt = require (`prompt-sync`)({sigint :true})

console.log(`soal 1`)
console.log("Cerdas Cerdas Cerdas Cerdas");
console.log(`soal 2`)
for (let i = 0; i < 4; i++) {
  console.log("Cerdas");
}
console.log(`soal 3`)
console.log("A. Cerdas\nB. Cerdas\nC. Cerdas\nD. Cerdas");

console.log(`soal 4`)
let sum = 0;
for (let i = 1; i <= 5; i++) {
  sum += i;
}
console.log("1 2 3 4 5 = " + sum);

console.log(`soal 5`)
sum = 0;
let str = "";
for (let i = 1; i <= 5; i++) {
  sum += i;
  str += i;
  if (i < 5) str += " + ";
}
console.log(str + " = " + sum);