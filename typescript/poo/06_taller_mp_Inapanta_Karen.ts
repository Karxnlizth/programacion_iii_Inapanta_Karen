const serviciosVuelo = [
    {
        matricula: "HC-AIR-1234",
        aeronave: "Boeing 737",
        tipo: "mantenimiento",
        horas: 3,
        repuestos: 80
    },
    {
        matricula: "HC-AIR-5678",
        aeronave: "Airbus A320",
        tipo: "reparacion",
        horas: 5,
        repuestos: 250
    },
    {
        matricula: "HC-AIR-9012",
        aeronave: "Embraer 190",
        tipo: "mantenimiento",
        horas: 2,
        repuestos: 45
    },
    {
        matricula: "HC-AIR-3456",
        aeronave: "Boeing 787",
        tipo: "reparacion",
        horas: 8,
        repuestos: 400
    },
    {
        matricula: "HC-AIR-7890",
        aeronave: "ATR 72",
        tipo: "diagnostico",
        horas: 2,
        repuestos: 0
    }
];

class ServicioAeronautico {
    public matricula: string;
    public aeronave: string;
    public tipo: string;
    public horas: number;
    public repuestos: number;

    constructor(
        matricula: string,
        aeronave: string,
        tipo: string,
        horas: number,
        repuestos: number
    ) {
        this.matricula = matricula;
        this.aeronave = aeronave;
        this.tipo = tipo;
        this.horas = horas;
        this.repuestos = repuestos;
    }

    calcularManoObra(): number {
        let tarifa: number = 0;
        switch (this.tipo) {
            case "mantenimiento":
                tarifa = 20;
                break;
            case "reparacion":
                tarifa = 35;
                break;
            case "diagnostico":
                tarifa = 15;
                break;
            default:
                throw new Error("Servicio aeronautico no valido");
        }

        return this.horas * tarifa;
    }

    calcularSubtotal(): number {
        return this.repuestos + this.calcularManoObra();
    }

    calculaDescuento(): number {
        const subtotal = this.calcularSubtotal();
        if (subtotal >= 500) {
            return subtotal * 0.15;
        } else if (subtotal >= 200) {
            return subtotal * 0.1;
        } else {
            return 0;
        }
    }

    calcularIva(): number {
        const baseImponible = this.calcularSubtotal() - this.calculaDescuento();
        return baseImponible * 0.15;
    }

    calcularTotal(): number {
        return this.calcularSubtotal() - this.calculaDescuento() + this.calcularIva();
    }
}

const ordenesVuelo: ServicioAeronautico[] = serviciosVuelo.map(
    servicio => new ServicioAeronautico(
        servicio.matricula,
        servicio.aeronave,
        servicio.tipo,
        servicio.horas,
        servicio.repuestos
    )
);

const facturasVuelo = ordenesVuelo.map(orden => ({
    matricula: orden.matricula,
    aeronave: orden.aeronave,
    repuesto: orden.repuestos,
    manoObra: orden.calcularManoObra(),
    subTotal: orden.calcularSubtotal(),
    descuento: orden.calculaDescuento(),
    iva: orden.calcularIva(),
    total: orden.calcularTotal(),
}));

console.table(facturasVuelo);

let contador: number = 1;
let totalFacturasFor: number = 0;
let objetoMayor: any;

for (let factura of facturasVuelo) {
    console.log("Numero: ", contador);
    console.log("Matricula: ", factura.matricula);
    console.log("Aeronave: ", factura.aeronave);
    console.log("Repuesto: ", factura.repuesto);
    console.log("Mano de Obra: ", factura.manoObra);
    console.log("SubTotal: ", factura.subTotal);
    console.log("Descuento: ", factura.descuento);
    console.log("IVA: ", factura.iva);
    console.log("Total: ", factura.total);
    contador++;
    totalFacturasFor += factura.total;
    if ((objetoMayor && factura.total > objetoMayor.total) || !objetoMayor) {
        objetoMayor = factura;
    }
}

const totalFacturas = facturasVuelo.reduce((acumulador, factura) => acumulador + factura.total, 0);
console.log("Total Facturas: ", totalFacturas.toFixed(2));
console.log("Total de Facturas con el For: ", totalFacturasFor.toFixed(2));

const promedioFacturacion: number = totalFacturas / facturasVuelo.length;
console.log(`Promedio de facturas: ${promedioFacturacion.toFixed(2)}`);
console.log("Promedio de facturas: " + promedioFacturacion.toFixed(2));
console.log("Promedio de facturas: ", promedioFacturacion.toFixed(2));

const mayorFactura = facturasVuelo.reduce((mayor, actual) => {
    if (actual.total > mayor.total) {
        return actual;
    } else {
        return mayor;
    }
});

console.log("Factura con mayor Monto:  Matricula: ", mayorFactura.matricula, "Aeronave: ", mayorFactura.aeronave);
console.log("Factura con mayor Monto for:  Matricula: ", objetoMayor.matricula, "Aeronave: ", objetoMayor.aeronave);

let contadorMantenimiento: number = 0;
let contadorReparacion: number = 0;
let contadorDiagnostico: number = 0;

for (let servicio of serviciosVuelo) {
    if (servicio.tipo === "mantenimiento") {
        contadorMantenimiento++;
    } else if (servicio.tipo === "reparacion") {
        contadorReparacion++;
    } else if (servicio.tipo === "diagnostico") {
        contadorDiagnostico++;
    }
}

console.log("Contador Diagnostico", contadorDiagnostico);
console.log("Contador Mantenimiento", contadorMantenimiento);
console.log("Contador Reparacion", contadorReparacion);

const aeronavesDescuentos: any[] = facturasVuelo.filter(factura => factura.descuento > 0);
const reporteDescuento: any[] = aeronavesDescuentos.map(
    factura => ({
        matricula: factura.matricula,
        aeronave: factura.aeronave,
        descuento: factura.descuento
    })
);

console.table(reporteDescuento);