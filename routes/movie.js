const express = require('express');
const movieController = require('../controllers/movie');
const { verify, verifyAdmin } = require("../middleware/auth");

const router = express.Router();

router.post('/addMovie', verify, verifyAdmin, movieController.addMovie);
router.get('/getMovies', verify, movieController.getAllMovies);
router.get('/getMovie/:movieId', verify, movieController.getMovie);
router.patch('/updateMovie/:movieId', verify, verifyAdmin, verifyAdmin, movieController.updateMovie);
router.delete('/deleteMovie/:movieId', verify, verifyAdmin, movieController.deleteMovie);
router.post('/addMovieComment/:movieId', verify, movieController.addComment);
router.get('/getMovieComments/:movieId', verify, movieController.getComments);
module.exports = router;