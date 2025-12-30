const express = require('express');
const mysql = require('mysql2');
const app = express();
const port = 3000;

app.use(express.static('public'));
app.use(express.json()); 


const db = mysql.createPool({
    host: process.env.DB_HOST || 'localhost',
    user: process.env.DB_USER || 'user',
    password: process.env.DB_PASSWORD || 'password',
    database: process.env.DB_NAME || 'cinnamon_db',
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0
});


app.get('/api/products', (req, res) => {
    db.query('SELECT * FROM products', (err, results) => {
        if (err) {
            console.error("Database Error:", err);
            return res.status(500).json({ error: "Database error" });
        }
        res.json(results);
    });
});


app.post('/api/checkout', (req, res) => {
    const { total, cartItems } = req.body;
    

    const sql = 'INSERT INTO orders (total_amount, order_details) VALUES (?, ?)';
    db.query(sql, [total, JSON.stringify(cartItems)], (err, result) => {
        if (err) {
            console.error("Insert Error:", err);
            return res.status(500).json({ error: err.message });
        }
        res.json({ message: 'Order Placed Successfully!', orderId: result.insertId });
    });
});


app.post('/api/contact', (req, res) => {
    const { name, email, message } = req.body;
    const sql = 'INSERT INTO messages (name, email, message) VALUES (?, ?, ?)';
    db.query(sql, [name, email, message], (err, result) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json({ message: 'Message Saved to Database' });
    });
});

app.listen(port, () => {
    console.log(`Server running at http://localhost:${port}`);
});