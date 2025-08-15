const {GoogleGenerativeAI}=require('@google/generative-ai');
const genAi=new GoogleGenerativeAI(process.env.API_KEY);
const model= genAi.getGenerativeModel({model: "gemini-1.5-flash"});
const generate= async (text)=>{
    try{
        const prompt=`Analayze the docs and return the json with summary keyword and sentiment: ${text}`;
        const result=await model.generateContent(prompt);
        return result.response.text();
    }
    catch(err){
        console.log(err);
    }
}
module.exports=generate;