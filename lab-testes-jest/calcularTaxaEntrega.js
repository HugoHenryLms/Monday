function calcularTaxaEntrega(distanciaKm) {
    if (distanciaKm < 1 || distanciaKm > 100) {
        throw "DistanciaInvalidaException";
    }
    
    if (distanciaKm <= 10) {
        return 5;
    }
    if (distanciaKm <= 50) {
        return 15;
    }
    return 30;
}

module.exports = { calcularTaxaEntrega };
