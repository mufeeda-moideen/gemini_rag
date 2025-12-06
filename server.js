require('dotenv').config();
const express = require('express');
const chatRoutes = require('./routes/chatRoutes');

const app = express();
app.use(express.json());
app.use('/chat', chatRoutes);

const PORT = process.env.PORT;
app.listen(PORT, () => {
    console.log(`Gemini RAG Chatbot running at http://localhost: ${PORT}`);
});
