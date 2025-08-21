const mongoose = require('mongoose');

const ArtistSchema = new mongoose.Schema({
    name: {
        type: String,
        required: [true, 'Artist name is required']
    },
    songId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Song',
    },
    photoUrl: String
},
{
    timestamps: true
});

const Artist =  mongoose.model('Artist', ArtistSchema);

module.exports = Artist;