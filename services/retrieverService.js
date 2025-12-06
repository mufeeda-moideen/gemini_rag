const {Pinecone} = require('@pinecone-database/pinecone');

//create pinecone new client for store the vector array.
const pc = new Pinecone({
  apiKey: process.env.PINECONE_API_KEY, 
});

const index = pc.index(process.env.PINECONE_INDEX);

//retrieve similar 3 chunks and return its metadata text.
async function retrieveChunks(embedding) {
  const queryRequest = {
    vector: embedding,
    topK: 3,
    includeMetadata: true,
  };

  const res = await index.query(queryRequest);
  const texts = res.matches.map(match => match.metadata.text); //vectorarray(matches) -> textarray(metadata)

  return texts.join('\n'); //join each text.
}

module.exports = { retrieveChunks };