const express=require('express');
const bodyParser=require('body-parser');
const app=express();
require('dotenv').config();
const PORT=process.env.PORT || 3000;
app.use(express.json());
const analyzeRoute=require('./analyzeRoute');
app.use('/myAI', analyzeRoute);
app.listen(PORT, ()=>{
    console.log(`Server is running at PORT ${PORT}`);
});