import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { getMovieByTitle } from './movieUtils.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Get movie title from command line arguments
const movieTitle = process.argv[2];

if (!movieTitle) {
    console.error('Por favor, ingresa el nombre de una película.');
    process.exit(1);
}

try {
    const movie = getMovieByTitle(movieTitle);

    if (movie) {
        // Display movie details
        console.log('\nFicha Técnica de la Película:');
        console.log('=========================');
        console.log(`Título: ${movie.title}`);
        console.log(`Año: ${movie.year}`);
        console.log(`Género: ${movie.genre}`);
        console.log(`Director: ${movie.director}`);
        console.log(`Sinopsis: ${movie.plot}\n`);
    } else {
        console.log('\nPelícula no encontrada. Por favor, verifica el título.');
    }
} catch (error) {
    console.error('Error al leer el archivo de películas:', error.message);
    process.exit(1);
}