import { useEffect, useRef } from "react";
import { useLocation, Link, Navigate } from "react-router-dom";
import { useCart, type CartItem } from "../contexts/CartContext";
import { useData, type ShippingDetails } from "../contexts/DataContext";
import { useAuth } from "../contexts/AuthContext";

type LocationState = {
  status: 'success';
  orderId: string;
  shippingDetails: ShippingDetails;
  cartItems: CartItem[];
  totalAmount: number;
};

export const OrderSummaryPage = () => {
  const location = useLocation();
  const { clearCart, formatCLP } = useCart();
  const { addOrder } = useData(); 
  const { currentUser } = useAuth(); 
  
  const state = location.state as LocationState | null;


  const hasProcessed = useRef(false);

  if (!state) {
    return <Navigate to="/" replace />;
  }
  
  const { orderId, shippingDetails, cartItems, totalAmount } = state;

  useEffect(() => {
    
  
    if (state && currentUser && !hasProcessed.current) {
      
      addOrder({
        userEmail: currentUser.email, 
        cartItems: cartItems,
        shippingDetails: shippingDetails,
        totalAmount: totalAmount
      });

      clearCart();
      
      hasProcessed.current = true;
    }
  }, [state, currentUser, addOrder, clearCart, cartItems, shippingDetails, totalAmount]); 

  return (
    <main className="container py-5" style={{ maxWidth: 960 }}>
      <div className="glass-card p-4 p-md-5 rounded-4 border-neon">
        
        <div className="text-center p-3 mb-4 rounded" style={{backgroundColor: '#198754'}}>
          <h2 className="h4 text-white mb-0">✅ ¡Pago Realizado con Éxito!</h2>
          <p className="text-white-50 mb-0">Tu pedido {orderId} está en preparación.</p>
        </div>

        <h5 className="mb-3">Detalle de la compra</h5>
        <Link to="/" className="btn btn-ghost w-100 mb-4">Volver al Inicio</Link>

        <div className="row g-3 mb-4">
          <div className="col-md-4">
            <h6 className="text-secondary mb-0">Nombre</h6>
            <span>{shippingDetails.firstName} {shippingDetails.lastName}</span>
          </div>
          <div className="col-md-8">
            <h6 className="text-secondary mb-0">Correo</h6>
            <span>{shippingDetails.email}</span>
          </div>
          <div className="col-md-4">
            <h6 className="text-secondary mb-0">Dirección</h6>
            <span>{shippingDetails.address}</span>
          </div>
          <div className="col-md-4">
            <h6 className="text-secondary mb-0">Región</h6>
            <span>{shippingDetails.region}</span>
          </div>
          <div className="col-md-4">
            <h6 className="text-secondary mb-0">Comuna</h6>
            <span>{shippingDetails.city}</span>
          </div>
        </div>

        <div className="table-responsive" style={{backgroundColor: "#111"}}>
          <table className="table table-dark align-middle">
            <thead>
              <tr>
                <th>Imagen</th>
                <th>Nombre</th>
                <th>Precio</th>
                <th>Cantidad</th>
                <th className="text-end">Subtotal</th>
              </tr>
            </thead>
            <tbody>
              {cartItems.map((item: CartItem) => (
                <tr key={item.id}>
                  <td>
                    <img src={item.imgSource} alt={item.title} width="40" className="rounded" />
                  </td>
                  <td>{item.title}</td>
                  <td>{formatCLP(item.price)}</td>
                  <td>{item.qty}</td>
                  <td className="text-end">{formatCLP(item.price * item.qty)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="d-flex justify-content-end mt-3">
          <h4 className="mb-0">
            Total pagado: <span className="text-accent fw-bold">{formatCLP(totalAmount)}</span>
          </h4>
        </div>

      </div>
    </main>
  );
};