const peliculaService = require("../services/PeliculaService");
const AppError = require("../utils/AppError");

// GET /api/peliculas
const listarPeliculas = async (req, res, next) => {
  try {
    const { genero, buscar } = req.query;
    const peliculas = await peliculaService.obtenerTodas({ genero, buscar });
    res.json(peliculas);
  } catch (err) {
    next(err);
  }
};

// GET /api/peliculas/:id
const obtenerPelicula = async (req, res, next) => {
  try {
    const { id } = req.params;
    const pelicula = await peliculaService.obtenerPorId(id);
    res.json(pelicula);
  } catch (err) {
    next(err);
  }
};

// POST /api/peliculas
const crearPelicula = async (req, res, next) => {
  try {
    const pelicula = await peliculaService.crear(req.body);
    res.status(201).json(pelicula);
  } catch (err) {
    next(err);
  }
};

// PUT /api/peliculas/:id
const actualizarPelicula = async (req, res, next) => {
  try {
    const { id } = req.params;
    const pelicula = await peliculaService.actualizar(id, req.body);
    res.json(pelicula);
  } catch (err) {
    next(err);
  }
};

// DELETE /api/peliculas/:id
const eliminarPelicula = async (req, res, next) => {
  try {
    const { id } = req.params;
    const pelicula = await peliculaService.eliminar(id);
    res.json({ mensaje: "Película eliminada", pelicula });
  } catch (err) {
    next(err);
  }
};

// GET /api/peliculas/:id/resenas
const listarResenas = async (req, res, next) => {
  try {
    const { id } = req.params;
    const resenas = await peliculaService.obtenerResenas(id);
    res.json(resenas);
  } catch (err) {
    next(err);
  }
};

// POST /api/peliculas/:id/resenas
const crearResena = async (req, res, next) => {
  try {
    const { id } = req.params;
    const resena = await peliculaService.crearResena(id, req.body);
    res.status(201).json(resena);
  } catch (err) {
    next(err);
  }
};

module.exports = {
  listarPeliculas,
  obtenerPelicula,
  crearPelicula,
  actualizarPelicula,
  eliminarPelicula,
  listarResenas,
  crearResena,
};
