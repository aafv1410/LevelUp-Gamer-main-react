import { useState, useRef, useEffect } from "react";
import { useData, type Product, type NewProduct } from "../../contexts/DataContext";
import { useCart } from "../../contexts/CartContext";
import { Modal } from "bootstrap";

const EMPTY_PRODUCT_FORM: NewProduct = {
  title: "",
  description: "",
  category: "Consolas",
  price: 0,
  imgSource: "",
  stock: 0,
};

export const AdminProductsPage = () => {
  const { products, addProduct, updateProduct, deleteProduct } = useData();
  const { formatCLP } = useCart();

  const [isEditing, setIsEditing] = useState<Product | null>(null);
  const [formData, setFormData] = useState<NewProduct | Product>(EMPTY_PRODUCT_FORM);
  const modalRef = useRef<HTMLDivElement>(null);
  const bsModal = useRef<Modal | null>(null);

  useEffect(() => {
    if (modalRef.current) {
      bsModal.current = new Modal(modalRef.current);
    }
  }, []);

  const handleOpenCreate = () => {
    setIsEditing(null);
    setFormData(EMPTY_PRODUCT_FORM);
    bsModal.current?.show();
  };

  const handleOpenEdit = (product: Product) => {
    setIsEditing(product);
    setFormData(product);
    bsModal.current?.show();
  };

  const handleDelete = (id: number) => {
    if (window.confirm("¿Seguro que quieres eliminar este producto? Esta acción no se puede deshacer.")) {
      deleteProduct(id);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: (name === 'price' || name === 'stock') ? Number(value) : value
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (isEditing) {
      updateProduct(isEditing.id, formData as Product);
    } else {
      addProduct(formData as NewProduct);
    }
    bsModal.current?.hide();
  };
  
  const inputClasses = "form-control bg-dark text-white border-secondary";
  const selectClasses = "form-select bg-dark text-white border-secondary";

  return (
    <>
      <header className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h1 className="display-6 fw-bold title mb-0">Gestión de Productos</h1>
          <p className="text-secondary mb-0">Edita, añade o elimina productos.</p>
        </div>
        <button className="btn btn-accent" onClick={handleOpenCreate}>
          + Crear Producto
        </button>
      </header>

      <div className="table-responsive" style={{backgroundColor: "#111"}}>
        <table className="table table-dark table-hover align-middle">
          <thead>
            <tr>
              <th>ID</th> <th>Img</th> <th>Título</th> <th>Categoría</th>
              <th>Stock</th> <th>Precio</th> <th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {products.map((product) => (
              <tr key={product.id}>
                <td>{product.id}</td>
                <td>
                  <img src={product.imgSource} alt={product.title} width="60" className="rounded" />
                </td>
                <td>{product.title}</td>
                <td>{product.category}</td>
                <td>
                  <span className={`badge ${product.stock < 20 ? 'bg-danger' : 'bg-success'}`}>
                    {product.stock}
                  </span>
                </td>
                <td>{formatCLP(product.price)}</td>
                <td>
                  <div className="d-flex gap-2">
                    <button className="btn btn-ghost btn-sm" onClick={() => handleOpenEdit(product)}>Editar</button>
                    <button className="btn btn-danger btn-sm" onClick={() => handleDelete(product.id)}>Eliminar</button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="modal fade" id="productModal" ref={modalRef} tabIndex={-1}>
        <div className="modal-dialog modal-lg modal-dialog-centered">
          <div className="modal-content glass-card border-neon">
            <form onSubmit={handleSubmit}>
              <div className="modal-header border-0">
                <h1 className="h5 modal-title text-light">
                  {isEditing ? "Editar Producto" : "Crear Nuevo Producto"}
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
                    <label htmlFor="description" className="form-label">Descripción</label>
                    <textarea className={inputClasses} name="description" value={formData.description} onChange={handleChange} rows={3}></textarea>
                  </div>
                  <div className="col-md-6">
                    <label htmlFor="category" className="form-label">Categoría</label>
                    <select className={selectClasses} name="category" value={formData.category} onChange={handleChange}>
                      <option>Consolas</option> <option>Computadores</option>
                      <option>Periféricos</option> <option>Juegos de Mesa</option>
                    </select>
                  </div>
                  <div className="col-md-3">
                    <label htmlFor="price" className="form-label">Precio (CLP)</label>
                    <input type="number" className={inputClasses} name="price" value={formData.price} onChange={handleChange} required />
                  </div>
                  <div className="col-md-3">
                    <label htmlFor="stock" className="form-label">Stock</label>
                    <input type="number" className={inputClasses} name="stock" value={formData.stock} onChange={handleChange} required />
                  </div>
                   <div className="col-12">
                    <label htmlFor="imgSource" className="form-label">Ruta de Imagen (ej: /img/catan.png)</label>
                    <input type="text" className={inputClasses} name="imgSource" value={formData.imgSource} onChange={handleChange} required />
                  </div>
                </div>
              </div>
              
              <div className="modal-footer border-0">
                <button type="button" className="btn btn-ghost" data-bs-dismiss="modal">Cancelar</button>
                <button type="submit" className="btn btn-accent">
                  {isEditing ? "Guardar Cambios" : "Crear Producto"}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </>
  );
};