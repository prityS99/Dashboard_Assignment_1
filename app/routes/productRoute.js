const express=require('express');
const productController = require('../controller/productController');

const router =express.Router()

// CREATE //
router.post('/create/products', productController.createProduct)
//GET//
router.get('/products', productController.getProduct)
//SINGLE EDIT //
router.get('/edit/:id', productController.getEditProduct)
//UPDATE //
router.put('/update/:id', productController.updateProduct)
//DELETE//
router.delete('/delete/:id', productController.deleteProduct)

module.exports=router


