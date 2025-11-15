import axios from "axios";


const movieBaseUrl = "https://api.themoviedb.org/3"
const api_key = "6509bfc24772a9decd6de48b803da214"


const movieByGenreBaseURL="https://api.themoviedb.org/3/discover/movie?api_key=6509bfc24772a9decd6de48b803da214"


//https://api.themoviedb.org/3/trending/all/day?api_key=6509bfc24772a9decd6de48b803da214

const getTrendingVideos = axios.get(
    movieBaseUrl + "/trending/all/day?api_key=" + api_key
);
const getMovieByGenreId=(id)=>axios.get(movieByGenreBaseURL+"&with_genres="+id)

export default {
    getTrendingVideos,
    getMovieByGenreId
}