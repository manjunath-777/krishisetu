const express = require("express")
const router = express.Router()

const Product = require("../models/Product")

// GET ALL PRODUCTS
router.get("/", async (req, res) => {

  try {

    const products = await Product.find()

    res.json(products)

  } catch (error) {

    res.status(500).json({
      message: "Failed to fetch products",
    })

  }

})

// ADD PRODUCT
router.post("/", async (req, res) => {

  try {

    const newProduct = new Product(req.body)

    const savedProduct = await newProduct.save()

    res.status(201).json(savedProduct)

  } catch (error) {

    res.status(500).json({
      message: "Failed to add product",
    })

  }

})

// UPDATE PRODUCT
router.put("/:id", async (req, res) => {

  try {

    const updatedProduct = await Product.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    )

    res.json(updatedProduct)

  } catch (error) {

    res.status(500).json({
      message: "Update failed",
    })

  }

})

// DELETE PRODUCT
router.delete("/:id", async (req, res) => {

  try {

    await Product.findByIdAndDelete(req.params.id)

    res.json({
      message: "Product deleted successfully",
    })

  } catch (error) {

    res.status(500).json({
      message: "Delete failed",
    })

  }

})

module.exports = router