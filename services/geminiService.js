require('dotenv').config(); 
const axios = require('axios');

const GEMINI_API_KEY = process.env.GEMINI_API_KEY;

//create prompt and retrieve result from gemini.
async function generateWithGemini(query, data) {

  const prompt = `Use the data below to answer the question accurately.
    Data: ${data} Question: ${query} Answer: `;
    const URL = `https://generativelanguage.googleapis.com/v1/models/gemini-1.5-flash:generateContent?key=${GEMINI_API_KEY}`;
//gemini's generateContent endpoint.

  const payload = { //gemini expect this format.
    contents: [{ 
      parts:[
        {text: prompt}
      ] 
    }]
  };

  const res = await axios.post(URL, payload, {
    headers: {
      "Content-Type": "application/json",
    },
  });

  //const res = await axios.post(URL, payload);

  /*candidates[
  {
    content{
      parts[
        text: 'final result'
      ]
    }
  }]*/
  return res.data.candidates[0].content.parts[0].text; 
}

module.exports = { generateWithGemini };