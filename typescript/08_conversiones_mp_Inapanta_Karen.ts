const combustibleRecibido = "8500";
const recargaCombustible: number = 1500;

// Conversion de string a numero usando parseInt
const combustibleTotal = parseInt(combustibleRecibido) + recargaCombustible;
console.log("Combustible total en tanque:", combustibleTotal); // Combustible total en tanque: 10000

// Otra forma de conversion usando Number()
const combustibleTotal1 = Number(combustibleRecibido) + recargaCombustible;
console.log("Combustible total 1:", combustibleTotal1); // Combustible total 1: 10000

// Otra forma de conversion usando el operador unario +
const combustibleTotal2 = +combustibleRecibido + recargaCombustible;
console.log("Combustible total 2:", combustibleTotal2); // Combustible total 2: 10000

// Conversion de numero a string
const combustibleTotalString = combustibleTotal.toString();
console.log("Combustible total string:", combustibleTotalString); // Combustible total string: 10000

// Conversion decimal con parseFloat
const pesoCargaString = "255.7";
const pesoCargaFloat = parseFloat(pesoCargaString) + recargaCombustible;
console.log("Carga total de vuelo float:", pesoCargaFloat); // Carga total de vuelo float: 1755.7