const express = require('express');
const path = require('path');

const app = express();
// Hostinger y otros gestores de Node proveen el puerto vía process.env.PORT
const PORT = process.env.PORT || 3000;

// Middleware para servir los archivos estáticos de la carpeta "public"
app.use(express.static(path.join(__dirname, 'public')));

// Cualquier otra ruta que no sea un archivo estático enviará el index.html principal
app.get('*', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.listen(PORT, () => {
    console.log(`Podomasaje Plus Server running on http://localhost:${PORT}`);
});
