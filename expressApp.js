import express from "express";

const app = express();
const PORT = 3000;

app.use(express.json());

const movies = [
  {
    id: 1,
    title: "Space Voyager",
    language: "English",
    genre: "Sci-Fi",
    ticketPrice: 250,
    seatsAvailable: 40,
  },
  {
    id: 2,
    title: "Dil Ka Safar",
    language: "Hindi",
    genre: "Romance",
    ticketPrice: 200,
    seatsAvailable: 0,
  },
  {
    id: 3,
    title: "Laugh Riot",
    language: "Hindi",
    genre: "Comedy",
    ticketPrice: 180,
    seatsAvailable: 25,
  },
];

// Q1. HTML responses
app.get("/", (req, res) => {
  res.status(200).send(`
    <!DOCTYPE html>
    <html lang="en">
      <head>
        <meta charset="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <title>Starlight Cinema - Welcome</title>
        <style>
          body { font-family: Arial, sans-serif; background: #0f172a; color: #f8fafc; margin: 0; padding: 48px 24px; }
          .card { max-width: 680px; margin: 0 auto; background: #1e293b; border-radius: 12px; padding: 32px; box-shadow: 0 12px 30px rgba(0,0,0,0.35); }
          h1 { margin-top: 0; color: #38bdf8; }
          p { line-height: 1.6; color: #cbd5e1; }
          ul { line-height: 1.9; }
          code { background: #0f172a; color: #fde047; padding: 2px 6px; border-radius: 4px; }
          a { color: #38bdf8; }
        </style>
      </head>
      <body>
        <div class="card">
          <h1>Welcome to Starlight Cinema</h1>
          <p>Your neighborhood destination for blockbuster movies, comfortable seating, and easy ticket booking management.</p>
          <h3>Available API Endpoints</h3>
          <ul>
            <li><code>GET /movies</code> &ndash; View all movies</li>
            <li><code>GET /movies/available</code> &ndash; View movies with available seats</li>
            <li><code>GET /movies/:id</code> &ndash; View a specific movie by ID</li>
            <li><code>POST /movies</code> &ndash; Add a new movie</li>
            <li><code>PUT /movies/:id</code> &ndash; Update movie details</li>
            <li><code>DELETE /movies/:id</code> &ndash; Delete a movie</li>
          </ul>
          <p>Need help or show timings? Visit <a href="/contact">/contact</a>.</p>
        </div>
      </body>
    </html>
  `);
});

app.get("/contact", (req, res) => {
  res.status(200).send(`
    <!DOCTYPE html>
    <html lang="en">
      <head>
        <meta charset="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <title>Starlight Cinema - Contact</title>
        <style>
          body { font-family: Arial, sans-serif; background: #0f172a; color: #f8fafc; margin: 0; padding: 48px 24px; }
          .card { max-width: 680px; margin: 0 auto; background: #1e293b; border-radius: 12px; padding: 32px; box-shadow: 0 12px 30px rgba(0,0,0,0.35); }
          h1 { margin-top: 0; color: #38bdf8; }
          h2 { color: #e2e8f0; margin-bottom: 8px; }
          p, li { line-height: 1.7; color: #cbd5e1; }
          a { color: #38bdf8; }
        </style>
      </head>
      <body>
        <div class="card">
          <h1>Contact Starlight Cinema</h1>
          <h2>Cinema Name</h2>
          <p>Starlight Cinema Hall</p>
          <h2>Address</h2>
          <p>24 MG Road, Central Plaza, Ghaziabad, Uttar Pradesh 201001</p>
          <h2>Show Timings</h2>
          <ul>
            <li>Morning Show: 10:00 AM &ndash; 12:30 PM</li>
            <li>Matinee Show: 1:15 PM &ndash; 3:45 PM</li>
            <li>Evening Show: 4:30 PM &ndash; 7:00 PM</li>
            <li>Night Show: 8:00 PM &ndash; 10:30 PM</li>
          </ul>
          <p>Email: support@starlightcinema.example | Phone: +91 98765 43210</p>
          <p><a href="/">&larr; Back to Home</a></p>
        </div>
      </body>
    </html>
  `);
});

// Q2. JSON responses
app.get("/movies", (req, res) => {
  res.status(200).json(movies);
});

// Must be defined before /movies/:id so "available" is not treated as an :id parameter
app.get("/movies/available", (req, res) => {
  const availableMovies = movies.filter((movie) => movie.seatsAvailable > 0);
  res.status(200).json(availableMovies);
});

app.get("/movies/:id", (req, res) => {
  const movieId = Number(req.params.id);
  const movie = movies.find((item) => item.id === movieId);

  if (!movie) {
    return res.status(404).json({ message: `Movie with id ${req.params.id} not found` });
  }

  return res.status(200).json(movie);
});

