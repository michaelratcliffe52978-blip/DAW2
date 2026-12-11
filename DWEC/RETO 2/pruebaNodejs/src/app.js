const express = require('express');
const alumnosRutas = require('./rutas/alumnoRutas');

const app = express();

app.use(express.json());
app.use(express.static('public'));
app.use('/alumnos', alumnosRutas);

module.exports = app;