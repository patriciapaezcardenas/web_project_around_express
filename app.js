const express = require('express');
const path = require('path');

const { readUsersFile } = require('./routes/users');
const { readCardsFile } = require('./routes/cards');

// detecta el puerto 3000
const { PORT = 3000 } = process.env;

const app = express();

app.listen(PORT, () => {
  // si todo funciona bien, la consola mostrará qué puerto está detectando la aplicación
  console.log(`App listening at port ${PORT}`);
});

const usersFilePath = path.join(__dirname, 'data', 'users.json');
const cardsFilePath = path.join(__dirname, 'data', 'cards.json');

app.get('/users', (req, res) => {
  readUsersFile(usersFilePath, (users, err) => {
    if (err) {
      res.status(500).json({ message: 'Error reading users file' });
      return;
    }
    res.status(200).json(users);
  });
});

app.get('/users/:id', (req, res) => {
  readUsersFile(usersFilePath, (users, err) => {
    if (err) {
      res.status(500).json({ message: 'Error reading users file' });
      return;
    }

    if (!req.params.id) {
      res.status(400).json({ message: 'Verifique el id del usuario' });
      return;
    }

    const result = users.find((user) => user._id === req.params.id);
    if (result === undefined) {
      res.status(404).json({ message: 'ID de usuario no encontrado' });
      return;
    }

    res.status(200).json(result);
  });
});

app.get('/cards', (req, res) => {
  readCardsFile(cardsFilePath, (cards, err) => {
    if (err) {
      res.status(500).json({ message: 'Error reading cards file' });
      return;
    }
    res.status(200).json(cards);
  });
});

// --- Middleware para rutas NO existentes (404) ---
// Se coloca SIEMPRE después de todas las rutas declaradas arriba.
// Captura cualquier método (GET, POST, PUT, DELETE, etc.) y cualquier URL.
app.use((req, res) => {
  res.status(404).json({
    message: 'Recurso solicitado no encontrado',
  });
});