// Q3. Add, update and delete movies
app.post("/movies", (req, res) => {
  const { id, title, language, genre, ticketPrice, seatsAvailable } = req.body ?? {};

  const isMissingField =
    id === undefined ||
    id === null ||
    !title ||
    typeof title !== "string" ||
    title.trim() === "" ||
    !language ||
    typeof language !== "string" ||
    language.trim() === "" ||
    !genre ||
    typeof genre !== "string" ||
    genre.trim() === "" ||
    ticketPrice === undefined ||
    ticketPrice === null ||
    seatsAvailable === undefined ||
    seatsAvailable === null;

  if (isMissingField) {
    return res.status(400).json({
      message: "All fields (id, title, language, genre, ticketPrice, seatsAvailable) are required",
    });
  }

  if (typeof id !== "number" || !Number.isFinite(id)) {
    return res.status(400).json({ message: "id must be a valid number" });
  }

  if (typeof ticketPrice !== "number" || !Number.isFinite(ticketPrice) || ticketPrice <= 0) {
    return res.status(400).json({ message: "ticketPrice must be a positive number" });
  }

  if (typeof seatsAvailable !== "number" || !Number.isFinite(seatsAvailable) || seatsAvailable < 0) {
    return res.status(400).json({ message: "seatsAvailable must be a non-negative number" });
  }

  const existingMovie = movies.find((item) => item.id === id);
  if (existingMovie) {
    return res.status(409).json({ message: `Movie with id ${id} already exists` });
  }

  const newMovie = {
    id,
    title: title.trim(),
    language: language.trim(),
    genre: genre.trim(),
    ticketPrice,
    seatsAvailable,
  };

  movies.push(newMovie);

  return res.status(201).json({
    message: "Movie added successfully",
    movie: newMovie,
  });
});

app.put("/movies/:id", (req, res) => {
  const movieId = Number(req.params.id);
  const movieIndex = movies.findIndex((item) => item.id === movieId);

  if (movieIndex === -1) {
    return res.status(404).json({ message: `Movie with id ${req.params.id} not found` });
  }

  const { title, language, genre, ticketPrice, seatsAvailable } = req.body ?? {};
  const existingMovie = movies[movieIndex];

  if (title !== undefined && (typeof title !== "string" || title.trim() === "")) {
    return res.status(400).json({ message: "title must be a non-empty string" });
  }

  if (language !== undefined && (typeof language !== "string" || language.trim() === "")) {
    return res.status(400).json({ message: "language must be a non-empty string" });
  }

  if (genre !== undefined && (typeof genre !== "string" || genre.trim() === "")) {
    return res.status(400).json({ message: "genre must be a non-empty string" });
  }

  if (
    ticketPrice !== undefined &&
    (typeof ticketPrice !== "number" || !Number.isFinite(ticketPrice) || ticketPrice <= 0)
  ) {
    return res.status(400).json({ message: "ticketPrice must be a positive number" });
  }

  if (
    seatsAvailable !== undefined &&
    (typeof seatsAvailable !== "number" || !Number.isFinite(seatsAvailable) || seatsAvailable < 0)
  ) {
    return res.status(400).json({ message: "seatsAvailable must be a non-negative number" });
  }

  const updatedMovie = {
    id: existingMovie.id, // id must never change
    title: title !== undefined ? title.trim() : existingMovie.title,
    language: language !== undefined ? language.trim() : existingMovie.language,
    genre: genre !== undefined ? genre.trim() : existingMovie.genre,
    ticketPrice: ticketPrice !== undefined ? ticketPrice : existingMovie.ticketPrice,
    seatsAvailable: seatsAvailable !== undefined ? seatsAvailable : existingMovie.seatsAvailable,
  };

  movies[movieIndex] = updatedMovie;

  return res.status(200).json({
    message: "Movie updated successfully",
    movie: updatedMovie,
  });
});

app.delete("/movies/:id", (req, res) => {
  const movieId = Number(req.params.id);
  const movieIndex = movies.findIndex((item) => item.id === movieId);

  if (movieIndex === -1) {
    return res.status(404).json({ message: `Movie with id ${req.params.id} not found` });
  }

  const [deletedMovie] = movies.splice(movieIndex, 1);

  return res.status(200).json({
    message: "Movie deleted successfully",
    movie: deletedMovie,
  });
});

// Q4. Error handling
app.use((req, res) => {
  res.status(404).json({ message: `Route not found: ${req.method} ${req.originalUrl}` });
});

app.use((err, req, res, next) => {
  if (err instanceof SyntaxError && err.status === 400 && "body" in err) {
    return res.status(400).json({ message: "Invalid JSON in request body" });
  }

  console.error(err);
  return res.status(500).json({ message: "Internal server error" });
});

app.listen(PORT, () => {
  console.log(`Express Server running at http://localhost:${PORT}`);
});
