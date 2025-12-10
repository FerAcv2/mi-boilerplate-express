// --> START
const express = require('express');
const app = express();

// Requerimos helmet (versión 3.21.3)
const helmet = require('helmet');

// Activamos helmet
app.use(helmet());

// Ruta de prueba
app.get('/', (req, res) => {
  res.send('Servidor funcionando y Helmet activado!');
});

module.exports = app;
// --> END

// Levantar el servidor 
if (require.main === module) {
  const PORT = process.env.PORT || 3000;
  app.listen(PORT, () => {
    console.log('Servidor corriendo en puerto ' + PORT);
  });
}































 module.exports = app;
