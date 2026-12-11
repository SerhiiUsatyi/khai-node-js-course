const errorResponder = (err, request, response, next) => {
    response.status(err.statusCode || 500).json({
        error: err.message
    });
};

module.exports = { errorResponder };