var express = require('express');
var bodyParser = require('body-parser');
var cors = require('cors');
var http = require('http');
require('dotenv').config();
require('./Configurations/db');


var productRoute = require('./Routes/productRoute');
var cartRoute = require('./Routes/cartRoute');
var authRoute = require('./Routes/authRoute');
var orderRoute = require('./Routes/orderRoute');
var chatRoute = require('./Routes/chatRoute');

var app = express();
app.use(bodyParser.urlencoded({ extended: true }));
app.use(cors());
app.use(bodyParser.json())


const server = http.createServer(app);

const initializeWebSocket = require('./Configurations/webSocket');
initializeWebSocket(server);

app.use('/api/auth', authRoute);
app.use('/api/product', productRoute);
app.use('/api/cart', cartRoute);
app.use('/api/order', orderRoute);
app.use('/api/chat', chatRoute);

const PORT = process.env.PORT;

server.listen(PORT, () => {
    console.log(`Server is running on port : ${PORT}`);
})