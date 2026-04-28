import http from './httpClient'

export async function obtenerCuentas() {
    return await http.get('/cuentas')
}

export async function obtenerCuentasMovimiento() {
    return await http.get('/cuentas/movimiento')
}