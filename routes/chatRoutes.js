const express = require('express');
const router = express.Router();

const embeddingService = require('../services/embeddingService');
const retrieverService = require('../services/retrieverService');
const geminiService = require('../services/geminiService');

router.post('/', async(req, res) =>{
    try{
        const {message} = req.body;

        
        console.log("Received message:", message);

        //get embedding
        const embedding = await embeddingService.getEmbedding(message);

        //retrieve relevant data from Pinecone.
        const data = await retrieverService.retrieveChunks(embedding);
        console.log("embedding successfully",embedding);
        //generate final answer with Gemini
        const answer = await geminiService.generateWithGemini(message, data);
        console.log("generate with gemini");
        res.status(200).json({reply: answer});
    } catch(error) {
        console.error(error);
        res.status(500).json({error: 'Something Went Wrong'});
    }
});

module.exports = router;


