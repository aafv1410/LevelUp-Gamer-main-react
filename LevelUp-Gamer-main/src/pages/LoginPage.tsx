import { useState, useEffect } from "react";
import { useAuth } from "../contexts/AuthContext";
import { useNavigate, Link } from "react-router-dom"; 

export const LoginPage = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  
  const { login, currentUser } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (currentUser) {
      navigate(currentUser.role === 'admin' ? '/admin' : '/');
    }
  }, [currentUser, navigate]);


  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null); 

    const result = login(email, password); 

    if (result.success && result.user) {
      if (result.user.role === 'admin') {
        navigate("/admin");
      } else {
        navigate("/"); 
      }
    } else {
      setError(result.message);
    }
  };

  return (
    <>
      
      <main className="container py-5 d-flex align-items-center justify-content-center" style={{ minHeight: "100vh" }}>
        <div className="glass-card p-4 p-md-5 rounded-4 shadow-lg border-neon" style={{ maxWidth: 500 }}>
          <header className="text-center mb-4">
            <div className="badge text-bg-dark-subtle border border-secondary-subtle px-3 py-2 mb-2">🔐</div>
            <h1 className="h3 fw-bold text-accent mb-1">Iniciar Sesión</h1>
            <p className="text-secondary mb-0">Ingresa tus credenciales</p>
          </header>

          <form onSubmit={handleSubmit} noValidate>
            <div className="form-floating mb-3">
              <input type="email" className="form-control bg-dark text-white border-secondary" id="loginEmail" placeholder="correo@ejemplo.com" value={email} onChange={(e) => setEmail(e.target.value)} required />
              <label htmlFor="loginEmail">Correo</label>
            </div>
            <div className="form-floating mb-3">
              <input type="password" className="form-control bg-dark text-white border-secondary" id="loginPass" placeholder="contraseña" value={password} onChange={(e) => setPassword(e.target.value)} required />
              <label htmlFor="loginPass">Contraseña</label>
            </div>
            {error && (<div className="alert alert-danger py-2" role="alert">{error}</div>)}
            <button type="submit" className="btn btn-accent w-100 mt-3 py-2">Ingresar</button>
            <div className="text-center mt-3">
              <Link to="/register" className="text-secondary small">¿No tienes cuenta? Regístrate</Link>
            </div>
          </form>
        </div>
      </main>
    </>
  );
};