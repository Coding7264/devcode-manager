
import { useState, useEffect } from 'react';
import './App.css';

function App() {
  const [users, setUsers] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');

  // Récupérer les utilisateurs depuis le backend
  useEffect(() => {
    fetch('http://192.168.247.128:5000/api/users')
      .then(response => response.json())
      .then(data => setUsers(data))
      .catch(error => console.error('Erreur :', error));
  }, []);

  // Ajouter un utilisateur dans le backend
  async function addUser(e) {
    e.preventDefault();

    if (!name.trim() || !email.trim()) {
      alert('Veuillez remplir tous les champs');
      return;
    }

    try {
      const response = await fetch(
        'http://192.168.247.128:5000/api/users',
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({ name, email })
        }
      );

      if (!response.ok) {
        throw new Error('Impossible d’ajouter cet utilisateur');
      }

      const newUser = await response.json();

      setUsers(previousUsers => [...previousUsers, newUser]);
      setName('');
      setEmail('');
      setShowForm(false);

    } catch (error) {
      alert('Erreur de connexion au backend');
      console.error(error);
    }
  }

  return (
    <div className="app">
      <header className="header">
        <h1>DevCode Manager</h1>
        <p>Gestion des utilisateurs</p>
      </header>

      <main className="container">
        <div className="welcome">
          <h2>Bienvenue sur DevCode Manager !</h2>
          <p>Gérez facilement vos utilisateurs.</p>
        </div>

        <div className="dashboard">
          <div className="card">
            <h3>Total utilisateurs</h3>
            <p>{users.length}</p>
          </div>

          <div className="card">
            <h3>Statut de l'application</h3>
            <p>En ligne</p>
          </div>
        </div>

        <button
          className="add-button"
          onClick={() => setShowForm(!showForm)}
        >
          + Ajouter un utilisateur
        </button>

        {showForm && (
          <form className="user-form" onSubmit={addUser}>
            <h2>Nouvel utilisateur</h2>

            <input
              type="text"
              placeholder="Nom complet"
              value={name}
              onChange={e => setName(e.target.value)}
            />

            <input
              type="email"
              placeholder="Adresse email"
              value={email}
              onChange={e => setEmail(e.target.value)}
            />

            <button type="submit" className="add-button">
              Enregistrer
            </button>
          </form>
        )}

        <div className="user-list">
          <h2>Liste des utilisateurs</h2>

          {users.map(user => (
            <div className="user-item" key={user.id}>
              <strong>{user.name}</strong>
              <p>{user.email}</p>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}

export default App;
