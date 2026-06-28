/home/anludev/Descargas/nodeServerconst express = require('express');
const app = express();
const PORT = 3000;

// Middleware para procesar JSON
app.use(express.json());

// Tu endpoint configurado
app.get('/api/mensaje', (req, res) => {
  res.json({
    "id": 1,
    "titulo": "Conexión Exitosa",
    "detalle": "¡JESUCRISTO ES VIDA ETERNA!"
  });
});

// Escuchando en el puerto 3000
app.listen(PORT, '0.0.0.0', () => {
  console.log(`🚀 Servidor listo! Pruébalo en: http://192.168.1.39:${PORT}/api/mensaje`);
});
