import { Route, Routes } from "react-router-dom";
import { Layout } from "./layout/Layout";
import { MinimalLayout } from "./layout/MinimalLayout";
import { Index } from "./pages/Index";
import { Products } from "./pages/Products";
import { Contact } from "./pages/Blog";
import { NotFound } from "./pages/NotFound";
import { Register } from './pages/Register';
import { Reviews } from './pages/Reviews';
import { Carrito } from './pages/Carrito';
import { ProfilePage } from './pages/ProfilePage';
import { OrdersPage } from './pages/OrdersPage';
import { CheckoutPage } from './pages/CheckoutPage'; 
import { OrderSummaryPage } from './pages/OrderSummaryPage';
import { LoginPage } from './pages/LoginPage';
import { AdminLayout } from './layout/AdminLayout'; 
import { ProtectedRoute } from './components/ProtectedRoute';
import { AdminReportsPage } from './pages/admin/AdminReportsPage'; 
import { AdminOrdersPage } from './pages/admin/AdminOrdersPage';
import { AdminProductsPage } from './pages/admin/AdminProductsPage';
import { AdminUsersPage } from './pages/admin/AdminUsersPage';
import { AdminBlogsPage } from './pages/admin/AdminBlogsPage';


function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Index />} />
        <Route path="/products" element={<Products />} />
        <Route path="/contacto" element={<Contact />} />
        <Route path="/register" element={<Register />} />
        <Route path="/resenas" element={<Reviews />} />
        <Route path="/carrito" element={<Carrito />} />
        <Route path="/profile" element={<ProfilePage />} />
        <Route path="/orders" element={<OrdersPage />} />
        <Route path="/checkout" element={<CheckoutPage />} /> 
        <Route path="/404" element={<NotFound />} />
      </Route>

      <Route element={<MinimalLayout />}>
        <Route path="/order-status" element={<OrderSummaryPage />} />
      </Route>

      <Route path="/login" element={<LoginPage />} /> 
      <Route 
        path="/admin" 
        element={
          <ProtectedRoute>
            <AdminLayout />
          </ProtectedRoute>
        }
      >
        <Route index element={<AdminOrdersPage />} /> 
        <Route path="reports" element={<AdminReportsPage />} /> 
        <Route path="products" element={<AdminProductsPage />} /> 
        <Route path="users" element={<AdminUsersPage />} /> 
        <Route path="blogs" element={<AdminBlogsPage />} /> 
      </Route>
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}

export default App;