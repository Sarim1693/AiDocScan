const analyzeWithGemini=require('./gemini');
const fs=require('fs');
const pdf=require('pdf-parse');
const express=require('express');
const router=express.Router();
const upload=require('./upload');
router.post('/analyze', upload.single('file'), async(req, res)=>{
    try{
        const filePath=req.file.path;
        let fileText='';
        if(req.file.mimetype==='application/pdf'){
            const pdfBuffer= fs.readFileSync(filePath);
            const data=await pdf(pdfBuffer);
            fileText=data.text;
        }
        else if(req.file.mimetype==='text/plain'){
            fileText=fs.readFileSync(filePath, 'utf8');
        }
        else{
            res.status(400).json({message: 'Please upload PDF or text file only'});
        }
        const analysis=await analyzeWithGemini(fileText);
        return res.json({analysis});
    }
    catch(err){
        console.log('Error ', err);
        res.status(500).json({err: 'Internal Server Error'});
    }
});
module.exports=router;