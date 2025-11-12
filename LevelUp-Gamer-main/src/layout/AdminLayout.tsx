import { Link, Outlet, NavLink } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

export const AdminLayout = () => {
  const { logout } = useAuth();

  const getLinkClass = ({ isActive }: { isActive: boolean }) =>
    isActive ? 'nav-link active' : 'nav-link';

  return (
    <div className="admin-dashboard-container d-flex">
      <aside className="sidebar vh-100 p-3">
        <div className="sidebar-header d-flex align-items-center gap-2 mb-4">
          <img src="/img/iconav.png" alt="Logo" width={60} height={40} />
          <span className="logo-text fs-5">ADMIN</span>
        </div>
        <ul className="nav flex-column">
          
          <li className="nav-item">
            <NavLink to="/admin" className={getLinkClass} end>Órdenes</NavLink>
          </li>
          <li className="nav-item">
            <NavLink to="/admin/reports" className={getLinkClass}>Reportes (Stock)</NavLink>
          </li>
          <li className="nav-item">
            <NavLink to="/admin/products" className={getLinkClass}>Productos</NavLink>
          </li>
          <li className="nav-item">
            <NavLink to="/admin/users" className={getLinkClass}>Usuarios</NavLink>
          </li>
          <li className="nav-item">
            <NavLink to="/admin/blogs" className={getLinkClass}>Blogs</NavLink>
          </li>
        </ul>
        <div className="sidebar-footer mt-auto">
            <Link to="/" className="btn btn-ghost w-100">Ir a la Tienda</Link>
            <button 
              className="btn btn-accent w-100 mt-2"
              onClick={logout}
            >
              Cerrar Sesión
            </button>
        </div>
      </aside>

      <main className="main-content flex-grow-1 p-4">
        <Outlet />
      </main>
    </div>
  );
};