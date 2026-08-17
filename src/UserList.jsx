import { useState, useEffect } from 'react';

const UserList = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true); 
  const [error, setError] = useState(null);

  useEffect(() => {
    const controller = new AbortController();

    const fetchUsers = async () => {
      try {
        setLoading(true);
        setError(null);

        const resp = await fetch('https://jsonplaceholder.typicode.com/users', { 
          signal: controller.signal
        });

        if (!resp.ok) {
          throw new Error(`HTTP Error: ${resp.status}`); 
        }

        const data = await resp.json(); 
        setUsers(data);
      } catch (err) {
        
        if (err.name !== 'AbortError') {
          setError(err.message);
        }
      } finally {
        setLoading(false);
      }
    };

    fetchUsers(); 

    return () => controller.abort();
  }, []);

  if (loading) return <p>Loading Users...</p>;
  if (error) return <p>Error: {error}</p>;

  return (
    <div>
      <h2>User List</h2>
      <ul>
        {users.map((user) => (
          <li key={user.id}>
            {user.name} ({user.email})
          </li>
        ))}
      </ul>
    </div>
  );
};

export default UserList;