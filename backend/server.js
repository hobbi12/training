const express=require('express');
const mongoose=require('mongoose');
mongoose.connect('mongodb://localhost:27017/games')
.then(console.log("Connected Successfuly"))
.catch((error)=>console.log(error))
const app=express();
const cors = require('cors'); // Require CORS
app.use(cors());
app.use(express.json());
const port=5000;
app.get('/allProducts',(req,res)=>{
    res.json('hiiiiii')
});
const routes=require('./routes/routes')
app.use('/',routes)

app.listen(port,()=>{
    console.log(`server is running at ${port}`)
})