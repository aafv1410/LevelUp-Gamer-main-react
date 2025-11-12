
import { useState, useEffect } from "react";
import { Navigate } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";
import { useData } from "../contexts/DataContext";

export const ProfilePage = () => {
  const { currentUser } = useAuth();
  const { updateUserProfile } = useData();

  const [isEditing, setIsEditing] = useState(false);
  

  const [formData, setFormData] = useState({
    nombre: currentUser?.nombre || '',
    apellidos: currentUser?.apellidos || '',
    direccion: currentUser?.direccion || '',
    run: currentUser?.run || '',
  });

  useEffect(() => {
    if (currentUser) {
      setFormData({
        nombre: currentUser.nombre || '',
        apellidos: currentUser.apellidos || '',
        direccion: currentUser.direccion || '',
        run: currentUser.run || '',
      });
    }
  }, [currentUser]);
  

  if (!currentUser) {
    return <Navigate to="/login" replace />;
  }
  
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };
  
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    updateUserProfile(currentUser.id, formData);
    setIsEditing(false);
  };
  
  const handleCancel = () => {
    setIsEditing(false);

    setFormData({
      nombre: currentUser.nombre || '',
      apellidos: currentUser.apellidos || '',
      direccion: currentUser.direccion || '',
      run: currentUser.run || '',
    });
  };
  
  const inputClasses = "form-control bg-dark text-white border-secondary";

  return (
    <main className="container py-5">
      <div className="row g-5">
        <div className="col-md-4">
          <div className="glass-card p-4 rounded-4 border-neon text-center">
            <h2 className="h1 mb-3">👤</h2>
            <h4 className="text-accent">{currentUser.email}</h4>
            <p className="badge bg-secondary mb-3">{currentUser.role === 'admin' ? 'Administrador' : 'Cliente'}</p>
          </div>
        </div>
        <div className="col-md-8">
          <h1 className="display-6 fw-bold title">Mi Perfil</h1>
          <p className="lead text-secondary">Hola, {formData.nombre || 'invitado'}. Aquí puedes actualizar tu información.</p>
          <form onSubmit={handleSubmit} className="glass-card p-4 rounded-4 border-neon mt-4">
            <div className="row g-3">
              <div className="col-md-6">
                <label htmlFor="nombre" className="form-label text-light">Nombre</label>
                <input 
                  type="text" 
                  className={inputClasses} 
                  id="nombre" 
                  name="nombre"
                  value={formData.nombre}
                  onChange={handleChange}
                  disabled={!isEditing} 
                />
              </div>
              <div className="col-md-6">
                <label htmlFor="apellidos" className="form-label text-light">Apellidos</label>
                <input 
                  type="text" 
                  className={inputClasses} 
                  id="apellidos" 
                  name="apellidos"
                  value={formData.apellidos}
                  onChange={handleChange}
                  disabled={!isEditing} 
                />
              </div>
              <div className="col-md-12">
                <label htmlFor="direccion" className="form-label text-light">Dirección</label>
                <input 
                  type="text" 
                  className={inputClasses} 
                  id="direccion" 
                  name="direccion"
                  value={formData.direccion}
                  onChange={handleChange}
                  disabled={!isEditing} 
                />
              </div>
              <div className="col-md-6">
                <label htmlFor="email" className="form-label text-light">Correo (No se puede cambiar)</label>
                <input 
                  type="email" 
                  className={inputClasses} 
                  id="email" 
                  value={currentUser.email}
                  disabled 
                />
              </div>
              <div className="col-md-6">
                <label htmlFor="run" className="form-label text-light">RUN</label>
                <input 
                  type="text" 
                  className={inputClasses} 
                  id="run" 
                  name="run"
                  value={formData.run}
                  onChange={handleChange}
                  disabled={!isEditing} 
                />
              </div>
            </div>

            <hr className="border-secondary my-4" />
            
            <div className="d-flex gap-3">
              {isEditing ? (
                <>
                  <button type="submit" className="btn btn-accent">
                    Guardar Cambios
                  </button>
                  <button 
                    type="button" 
                    className="btn btn-ghost"
                    onClick={handleCancel}
                  >
                    Cancelar
                  </button>
                </>
              ) : (
                <button 
                  type="button" 
                  className="btn btn-accent"
                  onClick={() => setIsEditing(true)}
                >
                  Editar Perfil
                </button>
              )}
            </div>
          </form>
        </div>
      </div>
    </main>
  );
};