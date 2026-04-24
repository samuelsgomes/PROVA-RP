const acesso =  [10,5,8,12,7]
let total = 0; 

for(let i = 0 ; i < acesso.length; i ++){
    console.log(acesso[i])
    total += acesso[i]
}
console.log(total)

////////////// 2/////////

function promo(preco, desconto){
    let desc = preco * ( desconto / 100);
    let precoFinal = preco - desc;
    return precoFinal;
}
console.log(promo(1000,10));

///////// 3//////////

const usuario = {
    nome: "João",
    idade: 17,
    cidade: "Porto Alegre",
}
console.log("O Usuario " + usuario.nome + "mora em " + usuario.cidade);

///////////////// /4////////////
const pessoas = ["Lucas","Mariana","Pedro","Fernanda","Rafael"];

console.log(pessoas[0])
console.log(pessoas[4])

//////5 ////////////////
let botao = document.getElementById("botao");
let exibir = document.getElementById("Sistema iniciado com sucesso");

botao.addEventListener(exibir)

////////6 /////////////////////
const numerosM =  [50,120,300,80,200,30]

for(let i = 0; i  <numerosM.length;i++){
    if(numerosM[i] > 100){
        console.log(numerosM[i])
    }
}
// //////////////////

pulei //

//////////// 8 ///////////////////
const notas = [
{ nome: "Lucas", nota: 6 },
{ nome: "Mariana", nota: 9 },
{ nome: "Pedro", nota: 7.5 },
{ nome: "Fernanda", nota: 5 },
]
for(let i = 0; i <notas.length; i++){
    if(notas[i].nota > 7){
        console.log(notas[i].nome)
    }
}
//////////////// 9 ////////////////



////////////////// 10 ///////////////
const valores =  [2,4,6,8]
const armazenar = 0;
for(let i = 0; i < valores.length; i++){
    console.log(valores[i] * 2)
}
console.log("Valores dobrados é " + armazenar)