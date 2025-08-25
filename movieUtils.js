import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

/**
 * Busca una película por título en el archivo movies.json
 * @param {string} movieTitle - El título de la película a buscar
 * @returns {Object|null} - La película encontrada o null si no se encuentra
 */
export const getMovieByTitle = (movieTitle) => {
    try {
        // Read and parse the movies.json file
        const moviesPath = path.join(__dirname, 'data', 'movies.json');
        const moviesData = fs.readFileSync(moviesPath, 'utf8');
        const movies = JSON.parse(moviesData);

        // Search for the movie (case insensitive)
        return movies.find(m => 
            m.title.toLowerCase() === movieTitle.toLowerCase() ||
            m.title.toLowerCase().includes(movieTitle.toLowerCase())
        ) || null;

    } catch (error) {
        throw new Error(`Error al buscar la película: ${error.message}`);
    }
};