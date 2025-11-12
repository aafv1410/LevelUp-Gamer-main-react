

import { useState, useRef, useEffect } from "react";
import { Link, NavLink } from "react-router-dom"
import { useCart } from "../contexts/CartContext"
import { useAuth } from "../contexts/AuthContext"; 

export const Navbar = () => {
  const { items } = useCart();
  const totalQty = items.reduce((acc, it) => acc + it.qty, 0);
  
  const { currentUser, logout } = useAuth();

  //Control de dropdown
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  const dropdownRef = useRef<HTMLLIElement>(null); 

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsDropdownOpen(false); // Cierra el menú
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []); 

  //Funcion para cerrar el menu al navegar
  const handleLogout = () => {
    logout();
    setIsDropdownOpen(false); 
  }
  const handleLinkClick = () => {
    setIsDropdownOpen(false); 
  }

  return (
    <>
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark border-bottom border-secondary sticky-top">
    <div className="container">
      <Link to={"/"} className="navbar-brand d-flex align-items-center gap-2">
        <img src="/img/iconav.png" alt="Logo" width={80} height={50} className="brand-icon" />
        <span className="logo-text">LEVEL-UP <span className="text-accent">GAMER</span></span>
      </Link>
      <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navmenu">
        <span className="navbar-toggler-icon"></span>
      </button>

      <div className="collapse navbar-collapse" id="navmenu">
         <ul className="navbar-nav ms-auto align-items-lg-center gap-lg-3">
          <li className="nav-item">
            <NavLink to="/" className={({isActive}) => isActive ? "nav-link active" : "nav-link"} end>Inicio</NavLink>
          </li>
          <li className="nav-item">
            <NavLink to="/products" className={({isActive}) => isActive ? "nav-link active" : "nav-link"}>Catálogo</NavLink>
          </li>
          <li className="nav-item">
            <NavLink to="/resenas" className={({isActive}) => isActive ? "nav-link active" : "nav-link"}>Reseñas</NavLink>
          </li>
          <li className="nav-item">
            <NavLink to="/contacto" className={({isActive}) => isActive ? "nav-link active" : "nav-link"}>Blogs</NavLink>
          </li>


          
          {currentUser ? (
            <li className="nav-item dropdown" ref={dropdownRef}>
              
              <a 
                className="nav-link dropdown-toggle" 
                href="#" 
                role="button" 
                aria-expanded={isDropdownOpen} 
                onClick={() => setIsDropdownOpen(!isDropdownOpen)} 
              >
                👤 {currentUser.email}
              </a>
              

              <ul className={`dropdown-menu dropdown-menu-dark ${isDropdownOpen ? 'show' : ''}`}>
                {currentUser.role === 'admin' && (
                  <li>
                    <Link className="dropdown-item" to="/admin" onClick={handleLinkClick}>
                      Panel Admin
                    </Link>
                  </li>
                )}
                <li>
                  <Link className="dropdown-item" to="/profile" onClick={handleLinkClick}>
                    Mi Perfil
                  </Link>
                </li>
                <li>
                  <Link className="dropdown-item" to="/orders" onClick={handleLinkClick}>
                    Mis Compras
                  </Link>
                </li>
                <li><hr className="dropdown-divider" /></li>
                <li>
                  <button 
                    className="dropdown-item text-danger" 
                    onClick={handleLogout}
                  >
                    Cerrar Sesión
                  </button>
                </li>
              </ul>
            </li>
          ) : (
            <>
              <li className="nav-item" id="registerBtn">
                <Link to={"/register"} className="btn btn-sm btn-accent">Registrarse</Link>
              </li>
              <li className="nav-item">
                <Link to="/login" className="btn btn-sm btn-ghost">
                  Login
                </Link>
              </li>
            </>
          )}



          <li className="nav-item">
            <Link to="/carrito" className="nav-link position-relative">
              🛒 Carrito
              {totalQty > 0 && (
                <span
                  className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger cart-badge"
                  aria-live="polite"
                  aria-label={`Productos en carrito: ${totalQty}`}
                >
                  {totalQty}
                </span>
              )}
            </Link>
          </li>
        </ul>
      </div>
    </div>
  </nav>
    </>
  )
}