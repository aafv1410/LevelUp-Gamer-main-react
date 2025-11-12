import { useCart } from "../contexts/CartContext";
import { type Product } from "../contexts/DataContext";

type Props = {
  product: Product;
  modalId: string; 
};

export const ProductDetailModal = ({ product, modalId }: Props) => {
  const { formatCLP, addToCart, items } = useCart();

  // Misma lógica de stock que usamos en la página del catálogo
  const itemInCart = items.find(it => it.id === product.id);
  const qtyInCart = itemInCart ? itemInCart.qty : 0;
  const stockAvailable = product.stock;
  const canAddMore = qtyInCart < stockAvailable;

  return (
    // Asignamos un id unico
    <div className="modal fade" id={modalId} tabIndex={-1} aria-labelledby={`${modalId}-label`}>
      <div className="modal-dialog modal-lg modal-dialog-centered">
        <div className="modal-content glass-card border-neon">
          
          <div className="modal-header border-0">
            <h1 className="h5 modal-title text-light" id={`${modalId}-label`}>
              {product.title}
            </h1>
            <button 
              type="button" 
              className="btn-close btn-close-white" 
              data-bs-dismiss="modal" 
              aria-label="Close"
            ></button>
          </div>

          <div className="modal-body text-light">
            <div className="row g-4">
              <div className="col-md-6 text-center">
                <img src={product.imgSource} className="img-fluid rounded-3" alt={product.title} />
              </div>

              <div className="col-md-6 d-flex flex-column">
                <h3 className="text-accent fw-bold">{formatCLP(product.price)}</h3>
                
                <p className={`fw-bold ${product.stock === 0 ? 'text-danger' : 'text-success'}`}>
                  {product.stock > 20 ? 'Stock Disponible' : 
                   product.stock > 0 ? `¡Últimas unidades! (${product.stock})` : 
                   'Agotado'}
                </p>
                
                <p className="text-secondary">{product.description}</p>
                
                <div className="mt-auto d-grid gap-2">
                  <button
                    className={`btn ${canAddMore ? 'btn-accent' : 'btn-secondary'}`}
                    type="button"
                    onClick={() => addToCart(product)}
                    disabled={!canAddMore}
                  >
                    {stockAvailable === 0 ? 'Agotado' : !canAddMore ? 'Stock Límite' : 'Añadir al carrito'}
                  </button>
                  <button 
                    type="button" 
                    className="btn btn-ghost" 
                    data-bs-dismiss="modal"
                  >
                    Seguir comprando
                  </button>
                </div>
              </div>
            </div>
          </div>
          
        </div>
      </div>
    </div>
  );
};