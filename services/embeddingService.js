const {GoogleGenerativeAI} = require('@google/generative-ai');

//initialise new gemini client.
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

async function getEmbedding(text) {

  //initialize embedding model.
  const embeddingModel = genAI.getGenerativeModel( {model: "embedding-001"} );

  //embedding user prompt.
  const res = await embeddingModel.embedContent({
    content:{
    parts:[
     {text: text}
    ]}
  });

  //return the embedding vector.
  return res.embedding.values;
}

module.exports = {getEmbedding};