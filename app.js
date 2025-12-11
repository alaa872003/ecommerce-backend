const dotenv = require('dotenv');
dotenv.config();
const path=require('path');
const express = require('express');
const app = express();
app.use(require('./middlewares/cors.middleware'));

// app.use((req, res, next) => {
//   res.header('Access-Control-Allow-Origin', 'http://localhost:4200');
//   res.header(
//     'Access-Control-Allow-Headers',
//     'Origin, X-Requested-With, Content-Type, Accept, Authorization'
//   );
//   next();
// });

app.use(express.json());
app.use('/uploads',express.static(path.join(__dirname,'uploads')));



const connectDB=require('./config/db.config');
connectDB();



app.use('/product',require('./routes/product.route'));
app.use('/category',require('./routes/category.route'));
app.use('/user',require('./routes/user.route'));
app.use('/subcategory',require('./routes/subcategory.route'));
app.use('/cart',require('./routes/cart.route'));
app.use('/auth',require('./routes/auth.route'));
app.use('/order',require('./routes/order.route'));
app.use('/testimony',require('./routes/testimony.route'));
app.use('/reports',require('./routes/report.route'));



const AppError = require('./utilities/app-error.util');
app.use((req,res,next)=>{
    next(new AppError(`can't find ${req.originalUrl} on this server`,404));
});

const errorMiddleware = require('./middlewares/error-handler.middleware');
app.use(errorMiddleware);

const port = process.env.PORT;
app.listen(port,()=>{
    console.log(`server starts at port ${port}`);
    
})



// server.js
// routes
// listen==>port(import for dotenv) ,cb
// connection for mongodb 