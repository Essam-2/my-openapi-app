'use client';

import { useEffect, useState } from 'react';
import { Configuration, DefaultApi, User } from '@/lib/api-client';

const apiConfig = new Configuration({
  basePath: 'http://localhost:3000/api',
});

const api = new DefaultApi(apiConfig);

export default function UsersPage() {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [mounted, setMounted] = useState(false);

  // Fix hydration issues
  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const response = await api.usersGet();
        setUsers(response);
      } catch (error) {
        console.error('Error fetching users:', error);
      } finally {
        setLoading(false);
      }
    };

    if (mounted) {
      fetchUsers();
    }
  }, [mounted]);

  // Prevent hydration mismatch
  if (!mounted) return <div>Loading...</div>;
  if (loading) return <div>Loading...</div>;

  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold mb-4">Users</h1>
      <div className="space-y-4">
        {users.map((user) => (
          <div key={user.id} className="border p-4 rounded">
            <h2 className="font-semibold">{user.name}</h2>
            <p className="text-gray-600">{user.email}</p>
            <p className="text-sm text-gray-500">
              Created: {user.createdAt ? new Date(user.createdAt).toLocaleDateString() : 'Unknown'}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}