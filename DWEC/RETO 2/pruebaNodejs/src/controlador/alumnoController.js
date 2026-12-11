const Alumno = require('../modelo/alumno');

async function listar(req, res) {
  res.json(await Alumno.obtenerTodos());
}

async function obtenerUno(req, res) {
  const alumno = await Alumno.obtenerUno(req.params.id);
  if (!alumno) return res.status(404).json({ error: 'Alumno no encontrado' });
  res.json(alumno);
}

async function crear(req, res) {
  const { nombre, dni, direccion } = req.body;
  if (!nombre || !dni || !direccion) {
    return res.status(400).json({ error: 'Faltan datos' });
  }
  try {
    const id = await Alumno.crear(nombre, dni, direccion);
    res.status(201).json({ id, nombre, dni, direccion });
  } catch (err) {
    if (err.code === 'ER_DUP_ENTRY') return res.status(400).json({ error: 'Ya existe un alumno con ese DNI' });
    res.status(500).json({ error: 'Error del servidor' });
  }
}

async function modificar(req, res) {
  const { nombre, dni, direccion } = req.body;
  if (!nombre || !dni || !direccion) {
    return res.status(400).json({ error: 'Faltan datos' });
  }
  try {
    const filas = await Alumno.modificar(req.params.id, nombre, dni, direccion);
    if (filas === 0) return res.status(404).json({ error: 'Alumno no encontrado' });
    res.json({ id: Number(req.params.id), nombre, dni, direccion });
  } catch (err) {
    if (err.code === 'ER_DUP_ENTRY') return res.status(400).json({ error: 'Ya existe un alumno con ese DNI' });
    res.status(500).json({ error: 'Error del servidor' });
  }
}

async function borrar(req, res) {
  const filas = await Alumno.borrar(req.params.id);
  if (filas === 0) return res.status(404).json({ error: 'Alumno no encontrado' });
  res.json({ mensaje: 'Alumno eliminado' });
}

module.exports = { listar, obtenerUno, crear, modificar, borrar };