import { Navigate, Link } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";
import { useData, type Order, type OrderStatus } from "../contexts/DataContext"; 
import { useCart } from "../contexts/CartContext";
import { OrderDetailModal } from "../components/OrderDetailModal"; 

const getStatusBadge = (status: OrderStatus) => {
  switch (status) {
    case 'Procesando': return 'bg-primary';
    case 'En Camino': return 'bg-info text-dark';
    case 'Completado': return 'bg-success';
    case 'Cancelado': return 'bg-danger';
    default: return 'bg-secondary';
  }
};

export const OrdersPage = () => {
  const { currentUser } = useAuth();
  const { orders } = useData();
  const { formatCLP } = useCart();

  
  if (!currentUser) {
    return <Navigate to="/login" replace />;
  }

  const myOrders = orders.filter(order => order.userEmail === currentUser.email);

  return (
    <>
      <main className="container py-5">
        <h1 className="display-6 fw-bold title mb-1">Mis Compras y Boletas</h1>
        <p className="lead text-secondary mb-4">Aquí puedes ver el historial de tus pedidos.</p>

        {myOrders.length === 0 ? (
          <div className="text-center glass-card p-5 rounded-4 border-neon">
            <h2 className="h4 text-accent">Aún no tienes compras</h2>
            <p className="text-secondary">Tu historial de compras aparecerá aquí.</p>
            <Link to="/products" className="btn btn-accent mt-3">
              Ir al Catálogo
            </Link>
          </div>
        ) : (
          <div className="table-responsive" style={{backgroundColor: "#111"}}>
            <table className="table table-dark table-hover align-middle">
              <thead>
                <tr>
                  <th>Orden #</th>
                  <th>Fecha</th>
                  <th>Estado</th>
                  <th>Total</th>
                  <th>Acciones</th>
                </tr>
              </thead>
              <tbody>
                {myOrders.map((order: Order) => (
                  <tr key={order.id}>
                    <td className="fw-bold text-accent">{order.id}</td>
                    <td>{order.date}</td>
                    <td>
                      <span className={`badge ${getStatusBadge(order.status)}`}>
                        {order.status}
                      </span>
                    </td>
                    <td>{formatCLP(order.totalAmount)}</td>
                    <td>
                      <button 
                        className="btn btn-ghost btn-sm"
                        data-bs-toggle="modal"
                        data-bs-target={`#modal-order-${order.id}`}
                      >
                        Ver Detalle
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </main>

      {myOrders.map((order: Order) => (
        <OrderDetailModal 
          key={order.id} 
          order={order} 
          modalId={`modal-order-${order.id}`} 
        />
      ))}
    </>
  );
};