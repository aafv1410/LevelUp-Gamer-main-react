import { useState } from "react";
import { useData } from "../contexts/DataContext";
import { useAuth } from "../contexts/AuthContext";

const renderStars = (rating: number) => {
  return '⭐'.repeat(rating);
};

export const Reviews = () => {
  const { reviews, addReview, products } = useData();
  const { currentUser } = useAuth();
  const [name, setName] = useState(currentUser?.nombre || "");
  const [product, setProduct] = useState("");
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState("");
  const [error, setError] = useState<string | null>(null);

  const productOptions = products.filter(p => p.category !== "Juegos de Mesa");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!name || !product || rating === 0 || !comment) {
      setError("Todos los campos son obligatorios.");
      return;
    }

    addReview({
      name,
      product,
      rating: Number(rating),
      comment
    });

    if (!currentUser) setName("");
    setProduct("");
    setRating(0);
    setComment("");
  };

  return (
    <>
      <header className="hero container py-5">
        <div className="row align-items-center g-4">
          <div className="col-12 text-center">
            <h1 className="display-5 fw-bold title">Reseñas y Calificaciones</h1>
            <p className="lead text-secondary">Deja tu opinión sobre los productos y ayuda a otros jugadores a elegir mejor.</p>
          </div>
        </div>
      </header>
      <section className="container py-5">
        <div className="row g-4">
          <div className="col-md-6">
            <div className="card bg-dark border-secondary h-100">
              <div className="card-body">
                <h5 className="card-title text-light">Escribe tu reseña</h5>
                
                <form id="formResena" noValidate onSubmit={handleSubmit}>
                  {error && <div className="alert alert-danger">{error}</div>}
                  
                  <div className="mb-3">
                    <label htmlFor="nombre" className="form-label text-light">Nombre</label>
                    <input 
                      type="text" 
                      className="form-control bg-dark text-white border-secondary" 
                      id="nombre" 
                      placeholder="Tu nombre" 
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      disabled={!!currentUser}
                      required 
                    />
                  </div>
                  
                  <div className="mb-3">
                    <label htmlFor="producto" className="form-label text-light">Producto</label>
                    <select 
                      id="producto" 
                      className="form-select bg-dark text-white border-secondary" 
                      value={product}
                      onChange={(e) => setProduct(e.target.value)}
                      required 
                    >
                      <option value="" disabled>Selecciona un producto</option>
                      {productOptions.map(p => (
                        <option key={p.id} value={p.title}>{p.title}</option>
                      ))}
                    </select>
                  </div>

                  <div className="mb-3">
                    <label htmlFor="puntuacion" className="form-label text-light">Calificación</label>
                    <select 
                      id="puntuacion" 
                      className="form-select bg-dark text-white border-secondary" 
                      value={rating}
                      onChange={(e) => setRating(Number(e.target.value))}
                      required
                    >
                      <option value={0} disabled>Selecciona una puntuación</option>
                      <option value={5}>⭐⭐⭐⭐⭐</option>
                      <option value={4}>⭐⭐⭐⭐</option>
                      <option value={3}>⭐⭐⭐</option>
                      <option value={2}>⭐⭐</option>
                      <option value={1}>⭐</option>
                    </select>
                  </div>

                  <div className="mb-3">
                    <label htmlFor="comentario" className="form-label text-light">Comentario</label>
                    <textarea 
                      className="form-control bg-dark text-white border-secondary" 
                      id="comentario" 
                      rows={3} 
                      placeholder="Escribe tu reseña..." 
                      value={comment}
                      onChange={(e) => setComment(e.target.value)}
                      required
                    ></textarea>
                  </div>
                  
                  <button type="submit" className="btn btn-accent w-100">Enviar Reseña</button>
                </form>
              </div>
            </div>
          </div>

          <div className="col-md-6">
            <div className="card bg-dark border-secondary h-100">
              <div className="card-body">
                <h5 className="card-title text-light">Reseñas recientes</h5>
                
                <ul id="listaResenas" className="list-group list-group-flush mt-3">
                  {reviews.length === 0 ? (
                    <p className="text-secondary">Aún no hay reseñas. ¡Sé el primero!</p>
                  ) : (
                    reviews.map(review => (
                      <li key={review.id} className="list-group-item bg-transparent text-white px-0">
                        <h6 className="text-accent mb-0">{review.product}</h6>
                        <div className="mb-1">{renderStars(review.rating)}</div>
                        <p className="mb-1">{review.comment}</p>
                        <small className="text-secondary">
                          - {review.name}
                        </small>
                      </li>
                    ))
                  )}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}