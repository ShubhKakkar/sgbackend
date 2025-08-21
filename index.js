const express = require('express');
dotenv =require('dotenv').config();
const PORT= process.env.PORT
const path = require('path');
const cors = require('cors');
const dbConnect = require('./db/connection');
const Artist = require('./models/artist');

const app = express();
app.use(express.static(path.join(__dirname, 'public')));

// To read req body
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(cors());

app.get('/about',(req,res) =>{
    res.sendFile(path.join(__dirname, 'public', 'about.html'));
})

// Artist routes
app.post('/create-artist', async(req, res) => {
    try {
        const newArtist = new Artist(req.body);
        const savedArtist = await newArtist.save();

        res.status(200).json({
            message: 'Artist created successfully',
            artist: savedArtist
        });
    }
    catch (error) {
        console.error('Error creating artist:', error);
    }
})

app.get('/artists', async(req, res) => {
    try {
        const artists = await Artist.find().populate('songId');

        res.status(200).json({
            message: 'Artist created successfully',
            artist: artists
        });
    }
    catch (error) {
        console.error('Error creating artist:', error);
    }
})

app.use((req, res, next) => {
    res.status(404).sendFile(path.join(__dirname, 'public', '404.html'));
})

app.listen(PORT , () => {
    console.log(`Server is running on port ${PORT}`);
})