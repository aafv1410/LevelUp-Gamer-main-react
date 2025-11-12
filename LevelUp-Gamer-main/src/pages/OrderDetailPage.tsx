import { useParams, Navigate, Link } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";
import { useData } from "../contexts/DataContext";
import { useCart, type CartItem } from "../contexts/CartContext";

export const OrderDetailPage = () => {
  const { orderId } = useParams<{ orderId: string }>();

  const { currentUser } = useAuth();
  const { orders } = useData();
  const { formatCLP } = useCart();

  const order = orders.find(o => o.id === orderId);

  if (!currentUser) {
    return <Navigate to="/login" replace />;
  }
  if (!order) {
    return <Navigate to="/404" replace />;
  }
  if (order.userEmail !== currentUser.email) {
    return <Navigate to="/orders" replace />;
  }

  const { shippingDetails, cartItems, totalAmount } = order;

  return (
    <main className="container py-5" style={{ maxWidth: 960 }}>
      <div className="glass-card p-4 p-md-5 rounded-4 border-neon">
        
        <div className="text-center p-3 mb-4 rounded" style={{backgroundColor: '#1E90FF'}}>
          <h2 className="h4 text-white mb-0">Detalle del Pedido</h2>
          <p className="text-white-50 mb-0">Orden: {order.id}</p>
        </div>

        <h5 className="mb-3">Información de la compra</h5>

        <Link to="/orders" className="btn btn-ghost w-100 mb-4">Volver a Mis Compras</Link>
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