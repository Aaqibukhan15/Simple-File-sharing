const express = require('express')
const app = express()
const cors = require('cors');
const bodyParser = require('body-parser');
const authRoutes = require('./Routes/AuthRouter.js');
const productRouter=require('./Routes/ProductRouter.js');
const contactRouter = require('./Routes/ContactRouter');
const fileshareRouter = require('./Routes/FileSharing');

require('dotenv').config();
require('./Models/db');

const port = process.env.PORT || 3000;


app.get('/ping', (req, res) => {
    res.send('Pong')
})

app.use(bodyParser.json());
app.use(cors());
app.use('/auth', authRoutes);
app.use('/products', productRouter);
app.use('/contact', contactRouter);
app.use('/',  fileshareRouter);
app.listen(port, () => {
    console.log(`server is running on port number  ${port} `)
})