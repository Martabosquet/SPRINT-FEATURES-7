// MIDDLEWARE PARA RUTAS INEXISTENTES (404)
// Captura cualquier petición HTTP dirigida a una URL o método que no esté registrado en los enrutadores.
export const notFound = (req, res, next) => {
    const error = new Error(`Ruta no encontrada: ${req.method} ${req.url}`)
    error.statusCode = 404
    next(error)
}
