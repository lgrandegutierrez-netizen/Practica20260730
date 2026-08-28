const express = require('express');

const app = express();
const PORT = 3000;

app.use(express.json());

// Ruta 1: req.params
app.get('/usuarios/:id', (req, res) => {
    const { id } = req.params;

    res.json({
        metodo: 'req.params',
        id: id
    });
});

// Ruta 2: req.query
app.get('/productos', (req, res) => {
    const { categoria, limite } = req.query;

    res.json({
        metodo: 'req.query',
        categoria: categoria || 'todas',
        limite: limite ? parseInt(limite) : 10
    });
});

// Ruta 3: req.body
app.post('/usuarios', (req, res) => {
    const { nombre, email, rol } = req.body;

    if (!nombre || !email) {
        return res.status(400).json({
            error: 'El nombre y el email son obligatorios'
        });
    }

    res.status(201).json({
        mensaje: 'Usuario creado correctamente',
        usuario: {
            nombre,
            email,
            rol: rol || 'usuario'
        }
    });
});

// Ruta 4: req.headers
app.get('/perfil', (req, res) => {
    const token = req.headers['authorization'];
    const userAgent = req.headers['user-agent'];

    if (!token) {
        return res.status(401).json({
            error: 'Token de autorización requerido'
        });
    }

    res.json({
        mensaje: 'Perfil autorizado',
        token: token,
        userAgent: userAgent
    });
});

// Iniciar servidor
app.listen(PORT, () => {
    console.log(`Servidor ejecutándose en http://localhost:${PORT}`);
});