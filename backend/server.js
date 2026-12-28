
const express = require('express');
const cors = require('cors');

const app = express();

app.use(cors());
app.use(express.json());

// Stockage temporaire des utilisateurs
let users = [];
app.get('/', (req, res) => {
    res.send('Bienvenue sur le backend DevCode Manager !');
});
// Récupérer tous les utilisateurs
app.get('/api/users', (req, res) => {
    res.json(users);
});

// Ajouter un utilisateur
app.post('/api/users', (req, res) => {

    const { name, email } = req.body;

    if (!name || !email) {
        return res.status(400).json({
            message: 'Nom et email obligatoires'
        });
    }

    const newUser = {
        id: Date.now(),
        name,
        email
    };

    users.push(newUser);

    res.status(201).json(newUser);
});

// Démarrer le serveur
app.listen(5000, '0.0.0.0', () => {
    console.log('Backend démarré sur le port 5000');
});
