const mongoose = require('mongoose');

const SongSchema = new mongoose.Schema({
    title: {
        type: String,
        required: [true, 'Song title is required']
    },
    lyrics: {
        type: String,
    },
    artistId: {
        type: [mongoose.Schema.Types.ObjectId],
        ref: 'Artist',
        required: [true, 'Artist ID is required']
    },
}, {
    timestamps: true
});

const Song =  mongoose.model('Song', SongSchema);

module.exports = Song;