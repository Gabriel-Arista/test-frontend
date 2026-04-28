import http from './httpClient'

export async function guardarTransaccionCompleta({ fecha, glosa, lineas }) {
  const payload = {
    fecha_tsc: fecha,
    glosa,
    lineas: lineas.map((linea) => ({
      id_cuenta: Number(linea.id_cuenta),
      descripcion_linea: linea.descripcion_linea || null,
      debe: Number(linea.debe || 0),
      haber: Number(linea.haber || 0)
    }))
  }

  return await http.post('/transacciones', payload)
}

export async function eliminarTransaccion(id_tsc) {
  return await http.del(`/transacciones/${id_tsc}`)
}

export async function eliminarTodasTransacciones() {
  return await http.del('/transacciones')
}

export async function editarTransaccion(id_tsc, { fecha, glosa, lineas }) {
  const payload = {
    fecha_tsc: fecha,
    glosa,
    lineas: lineas.map((linea) => ({
      id_cuenta: Number(linea.id_cuenta),
      descripcion_linea: linea.descripcion_linea || null,
      debe: Number(linea.debe || 0),
      haber: Number(linea.haber || 0)
    }))
  }

  return await http.put(`/transacciones/${id_tsc}`, payload)
}