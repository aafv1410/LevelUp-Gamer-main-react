import { useState, useRef, useEffect } from "react";
import { useData, type Blog, type NewBlog } from "../../contexts/DataContext";
import { Modal } from "bootstrap";

const EMPTY_BLOG_FORM: NewBlog = {
  title: "",
  summary: "",
  content: "",
  image: "",
};

export const AdminBlogsPage = () => {
  const { blogs, addBlog, updateBlog, deleteBlog } = useData();

  const [isEditing, setIsEditing] = useState<Blog | null>(null);
  const [formData, setFormData] = useState<NewBlog | Blog>(EMPTY_BLOG_FORM);
  const modalRef = useRef<HTMLDivElement>(null);
  const bsModal = useRef<Modal | null>(null);

  useEffect(() => {
    if (modalRef.current) {
      bsModal.current = new Modal(modalRef.current);
    }
  }, []);

  const handleOpenCreate = () => {
    setIsEditing(null);
    setFormData(EMPTY_BLOG_FORM);
    bsModal.current?.show();
  };

  const handleOpenEdit = (blog: Blog) => {
    setIsEditing(blog);
    setFormData(blog);
    bsModal.current?.show();
  };

  const handleDelete = (id: number) => {
    if (window.confirm("¿Seguro que quieres eliminar este artículo del blog?")) {
      deleteBlog(id);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (isEditing) {
      updateBlog(isEditing.id, formData as Blog);
    } else {
      addBlog(formData as NewBlog);
    }
    bsModal.current?.hide();
  };
  
  const inputClasses = "form-control bg-dark text-white border-secondary";

  return (
    <>
      <header className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h1 className="display-6 fw-bold title mb-0">Gestión de Blogs</h1>
          <p className="text-secondary mb-0">Crea y edita artículos del blog.</p>
        </div>
        <button className="btn btn-accent" onClick={handleOpenCreate}>
          + Crear Artículo
        </button>
      </header>
      
      <div className="table-responsive" style={{backgroundColor: "#111"}}>
        <table className="table table-dark table-hover align-middle">
          <thead>
            <tr>
              <th>ID</th> <th>Img</th> <th>Título</th>
              <th>Resumen</th> <th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {blogs.map((blog) => (
              <tr key={blog.id}>
                <td>{blog.id}</td>
                <td>
                  <img src={blog.image} alt={blog.title} width="60" className="rounded" />
                </td>
                <td>{blog.title}</td>
                <td style={{maxWidth: 400}}>{blog.summary}</td>
                <td>
                  <div className="d-flex gap-2">
                    <button className="btn btn-ghost btn-sm" onClick={() => handleOpenEdit(blog)}>Editar</button>
                    <button className="btn btn-danger btn-sm" onClick={() => handleDelete(blog.id)}>Eliminar</button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="modal fade" id="blogModal" ref={modalRef} tabIndex={-1}>
        <div className="modal-dialog modal-lg modal-dialog-centered">
          <div className="modal-content glass-card border-neon">
            <form onSubmit={handleSubmit}>
              <div className="modal-header border-0">
                <h1 className="h5 modal-title text-light">
                  {isEditing ? "Editar Artículo" : "Crear Nuevo Artículo"}
                </h1>
                <button type="button" className="btn-close btn-close-white" data-bs-dismiss="modal" aria-label="Close"></button>
              </div>
              
              <div className="modal-body text-light">
                <div className="row g-3">
                  <div className="col-12">
                    <label htmlFor="title" className="form-label">Título</label>
                    <input type="text" className={inputClasses} name="title" value={formData.title} onChange={handleChange} required />
                  </div>
                  <div className="col-12">
                    <label htmlFor="image" className="form-label">Ruta de Imagen (ej: /img/blog.jpg)</label>
                    <input type="text" className={inputClasses} name="image" value={formData.image} onChange={handleChange} required />
                  </div>
                  <div className="col-12">
                    <label htmlFor="summary" className="form-label">Resumen (Subtítulo)</label>
                    <textarea className={inputClasses} name="summary" value={formData.summary} onChange={handleChange} rows={2} required></textarea>
                  </div>
                  <div className="col-12">
                    <label htmlFor="content" className="form-label">Contenido (Artículo completo)</label>
                    <textarea className={inputClasses} name="content" value={formData.content} onChange={handleChange} rows={5} required></textarea>
                  </div>
                </div>
              </div>
              
              <div className="modal-footer border-0">
                <button type="button" className="btn btn-ghost" data-bs-dismiss="modal">Cancelar</button>
                <button type="submit" className="btn btn-accent">
                  {isEditing ? "Guardar Cambios" : "Crear Artículo"}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </>
  );
};