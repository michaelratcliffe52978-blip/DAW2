const pool = require('../config/db');

async function obtenerTodos() {
  const [filas] = await pool.query('SELECT * FROM alumnos ORDER BY nombre');
  return filas;
}

async function obtenerUno(id) {
  const [filas] = await pool.query('SELECT * FROM alumnos WHERE id = ?', [id]);
  return filas[0];
}

async function crear(nombre, dni, direccion) {
  const [r] = await pool.query(
    'INSERT INTO alumnos (nombre, dni, direccion) VALUES (?, ?, ?)',
    [nombre, dni, direccion]
  );
  return r.insertId;
}

async function modificar(id, nombre, dni, direccion) {
  const [r] = await pool.query(
    'UPDATE alumnos SET nombre = ?, dni = ?, direccion = ? WHERE id = ?',
    [nombre, dni, direccion, id]
  );
  return r.affectedRows;
}

async function borrar(id) {
  const [r] = await pool.query('DELETE FROM alumnos WHERE id = ?', [id]);
  return r.affectedRows;
}

module.exports = { obtenerTodos, obtenerUno, crear, modificar, borrar };