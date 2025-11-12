import { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useData } from '../contexts/DataContext';

export const ProfileEditModal = () => {
  const { currentUser } = useAuth();
  const { updateUserProfile } = useData();


  const [formData, setFormData] = useState({
    nombre: '',
    apellidos: '',
    direccion: '',
    run: '',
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

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (currentUser) {
      updateUserProfile(currentUser.id, formData);
    }
  };

  const inputClasses = "form-control bg-dark text-white border-secondary";

  return (
    <div className="modal fade" id="profileEditModal" tabIndex={-1}>
      <div className="modal-dialog modal-lg modal-dialog-centered">
        <div className="modal-content glass-card border-neon">
          <form onSubmit={handleSubmit}>
            <div className="modal-header border-0">
              <h1 className="h5 modal-title text-light">
                Editar Información Personal
              </h1>
              <button 
                type="button" 
                className="btn-close btn-close-white" 
                data-bs-dismiss="modal" 
                aria-label="Close"
              ></button>
            </div>
            
            <div className="modal-body text-light"> 
              <div className="row g-3">
                <div className="col-md-6">
                  <label htmlFor="modalNombre" className="form-label">Nombre</label>
                  <input 
                    type="text" 
                    className={inputClasses} 
                    id="modalNombre" 
                    name="nombre"
                    value={formData.nombre}
                    onChange={handleChange}
                  />
                </div>
                <div className="col-md-6">
                  <label htmlFor="modalApellidos" className="form-label">Apellidos</label>
                  <input 
                    type="text" 
                    className={inputClasses} 
                    id="modalApellidos" 
                    name="apellidos"
                    value={formData.apellidos}
                    onChange={handleChange}
                  />
                </div>
                <div className="col-md-12">
                  <label htmlFor="modalDireccion" className="form-label">Dirección</label>
                  <input 
                    type="text" 
                    className={inputClasses} 
                    id="modalDireccion" 
                    name="direccion"
                    value={formData.direccion}
                    onChange={handleChange}
                  />
                </div>
                <div className="col-md-6">
                  <label htmlFor="modalEmail" className="form-label">Correo</label>
                  <input 
                    type="email" 
                    className={inputClasses} 
                    id="modalEmail" 
                    value={currentUser?.email || ''}
                    disabled 
                  />
                </div>
                <div className="col-md-6">
                  <label htmlFor="modalRun" className="form-label">RUN</label>
                  <input 
                    type="text" 
                    className={inputClasses} 
                    id="modalRun" 
                    name="run"
                    value={formData.run}
                    onChange={handleChange}
                  />
                </div>
              </div>
            </div>
            
            <div className="modal-footer border-0">
              <button type="button" className="btn btn-ghost" data-bs-dismiss="modal">Cancelar</button>
              <button 
                type="submit" 
                className="btn btn-accent" 
                data-bs-dismiss="modal"
              >
                Guardar Cambios
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};