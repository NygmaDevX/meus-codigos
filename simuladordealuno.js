
let nome ="Marcelo";
let idade = 17;

let nota1 = 7;
let nota2 = 8;
let nota3 = 9;

console.log("Boletim")
console.log("");

console.log("Nota 1:",nota1)
console.log("");
console.log("Nota 2:",nota2)
console.log("");
console.log("Nota 3:",nota3)

let media = ( nota1 + nota2 + nota3 )/3;
console.log("");
console.log("Média:", media);
console.log("");

if ( media >=7 ) {
    console.log("O aluno " +nome+ " foi Aprovado!")
} else {
    console.log("O aluno " +nome+ " foi Reprovado!")
}
console.log("");

console.log("Idade: ",idade );
if ( idade >=18) {
    console.log("O aluno "+nome+" tem mais de 18 anos")    
} else {
    console.log("O aluno "+nome+" tem menos de 18 anos ")
}