import React, { useEffect, useState } from 'react';
import axios from 'axios';

interface User {
  id: number;
  username: string;
  fullName: string;
  roles: string[];
}

const UserList: React.FC = () => {
  const [users, setUsers] = useState<User[]>([]);
  const [newUser, setNewUser] = useState<User>({ id: 0, username: '', fullName: '', roles: [] });

  useEffect(() => {
    axios.get('/api/config/users')
      .then(response => setUsers(response.data))
      .catch(error => console.error('Error fetching users:', error));
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (newUser.id) {
      axios.put(`/api/config/user/${newUser.id}`, newUser)
        .then(response => setUsers(users.map(u => u.id === response.data.id ? response.data : u)))
        .catch(error => console.error('Error updating user:', error));
    } else {
      axios.post('/api/config/user', newUser)
        .then(response => setUsers([...users, response.data]))
        .catch(error => console.error('Error creating user:', error));
    }
    setNewUser({ id: 0, username: '', fullName: '', roles: [] });
  };

  const editUser = (user: User) => {
    setNewUser(user);
  };

  const deleteUser = (id: number) => {
    axios.delete(`/api/config/user/${id}`)
      .then(() => setUsers(users.filter(u => u.id !== id)))
      .catch(error => console.error('Error deleting user:', error));
  };

  return (
    <div className="space-y-6">
      <form onSubmit={handleSubmit} className="space-y-4 border p-4 rounded-lg shadow">
        <div>
          <label className="block text-gray-700">Nom d’Utilisateur</label>
          <input
            type="text"
            value={newUser.username}
            onChange={e => setNewUser({ ...newUser, username: e.target.value })}
            className="w-full border p-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
          />
        </div>
        <div>
          <label className="block text-gray-700">Nom Complet</label>
          <input
            type="text"
            value={newUser.fullName}
            onChange={e => setNewUser({ ...newUser, fullName: e.target.value })}
            className="w-full border p-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
          />
        </div>
        <div>
          <label className="block text-gray-700">Rôles (séparés par des virgules)</label>
          <input
            type="text"
            value={newUser.roles.join(',')}
            onChange={e => setNewUser({ ...newUser, roles: e.target.value.split(',') })}
            className="w-full border p-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
          />
        </div>
        <div className="flex space-x-4">
          <button type="submit" className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600">
            {newUser.id ? 'Modifier' : 'Valider'}
          </button>
          <button type="button" className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600"
            onClick={() => setNewUser({ id: 0, username: '', fullName: '', roles: [] })}>
            Annuler
          </button>
        </div>
      </form>
      <table className="w-full border-collapse">
        <thead>
          <tr className="bg-gray-100">
            <th className="border p-2">Nom d’Utilisateur</th>
            <th className="border p-2">Nom Complet</th>
            <th className="border p-2">Rôles</th>
            <th className="border p-2">Actions</th>
          </tr>
        </thead>
        <tbody>
          {users.map(user => (
            <tr key={user.id}>
              <td className="border p-2">{user.username}</td>
              <td className="border p-2">{user.fullName}</td>
              <td className="border p-2">{user.roles.join(', ')}</td>
              <td className="border p-2">
                <button className="bg-yellow-500 text-white px-2 py-1 rounded mr-2 hover:bg-yellow-600"
                  onClick={() => editUser(user)}>
                  Modifier
                </button>
                <button className="bg-red-500 text-white px-2 py-1 rounded hover:bg-red-600"
                  onClick={() => deleteUser(user.id)}>
                  Supprimer
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default UserList;