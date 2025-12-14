const prompt = require (`prompt-sync`)({sigint :true})

console.log(`Soal 6`)
sum = 0;
for (let i = 1; i <= 5; i++) {
  console.log(i);
  sum += i;
}
console.log("—+");
console.log(sum);
console.log(`Soal 7`)
sum = 0;
str = "";
for (let i = 1; i <= 5; i += 2) {
  sum += i;
  str += i;
  if (i < 5) str += " + ";
}
console.log(str + " = " + sum);
console.log(`Soal 8`)
sum = 0;
str = "";
for (let i = 2; i <= 10; i += 2) {
  sum += i;
  str += i;
  if (i < 10) str += " + ";
}
console.log(str + " = " + sum);
console.log(`Soal 9`)
for (let i = 0; i < 5; i++) {
  let line = "";
  for (let j = 1; j <= 5; j++) {
    line += j;
  }
  console.log(line);
}

console.log(`Soal 10`)
for (let i = 0; i < 5; i++) {
  console.log("a".repeat(6));
}

console.log(`Soal 11`)
for (let i = 1; i <= 5; i++) {
  console.log("*".repeat(i));
}