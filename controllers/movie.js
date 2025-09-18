const Movie = require('../models/Movie');
const { errorHandler } = require("../middleware/errorHandler");

module.exports.addMovie = (req, res) => {
    let newMovie = new Movie({
        title: req.body.title,
        director: req.body.director,
        year: req.body.year,
        description: req.body.description,
        genre: req.body.genre,
    })
    
    Movie.findOne({ title : req.body.title, director : req.body.director })
    .then(movie => {
        if(movie) {
            return res.status(409).send({ message: "Cannot add duplicate movies" })
        } 
        
        return newMovie.save()
        .then(result => res.status(201).send(result))
        .catch(err => errorHandler(err, req, res))
    })
    .catch(err => errorHandler(err, req, res));
};

module.exports.getAllMovies = (req, res) => {
    Movie.find({})
    .then(movies => {
        if (movies.length) {
            return res.status(200).send({ movies: movies })
        } else {
            return res.status(200).send({ message: 'No movies found.' })
        }
    })
    .catch(err => errorHandler(err, req, res));
};

module.exports.getMovie = (req, res) => {
    Movie.findById(req.params.movieId)
    .then(movie => {
        if(!movie) {
            return res.status(404).send({ error: 'Movie not found' });
        }
        
        return res.status(200).send(movie);
    })
    .catch(err => errorHandler(err, req, res));
};

module.exports.updateMovie = (req, res) => {
    return Movie.findByIdAndUpdate(req.params.movieId, req.body, { new: true })
    .then(updatedMovie => {
        if (updatedMovie) {
            res.status(200).send({
                message: 'Movie updated successfully', 
                updatedMovie: updatedMovie 
            });
        } else {
            res.status(404).send({ message: 'Movie not found' });
        }
    })
    .catch(err => errorHandler(err, req, res));
};

module.exports.deleteMovie = (req, res) => {
    return Movie.deleteOne({ _id: req.params.movieId})
    .then(deletedResult => {
        
        if (deletedResult < 1) {
            
            return res.status(400).send({ error: 'No movie deleted' });
            
        }
        
        return res.status(200).send({ 
            message: 'Movie deleted successfully'
        });
        
    })
    .catch(err => errorHandler(err, req, res));
};

module.exports.addComment = (req, res) => {
    const movieId = req.params.movieId;
    const userId = (req.user && req.user.id) || req.body.userId;
    const { comment } = req.body;
    
    Movie.findById(movieId)
    .then(movie => {
        if (!movie) return res.status(404).send({ message: "Movie not found" });
        movie.comments.push({ userId, comment });
        return movie.save();
    })
    .then(updatedMovie => {
        return res.status(201).send({
            message: "Comment added successfully",
            updatedMovie
        });
    })
    .catch(err => errorHandler(err, req, res));
};

module.exports.getComments = (req, res) => {
    return Movie.findById(req.params.movieId, "comments")
    .then(movie => {
        if (!movie) {
            return res.status(404).send({ message: "Movie not found" });
        }
        if (!movie.comments || movie.comments.length === 0) {
            return res.status(200).send({ message: "No comments yet." });
        }
        return res.status(200).send({ comments: movie.comments });
    })
    .catch(err => errorHandler(err, req, res));
};