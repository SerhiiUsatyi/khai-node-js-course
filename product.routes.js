const express = require('express');
const products = require('./products');
const { blockSpecialBrand } = require('./middleware');

const router = express.Router();

// handle get request for path /products
router.get('/products', (request, response) => {
    return response.json(products);
});

// handle get request for path /products/:brand
router.get('/products/:brand', blockSpecialBrand, (request, response) => {
    const { brand } = request.params;

    const filteredProducts = products.filter(product => product.brand === brand);

    response.json(filteredProducts);
});

// Get product by ID
router.get('/products/id/:id', (request, response) => {
    const id = Number(request.params.id);
    const product = products.find(product => product.id === id);

    if (!product) {
        const err = new Error('Product not found');
        err.statusCode = 404;
        throw err;
    }

    response.json(product);
});

// Error handling test
router.get('/productswitherror', (request, response) => {
    let err = new Error("processing error ");
    err.statusCode = 400;
    throw err;
});

module.exports = router;