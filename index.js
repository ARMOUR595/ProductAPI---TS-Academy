const express = require('express');// node module system
const app= express();// server

app.use(express.json());// middleware to parse JSON request bodies

let products = [];

app.get('/',(req,res)=>{
    res.send('Welcome to the Product API');
});
//inserting products
app.post('/products', (req, res) => {
    const { name, price, size } = req.body;
    if (!name || !price || !size) {
        return res.status(400).send('All fields are required');
    }
    // Assigning an ID based on the current timestamp or array length
    const product = { id: Date.now(), name, price, size }; 
    products.push(product);

    res.status(201).json({ message: 'Product created', product });
});

app.get('/all_products', (req,res) => {
    res.json(products);
});

app.put('/products/:id', (req, res) => {
    const { id } = req.params;
    const { name, price, size } = req.body;

    // Find the product by ID
    const productIndex = products.findIndex(p => p.id == id);

    if (productIndex === -1) {
        return res.status(404).send('Product not found');
    }

    // Update the product fields
    products[productIndex] = { ...products[productIndex], name, price, size };

    res.send(`Product with ID ${id} has been updated.`);
});
app.delete('/products/:id', (req, res) => {
    const { id } = req.params;
    const initialLength = products.length;

    // Filter out the product with the matching ID
    products = products.filter(p => p.id != id);

    if (products.length === initialLength) {
        return res.status(404).send('Product not found');
    }

    res.send(`Product with ID ${id} deleted.`);
});
app.patch('/products/:id', (req, res) => {
    const { id } = req.params;
    
    // Find the product in the array
    const product = products.find(p => p.id == id);

    if (!product) {
        return res.status(404).send('Product not found');
    }

    // Merge the existing product data with the new data from req.body
    // This only updates the fields provided in the request
    if (req.body.name) product.name = req.body.name;
    if (req.body.price) product.price = req.body.price;
    if (req.body.size) product.size = req.body.size;

    res.json({
        message: `Product ${id} updated partially`,
        updatedProduct: product
    });
});
app.listen(3000,()=>{
    console.log('Server is running on port 3000');
});