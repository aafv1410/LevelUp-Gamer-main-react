import { useData } from "../../contexts/DataContext";
import type { User } from "../../contexts/DataContext";

export const AdminUsersPage = () => {

    const { users, updateUserRole } = useData();

    const handleRoleChange = (userId: number, newRole: string) => {
        if (newRole === 'admin' || newRole === 'client') {
            updateUserRole(userId, newRole as User['role']);
        }
    };

    return (
        <>
            <h1 className="display-6 fw-bold title mb-4">Gestión de Usuarios</h1>
            <p className="text-secondary mb-4">Gestiona los roles de los usuarios registrados.</p>

            <div className="table-responsive" style={{ backgroundColor: "#111" }}>
                <table className="table table-dark table-hover align-middle">
                    <thead>
                        <tr>
                            <th>ID</th>
                            <th>Email</th>
                            <th>Rol Actual</th>
                            <th>Cambiar Rol</th>
                        </tr>
                    </thead>
                    <tbody>
                        {users.map((user) => (
                            <tr key={user.id}>
                                <td>{user.id}</td>
                                <td>{user.email}</td>
                                <td>
                                    <span className={`badge ${user.role === 'admin' ? 'bg-accent text-dark' : 'bg-secondary'}`}>
                                        {user.role}
                                    </span>
                                </td>
                                <td>
                                    {user.id === 1 ? (
                                        <small className="text-secondary">No se puede cambiar</small>
                                    ) : (
                                        <select
                                            className="form-select form-select-sm bg-dark text-white border-secondary"
                                            value={user.role}
                                            onChange={(e) => handleRoleChange(user.id, e.target.value)}
                                            style={{ maxWidth: 150 }}
                                        >
                                            <option value="client">Cliente</option>
                                            <option value="admin">Admin</option>
                                        </select>
                                    )}
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </>
    );
};