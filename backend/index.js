import express from 'express'

const app = express()

const port = process.env.PORT || 3000

app.get('/api/products', (req, res) => {
    const products = [
    {
        id: 1,
        title: "Wireless Bluetooth Headphones",
        description: "Premium over-ear wireless headphones with active noise cancellation and 30-hour battery life.",
        price: 199.99,
        category: "Electronics",
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&h=500&fit=crop"
    },
    {
        id: 2,
        title: "Organic Cotton T-Shirt",
        description: "Soft, breathable organic cotton t-shirt available in multiple colors. Perfect for everyday wear.",
        price: 24.99,
        category: "Clothing",
        image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500&h=500&fit=crop"
    },
    {
        id: 3,
        title: "Smart Fitness Watch",
        description: "Advanced fitness tracker with heart rate monitoring, GPS, and 7-day battery life.",
        price: 299.99,
        category: "Electronics",
        image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500&h=500&fit=crop"
    },
    {
        id: 4,
        title: "Ceramic Coffee Mug Set",
        description: "Set of 4 handcrafted ceramic mugs with unique glazed finish. Microwave and dishwasher safe.",
        price: 39.99,
        category: "Home & Kitchen",
        image: "https://images.unsplash.com/photo-1514228742587-6b1558fcf93a?w=500&h=500&fit=crop"
    },
    {
        id: 5,
        title: "Leather Laptop Backpack",
        description: "Premium leather backpack with padded laptop compartment, multiple pockets, and water-resistant coating.",
        price: 149.99,
        category: "Accessories",
        image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500&h=500&fit=crop"
    },
    {
        id: 6,
        title: "Stainless Steel Water Bottle",
        description: "Insulated stainless steel water bottle keeps drinks cold for 24 hours or hot for 12 hours.",
        price: 34.99,
        category: "Sports & Outdoors",
        image: "https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=500&h=500&fit=crop"
    },
    {
        id: 7,
        title: "Wireless Phone Charger",
        description: "Fast wireless charging pad compatible with all Qi-enabled devices. Includes LED charging indicator.",
        price: 49.99,
        category: "Electronics",
        image: "https://images.unsplash.com/photo-1609592424988-bb7b6189623a?w=500&h=500&fit=crop"
    }
]

if(req.query.search){
    const filterProduct = products.filter(product => product.title.includes(req.query.search))
    res.json(filterProduct);
    return;
}

setTimeout(() => {
    res.send(products)
},3000)

})
app.listen(port, ()=> {
    console.log(`server is running as => http://localhost:3000/api/products `
    )
})