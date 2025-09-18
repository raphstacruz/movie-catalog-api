const mongoose = require("mongoose");

const movieSchema = new mongoose.Schema({
    title: {
        type: String,
        required: [true, "Movie title is required"]
    },
    director: {
        type: String,
        required: [true, "Movie director is required"]
    },
    year: {
        type: Number,
        required: [true, "Year of release is required"]
    },
    description: {
        type: String,
        required: [true, "Year of release is required"]
    },
    genre: {
        type: String,
        required: [true, "Movie genre is required"]
    },
    comments: [
        {
            userId: {
                type: String,
                required: [true, "User ID is required"]
            },
            comment: {
                type: String,
                required: [true, "Comment is required"]
            }
        }
    ]
});

module.exports = mongoose.model("movie", movieSchema);