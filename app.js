const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

const catalogo = [
  { id: 1, nombre: 'Producto A', precio: 1500 },
  { id: 2, nombre: 'Producto B', precio: 2800 }
];

app.get('/health', (req, res) => {
  res.json({ status: 'ok', servicio: 'tp5-microservicio-catalogo' });
});

app.get('/catalogo', (req, res) => {
  res.json(catalogo);
});

app.get('/catalogo/:id', (req, res) => {
  const item = catalogo.find((p) => p.id === Number(req.params.id));
  if (!item) {
    return res.status(404).json({ error: 'Elemento no encontrado' });
  }
  res.json(item);
});

app.listen(PORT, () => {
  console.log(`Microservicio de catálogo escuchando en el puerto ${PORT}`);
});
