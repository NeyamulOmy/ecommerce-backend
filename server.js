require("dotenv").config();
const express = require("express");
const connectDB = require("./config/db");
const cors = require("cors");

connectDB();

const app = express();
app.use(cors({
    origin: "*",
    credentials: true,
}));
app.use(express.json());

app.use('/api/auth', require('./routes/auth'));
app.use('/api/products', require('./routes/products'));

const PORT = process.env.PORT||5000;
app.listen(PORT, ()=>console.log(`server running on port ${PORT}`));