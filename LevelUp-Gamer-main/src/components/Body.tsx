import { Link } from "react-router-dom";
import { useData, type Product } from "../contexts/DataContext";
import { useCart } from "../contexts/CartContext";
import { ProductDetailModal } from "../components/ProductDetailModal"; 

//Creamos un componente reutilizable para las tarjetas 
const FeaturedCard = ({ product }: { product: Product | undefined }) => {
  const { formatCLP, addToCart, items } = useCart();

  if (!product) return null; 

  //Lógica de stock y modal
  const itemInCart = items.find(it => it.id === product.id);
  const qtyInCart = itemInCart ? itemInCart.qty : 0;
  const stockAvailable = product.stock;
  const canAddMore = qtyInCart < stockAvailable;
  const modalId = `pmodal-feat-${product.id}`; 

  return (
    <div className="col-md-4">
      <div className="card h-100 text-center">
        <img src={product.imgSource} className="card-img-top p-4" alt={product.title}/>
        <div className="card-body d-flex flex-column">
          <h5 className="card-title">{product.title}</h5>
          <p className="card-text">{product.description.split('.')[0]}.</p>
          <p className="fw-bold text-accent mb-1">{formatCLP(product.price)}</p>
          
          <p className={`stock-text mb-3 ${product.stock === 0 ? 'text-danger fw-bold' : ''}`}>
            {product.stock > 20 ? 'Stock Disponible' : 
             product.stock > 0 ? `¡Últimas unidades! (${product.stock})` : 
             'Agotado'}
          </p>

          <div className="mt-auto d-flex gap-2">
            <button 
              className="btn btn-ghost flex-fill"
              data-bs-toggle="modal"
              data-bs-target={`#${modalId}`}
            >
              Ver detalle
            </button>
            <button
              className={`btn ${canAddMore ? 'btn-accent' : 'btn-secondary'} flex-fill`}
              type="button"
              onClick={() => addToCart(product)}
              disabled={!canAddMore}
            >
              {stockAvailable === 0 ? 'Agotado' : !canAddMore ? 'Stock Límite' : 'Añadir al carrito'}
            </button>
          </div>
        </div>
      </div>
      
      <ProductDetailModal product={product} modalId={modalId} />
    </div>
  );
};


export const Body = () => {
  const { products } = useData();

  // Buscamos los productos
  const featProduct1 = products.find(p => p.id === 8); 
  const featProduct2 = products.find(p => p.id === 9); 
  const featProduct3 = products.find(p => p.id === 6); 

  return (
    <>
      <header className="hero container py-5">
      </header>

      <section className="container py-5">
        <h2 className="h3 mb-4">¡ Productos Destacados !</h2>
        <div className="row g-4">
          <FeaturedCard product={featProduct1} />
          <FeaturedCard product={featProduct2} />
          <FeaturedCard product={featProduct3} />
        </div>
      </section>

      <div className="d-flex justify-content-center">
        <Link to={"/products"} className="btn btn-ghost">Ver Catálogo Completo</Link>
      </div>
    </>
  )
}