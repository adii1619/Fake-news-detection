const express = require('express');
const axios = require('axios');
const cors = require('cors');

const app = express();
const port = 3001;

app.use(express.json());
app.use(cors());

app.get('/', (req,res)=>{
    res.send('Backend working');
});

app.post('/analyze', async (req, res) => {

    try {

        const response = await axios.post(
            'http://127.0.0.1:5000/predict',
            {
                text: req.body.text
            }
        );

        res.json(response.data);

    } catch(error){

        console.log(error.message);

        res.status(500).json({
            error:"Failed to analyze sentiment"
        });

    }

});

app.post('/fake-news', async (req, res) => {

    try {

        const response = await axios.post(
            'http://127.0.0.1:5000/fake-news',
            {
                text: req.body.text
            }
        );

        res.json(response.data);

    } catch(error){

        console.log(error.message);

        res.status(500).json({
            error:"Failed to detect fake news"
        });

    }

});

app.listen(port, () => {
    console.log(`Server listening on port ${port}`);
});