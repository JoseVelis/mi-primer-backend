import express from "express";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const port = 4000;
app.use(express.json());

app.listen(port, () => {
    console.log(`Servidor iniciado en el puerto ${port}`)
})

// Endpoint - Rula o Link
app.get("/saludo", (req, res) => {
  res.json({ "saludo": "Hola dibujitos"  
   })
})

// Endpoint para obtener todas las películas
app.get("/peliculas", (req, res) => {
  try {
    const moviesPath = path.join(__dirname, "data", "movies.json");
    const moviesData = fs.readFileSync(moviesPath, "utf8");
    const movies = JSON.parse(moviesData);
    res.json(movies);
  } catch (error) {
    console.error("Error al leer el archivo de películas:", error);
    res.status(500).json({ error: "Error interno del servidor" });
  }
})

// Endpoint para obtener películas con rating mayor a 9
app.get("/peliculas/rating-top", (req, res) => {
  try {
    const moviesPath = path.join(__dirname, "data", "movies.json");
    const moviesData = fs.readFileSync(moviesPath, "utf8");
    const movies = JSON.parse(moviesData);
    
    const topRatedMovies = movies.filter(movie => movie.imdb_rating > 9);
    
    
    res.json(topRatedMovies);
  } catch (error) {
    console.error("Error al leer el archivo de películas:", error);
    res.status(500).json({ error: "Error interno del servidor" });
  }
})

// Endpoint para obtener películas con rating menor a 5
app.get("/peliculas/rating-low", (req, res) => {
  try {
    const moviesPath = path.join(__dirname, "data", "movies.json");
    const moviesData = fs.readFileSync(moviesPath, "utf8");
    const movies = JSON.parse(moviesData);
    
    const lowRatedMovies = movies.filter(movie => movie.imdb_rating < 5);
    
    res.json(lowRatedMovies);
  } catch (error) {
    console.error("Error al leer el archivo de películas:", error);
    res.status(500).json({ error: "Error interno del servidor" });
  }
})
app.get("/peliculas/:id", (req, res) => {
  try {
  const id = req.params.id
  const data = fs.readFileSync(path.join(__dirname, "data", "movies.json"), "utf8")
  const movies = JSON.parse(data)
  const movie = movies.find(peli => peli.id === id)
  res.json(movie)
  } catch (error) {
    console.error("Error al leer el archivo de películas:", error);
    res.status(500).json({ error: "Error interno del servidor" });
  }
  if (!movie) {
    return res.json({ error: "Película no encontrada" });
  }


})
app.get("/peliculas/year/:year", (req, res) => {
  try {
    const year = req.params.year
    const data = fs.readFileSync(path.join(__dirname, "data", "movies.json"), "utf8")
    const movies = JSON.parse(data)
    const moviesByYear = movies.filter(movie => movie.year === Number(year))
    res.json(moviesByYear)
  } catch (error) {
    console.error("Error al leer el archivo de películas:", error);
    res.status(500).json({ error: "Error interno del servidor" });
  }
})

app.post("/crear-pelicula", (req, res) => {
  try {
    const infoRecibida = req.body;
    const data = fs.readFileSync("./data/movies.json", "utf8")
    const movies = JSON.parse(data); // Parse el JSON a un objeto
    // MODIFICAR EL ARCHIVO DE PELICULAS
    fs.writeFileSync("./data/movies.json", JSON.stringify([]))
    res.json({ mensaje: "Película creada exitosamente" })
  } catch (error) {
    console.error("Error al crear película:", error);
    res.status(500).json({ error: "Error interno del servidor" });
  }
})






 app.put("/actualizar-pelicula/:id", (req, res) => {

  try {
    const id = req.params.id
    const dataRecibida = req.body;
    const data = fs.readFileSync("./data/movies.json", "utf8")
    const movies = JSON.parse(data); 
    const peliculaEncontrada = movies.find((peli) => peli.id == id)
    
    if (!peliculaEncontrada) {
      return res.status(404).json({ error: "Película no encontrada" });
    }
    
    // Actualizar la película encontrada
    Object.assign(peliculaEncontrada, dataRecibida);
    
    // Guardar en el archivo
    fs.writeFileSync("./data/movies.json", JSON.stringify(movies, null, 2));
    
    res.json({ mensaje: "Película actualizada exitosamente", pelicula: peliculaEncontrada });
  } catch (error) {
    console.error("Error al actualizar película:", error);
    res.status(500).json({ error: "Error interno del servidor" });
  }
})

// Endpoint para eliminar una película por ID
app.delete("/peliculas/:id", (req, res) => {
  try {
    const id = req.params.id;
    const data = fs.readFileSync("./data/movies.json", "utf8");
    const movies = JSON.parse(data);
    
    // Buscar la película por ID
    const peliculaEncontrada = movies.find((peli) => peli.id == id);
    
    if (!peliculaEncontrada) {
      return res.status(404).json({ error: "Película no encontrada" });
    }
    
    // Filtrar la película a eliminar
    const peliculasFiltradas = movies.filter((peli) => peli.id != id);
    
    // Guardar el array actualizado en el archivo
    fs.writeFileSync("./data/movies.json", JSON.stringify(peliculasFiltradas, null, 2));
    
    res.json({ 
      mensaje: "Película eliminada exitosamente", 
      peliculaEliminada: peliculaEncontrada 
    });
    
  } catch (error) {
    console.error("Error al eliminar película:", error);
    res.status(500).json({ error: "Error interno del servidor" });
  }
})
  




// Endpoint para buscar película por título
app.get("/peliculas/buscar/:titulo", (req, res) => {
  try {
    const titulo = req.params.titulo;
    const moviesPath = path.join(__dirname, "data", "movies.json");
    const moviesData = fs.readFileSync(moviesPath, "utf8");
    const movies = JSON.parse(moviesData);
    
    const movieFound = movies.find(movie => 
      movie.title.toLowerCase().includes(titulo.toLowerCase())
    );

    if (!movieFound) {
      return res.status(404).json({ error: "Película no encontrada" });
    }

    res.json({
      titulo: movieFound.title,
      año: movieFound.year,
      género: movieFound.genre,
      director: movieFound.director,
      sinopsis: movieFound.plot
    });

  } catch (error) {
    console.error("Error al buscar película:", error);
    res.status(500).json({ error: "Error interno del servidor" });
  }
});

/* POST
cuando creamos un endpoint de tipo POST, se espera que el cliente nos envie informacion
el cliente nos envia la informacion en el body con formato JSON */
