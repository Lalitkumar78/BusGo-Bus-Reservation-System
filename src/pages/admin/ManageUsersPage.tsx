import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import { userService } from '../../services/user.service';
import { User } from '../../types';
import { Card, Badge, FullPageSpinner, EmptyState } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { getApiErrorMessage } from '../../lib/axios';

export function ManageUsersPage() {
  const [users, setUsers] = useState<User[]>([]);
  const [search, setSearch] = useState('');
  const [isLoading, setIsLoading] = useState(true);

  const load = () => {
    setIsLoading(true);
    userService
      .list({ search })
      .then((res) => setUsers(res.data))
      .finally(() => setIsLoading(false));
  };

  useEffect(() => {
    const timeout = setTimeout(load, 300);
    return () => clearTimeout(timeout);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [search]);

  const toggleStatus = async (u: User) => {
    try {
      await userService.updateStatus(u.id, !u.isActive);
      toast.success(`User ${u.isActive ? 'deactivated' : 'activated'}.`);
      load();
    } catch (err) {
      toast.error(getApiErrorMessage(err));
    }
  };

  const changeRole = async (u: User) => {
    const newRole = u.role === 'admin' ? 'customer' : 'admin';
    if (!confirm(`Change ${u.name}'s role to ${newRole}?`)) return;
    try {
      await userService.updateRole(u.id, newRole);
      toast.success('Role updated.');
      load();
    } catch (err) {
      toast.error(getApiErrorMessage(err));
    }
  };

  const removeUser = async (u: User) => {
    if (!confirm(`Delete user ${u.name}? This cannot be undone.`)) return;
    try {
      await userService.remove(u.id);
      toast.success('User deleted.');
      load();
    } catch (err) {
      toast.error(getApiErrorMessage(err));
    }
  };

  return (
    <div>
      <div className="flex items-center justify-between">
        <h1 className="font-display text-xl font-semibold text-ink dark:text-gray-100">Manage Users</h1>
        <div className="w-64">
          <Input placeholder="Search by name or email" value={search} onChange={(e) => setSearch(e.target.value)} />
        </div>
      </div>

      <Card className="mt-4 overflow-x-auto p-0">
        {isLoading ? (
          <FullPageSpinner />
        ) : users.length === 0 ? (
          <EmptyState title="No users found" />
        ) : (
          <table className="w-full text-left text-sm">
            <thead className="bg-gray-50 text-xs text-muted dark:bg-primary-900 dark:text-gray-400">
              <tr>
                <th className="px-4 py-3">Name</th>
                <th className="px-4 py-3">Email</th>
                <th className="px-4 py-3">Role</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {users.map((u) => (
                <tr key={u.id} className="border-t border-gray-100 dark:border-primary-700">
                  <td className="px-4 py-3 font-medium text-ink dark:text-gray-100">{u.name}</td>
                  <td className="px-4 py-3 text-muted dark:text-gray-400">{u.email}</td>
                  <td className="px-4 py-3">
                    <Badge tone={u.role === 'admin' ? 'info' : 'neutral'}>{u.role}</Badge>
                  </td>
                  <td className="px-4 py-3">
                    <Badge tone={u.isActive ? 'success' : 'danger'}>{u.isActive ? 'Active' : 'Inactive'}</Badge>
                  </td>
                  <td className="px-4 py-3 text-right">
                    <div className="flex justify-end gap-2">
                      <Button size="sm" variant="outline" onClick={() => toggleStatus(u)}>
                        {u.isActive ? 'Deactivate' : 'Activate'}
                      </Button>
                      <Button size="sm" variant="outline" onClick={() => changeRole(u)}>
                        Make {u.role === 'admin' ? 'customer' : 'admin'}
                      </Button>
                      <Button size="sm" variant="danger" onClick={() => removeUser(u)}>
                        Delete
                      </Button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </Card>
    </div>
  );
}
