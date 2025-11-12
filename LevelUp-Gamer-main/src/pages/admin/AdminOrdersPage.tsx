import { useState, useRef, useEffect } from "react";
import { useData, type Order, type OrderStatus } from "../../contexts/DataContext";
import { useCart } from "../../contexts/CartContext";
import { Modal } from "bootstrap";

const getStatusBadge = (status: OrderStatus) => {
  switch (status) {
    case 'Procesando': return 'bg-primary';
    case 'En Camino': return 'bg-info text-dark';
    case 'Completado': return 'bg-success';
    case 'Cancelado': return 'bg-danger';
    default: return 'bg-secondary';
  }
};
const ALL_STATUSES: OrderStatus[] = ['Procesando', 'En Camino', 'Completado', 'Cancelado'];

export const AdminOrdersPage = () => {
  const { orders, updateOrderStatus } = useData();
  const { formatCLP } = useCart();

  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);
  const [newStatus, setNewStatus] = useState<OrderStatus>('Procesando');
  const modalRef = useRef<HTMLDivElement>(null);
  const bsModal = useRef<Modal | null>(null);

  useEffect(() => {
    if (modalRef.current) {
      bsModal.current = new Modal(modalRef.current);
    }
  }, []);

  const handleShowModal = (order: Order) => {
    setSelectedOrder(order);
    setNewStatus(order.status); 
    bsModal.current?.show();
  };

  const handleUpdateStatus = () => {
    if (selectedOrder) {
      updateOrderStatus(selectedOrder.id, newStatus);
    }
    bsModal.current?.hide();
  };

  return (
    <>
      <header className="mb-4">
        <h1 className="display-6 fw-bold title mb-0">Gestión de Órdenes</h1>
        <p className="text-secondary mb-0">Gestiona y actualiza el estado de todas las compras.</p>
      </header>

      <div className="table-responsive" style={{backgroundColor: "#111"}}>
        <table className="table table-dark table-hover align-middle">
          <thead>
            <tr>
              <th>Orden #</th> <th>Fecha</th> <th>Cliente (Email)</th>
              <th>Total</th> <th>Estado</th> <th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {orders.length === 0 && (
              <tr>
                <td colSpan={6} className="text-center">No hay órdenes para mostrar.</td>
              </tr>
            )}
            {orders.map((order) => (
              <tr key={order.id}>
                <td className="fw-bold text-accent">{order.id}</td>
                <td>{order.date}</td>
                <td>{order.userEmail}</td>
                <td>{formatCLP(order.totalAmount)}</td>
                <td>
                  <span className={`badge ${getStatusBadge(order.status)}`}>
                    {order.status}
                  </span>
                </td>
                <td>
                  <button 
                    className="btn btn-ghost btn-sm"
                    onClick={() => handleShowModal(order)}
                  >
                    Gestionar
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="modal fade" id="statusModal" ref={modalRef} tabIndex={-1}>
        <div className="modal-dialog modal-dialog-centered">
          <div className="modal-content glass-card border-neon">
            <div className="modal-header border-0">
              <h1 className="h5 modal-title text-light">
                Actualizar Orden
              </h1>
              <button type="button" className="btn-close btn-close-white" data-bs-dismiss="modal" aria-label="Close"></button>
            </div>
            
            <div className="modal-body text-light"> 
              {selectedOrder && (
                <>
                  <p><strong>Orden ID:</strong> {selectedOrder.id}</p>
                  <p><strong>Cliente:</strong> {selectedOrder.userEmail}</p>
                  <p><strong>Total:</strong> {formatCLP(selectedOrder.totalAmount)}</p>
                  
                  <hr className="border-secondary"/>

                  <label htmlFor="statusSelect" className="form-label">
                    Actualizar Estado de la Orden
                  </label>
                  <select 
                    id="statusSelect" 
                    className="form-select bg-dark text-white border-secondary"
                    value={newStatus}
                    onChange={(e) => setNewStatus(e.target.value as OrderStatus)}
                  >
                    {ALL_STATUSES.map(status => (
                      <option key={status} value={status}>{status}</option>
                    ))}
                  </select>
                </>
              )}
            </div>
            
            <div className="modal-footer border-0">
              <button type="button" className="btn btn-ghost" data-bs-dismiss="modal">Cancelar</button>
              <button type="button" className="btn btn-accent" onClick={handleUpdateStatus}>
                Actualizar
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};