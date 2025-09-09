let nome = "joao"
let number=5500
if (number <=1000){
    console.log("seu nivel é ferro")
} else if (number >=1001 && number <=2000){
    console.log("seu nivel é bronze")
}else if (number >=2001 && number <=5000){
    console.log("seu nivel é prata")
}else if (number >=5001 && number <=7000){
    console.log("seu nivel é ouro")
} else if (number >=7001 && number <=8000){
    console.log("seu nivel é ascendente")
}else if (number >=8001 && number <=9000){
    console.log("seu nivel é imortal")
}else {
    console.log("seu nivel é radiante")
}console.log(`o heroi ${nome} está no nível ${number}`)