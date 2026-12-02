const energiaRecibida = "8500";
const recargaEnergia: number = 1500;

//Conversion de string a numero usando parseInt
const energiaTotal = parseInt(energiaRecibida) + recargaEnergia;
console.log("Energía total:", energiaTotal); // Energía total: 10000 

//otra forma de conversion usando Number()
const energiaTotal1 = Number(energiaRecibida) + recargaEnergia;
console.log("Energía total 1:", energiaTotal1); // Energía total 1: 10000

//otra forma de conversion usando el operacor unario +
const energiaTotal2 = +energiaRecibida + recargaEnergia;
console.log("Energía total 2:", energiaTotal2); // Energía total 2: 10000

//conversion de numero a string 
const energiaTotalString = energiaTotal.toString();
console.log("Energía total string:", energiaTotalString); // Energía total string: 10000

//
const energiaTotalString2 = "255.7";
const energiaTotalFloat =parseFloat(energiaTotalString2)+ recargaEnergia;
console.log("Energía total float:", energiaTotalFloat); // Energía total float: 1705.7