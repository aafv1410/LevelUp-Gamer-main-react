import { useData, type Product } from "../../contexts/DataContext";
import { useCart } from "../../contexts/CartContext";

export const AdminReportsPage = () => {
  const { products } = useData();
  const { formatCLP } = useCart();

  const totalStock = products.reduce((acc: number, p: Product) => acc + p.stock, 0);
  const lowStockProducts = products.filter((p: Product) => p.stock < 20);

  return (
    <>
      <h1 className="display-6 fw-bold title mb-4">Reportes de Stock</h1>
      <p className="text-secondary mb-4">Resumen del inventario y actividad.</p>

      <div className="row g-4 mb-5">
        <div className="col-md-4">
          <div className="stat-card p-3 rounded-3 h-100">
            <span className="fs-1">📦</span>
            <h5 className="mb-1">Productos Únicos</h5>
            <p className="fs-3 fw-bold mb-0">{products.length}</p>
          </div>
        </div>
        <div className="col-md-4">
          <div className="stat-card p-3 rounded-3 h-100">
            <span className="fs-1">📈</span>
            <h5 className="mb-1">Stock Total</h5>
            <p className="fs-3 fw-bold mb-0">{totalStock}</p>
          </div>
        </div>
        <div className="col-md-4">
          <div className="stat-card p-3 rounded-3 h-100" style={{borderColor: '#dc3545'}}>
            <span className="fs-1">⚠️</span>
            <h5 className="mb-1">Bajo Stock (&lt;20)</h5>
            <p className="fs-3 fw-bold mb-0">{lowStockProducts.length}</p>
          </div>
        </div>
      </div>

      <h2 className="h4 mb-3">Productos con Bajo Stock</h2>
      <div className="table-responsive" style={{backgroundColor: "#111"}}>
        <table className="table table-dark table-hover align-middle">
          <thead>
            <tr>
              <th>ID</th>
              <th>Producto</th>
              <th>Categoría</th>
              <th>Stock Actual</th>
              <th>Precio</th>
            </tr>
          </thead>
          <tbody>
            {lowStockProducts.length === 0 && (
              <tr>
                <td colSpan={5} className="text-center">¡Todo bien! No hay productos con bajo stock.</td>
              </tr>
            )}
            {lowStockProducts.map((product: Product) => (
              <tr key={product.id}>
                <td>{product.id}</td>
                <td>{product.title}</td>
                <td>{product.category}</td>
                <td>
                  <span className="badge bg-danger">{product.stock}</span>
                </td>
                <td>{formatCLP(product.price)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
};