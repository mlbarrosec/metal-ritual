module.exports = (err, req, res, next) => {
    const statusCode = err.status || 500;
    const message = err.message || 'Ocorreu um erro interno no servidor';
    
    res.status(statusCode).json({ error: message });
}