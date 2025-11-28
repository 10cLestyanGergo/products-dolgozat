import * as db from './data/db.js'
import express from 'express'

const PORT = 3311;
const app = express();
app.use(express.json())
app.get('/products',(req,res)=>{
    const products = db.getProducts()
    res.status(200).json(products);
})
app.get('/products/:id', (req,res) =>{
    const product = db.getProductById(req.params.id)
    res.status(200).json(product)
})
app.post('/products', (req,res) => {
    const {name, price, amount} = req.body;
    if(!name || !price || !amount){
        res.status(400).json("Missing data")
    }
    const saved = db.saveProduct(name,price,amount)
    const product = db.getProductById(saved.lastInsertRowid)
    res.status(201).json(product)
}) 
app.put('/products/:id',(req,res)=>{
    const id = req.params.id;
    const exists = db.getProductById(id)
    const {name, price, amount} = req.body;
    if(!exists){
        res.status(404).json("Product does not exist")
    }
    if(!name || !price || !amount){
        res.status(400).json("Missing data")
    }
    const updated = db.updateProduct(id,name, price, amount)
    res.status(201).json(updated)
})
app.listen(PORT, ()=>{
    console.log("Server runs on port" + PORT)
})


