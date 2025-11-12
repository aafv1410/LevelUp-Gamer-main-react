import { useCart, type CartItem } from "../contexts/CartContext";
import { type Order } from "../contexts/DataContext";

type Props = {
  order: Order;
  modalId: string;
};

export const OrderDetailModal = ({ order, modalId }: Props) => {
  const { formatCLP } = useCart();
  
  const { id, shippingDetails, cartItems, totalAmount } = order;

  return (
    <div className="modal fade" id={modalId} tabIndex={-1} aria-labelledby={`${modalId}-label`}>
      <div className="modal-dialog modal-lg modal-dialog-centered">
        <div className="modal-content glass-card border-neon">
          
          <div className="modal-header border-0">
            <h1 className="h5 modal-title text-light" id={`${modalId}-label`}>
              Detalle del Pedido: {id}
            </h1>
            <button 
              type="button" 
              className="btn-close btn-close-white" 
              data-bs-dismiss="modal" 
              aria-label="Close"
            ></button>
          </div>

          <div className="modal-body text-light">
            <h5 className="mb-3">Información de la compra</h5>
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
          
          <div className="modal-footer border-0">
            <button type="button" className="btn btn-ghost" data-bs-dismiss="modal">Cerrar</button>
          </div>
        </div>
      </div>
    </div>
  );
};