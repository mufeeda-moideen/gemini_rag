// uploadKnowledgeBase.js
require('dotenv').config();
const fs = require('fs');
const { Pinecone } = require('@pinecone-database/pinecone');
const { getEmbedding } = require('./services/embeddingService'); // Correct import

// Initialize Pinecone
const pc = new Pinecone({ apiKey: process.env.PINECONE_API_KEY });
const index = pc.index(process.env.PINECONE_INDEX);

async function uploadKnowledgeBase() {
  const filePath = './data/waste-disposal.txt'; // Make sure this path is correct
  const content = fs.readFileSync(filePath, 'utf-8');

  const rawChunks = content.split('\n\n'); // Split by paragraph
  const upsertArray = [];

  for (let i = 0; i < rawChunks.length; i++) {
    const text = rawChunks[i].trim();
    if (!text) continue;

    const embedding = await getEmbedding(text); // ✅ Fix applied

    upsertArray.push({
      id: `chunk-${i}`,
      values: embedding,
      metadata: { text },
    });
  }

  await index.upsert(upsertArray); // Wrap in { vectors: [] }
  console.log('✅ Knowledge base uploaded to Pinecone.');
}

uploadKnowledgeBase().catch(console.error);
