import http from './httpClient'

export async function obtenerLibroDiario() {
    return await http.get('/reportes/libro-diario')
}

export async function obtenerLibroMayor() {
    return await http.get('/reportes/libro-mayor')
}

export async function obtenerBalanceGeneral() {
    return await http.get('/reportes/balance-general')
}

export async function obtenerEstadoResultados() {
    return await http.get('/reportes/estado-resultados')
}

export async function obtenerBalanceComprobacion() {
    return await http.get('/reportes/balance-comprobacion')
}