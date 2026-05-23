let numero1=document.getElementById("numero1")
let numero2=document.getElementById("numero2")
let suma=document.getElementById("suma")
let resta=document.getElementById("resta")
let multiplicacion=document.getElementById("multiplicacion")
let division=document.getElementById("division")
let calcular=document.getElementById("calcular")
let resultado

suma.addEventListener("click",sumar)
resta.addEventListener("click",restar)
multiplicacion.addEventListener("click",multiplicar)
division.addEventListener("click",dividir)


function sumar(){
let n1=Number(numero1.value)
let n2=Number(numero2.value),

resultado=n1+n2
calcular.textContent=resultado
}
function restar(){
let n1=Number(numero1.value)
let n2=Number(numero2.value),
resultado=n1-n2
calcular.textContent=resultado
}
function multiplicar(){
let n1=Number(numero1.value)
let n2=Number(numero2.value),
resultado=n1*n2
calcular.textContent=resultado
}
function dividir(){
let n1=Number(numero1.value)
let n2=Number(numero2.value),
resultado=n1/n2
calcular.textContent=resultado
}
