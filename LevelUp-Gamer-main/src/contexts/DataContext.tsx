import { createContext, useContext, useState, useEffect, type ReactNode } from "react";
import { products as initialProducts, type Product } from "../data/products";
import { type CartItem } from "./CartContext"; 

export type { Product };

const PRODUCTS_KEY = 'app_products';
const USERS_KEY = 'app_users';
const BLOGS_KEY = 'app_blogs';
const ORDERS_KEY = 'app_orders';
const REVIEWS_KEY = 'app_reviews';


const initialBlogs: Blog[] = [
    { id: 1, title: "Lanzamiento de la nueva Xbox Series Z", summary: "Microsoft sorprende...", image: "img/xboxz.jpg", modalId: "modalNoticia1", content: "La nueva Xbox Series Z trae..." },
    { id: 2, title: "The Last of Us 3 anunciado oficialmente", summary: "Naughty Dog confirma...", image: "img/lou3.jpg", modalId: "modalNoticia2", content: "Naughty Dog ha confirmado..." },
    { id: 3, title: "eSports: Chile en la final mundial", summary: "Un equipo chileno llega...", image: "img/lolchile.jpg", modalId: "modalNoticia3", content: "El equipo chileno 'Condor Gaming'..." },
    { id: 4, title: "Cómo optimizar tu PC para juegos", summary: "Tips para mejorar...", image: "img/optimizar.jpg", modalId: "modalGuia1", content: "Recomendamos mantener tus drivers..." },
    { id: 5, title: "Los mejores juegos cooperativos 2025", summary: "Descubre títulos ideales...", image: "img/cooperativo.jpg", modalId: "modalGuia2", content: "Algunos de los mejores..." },
    { id: 6, title: "Guía para elegir tu silla gamer", summary: "Qué aspectos considerar...", image: "img/guia_silla.jpg", modalId: "modalGuia3", content: "Para elegir la mejor silla gamer..." },
];
const initialUsers: User[] = [
  { id: 1, email: "admin@duoc.cl", role: "admin", password: "admin", nombre: "Admin", apellidos: "LevelUp", run: "1-9", direccion: "Adminstración" },
  { id: 2, email: "cliente@gmail.com", role: "client", password: "admin", nombre: "Cliente", apellidos: "Prueba", run: "2-7", direccion: "Calle Falsa 123" },
];
const initialReviews: Review[] = []; 

function getStoredData<T>(key: string, defaultValue: T): T {
  try {
    const storedData = localStorage.getItem(key);
    return storedData ? JSON.parse(storedData) : defaultValue;
  } catch (error) {
    console.error(`Error al leer ${key} de localStorage`, error);
    return defaultValue;
  }
}


export type User = {
  id: number;
  email: string;
  role: 'admin' | 'client';
  password: string;
  nombre: string;
  apellidos: string;
  run: string;
  direccion: string;
};
export type Blog = {
  id: number;
  title: string;
  summary: string;
  content: string;
  image: string;
  modalId: string;
};
export type NewProduct = Omit<Product, 'id'>;
export type NewBlog = Omit<Blog, 'id' | 'modalId'>; 
export type NewUser = Omit<User, 'id' | 'role'>;
type RegisterResult = {
  success: boolean;
  message: string | null;
};
export type OrderStatus = 'Procesando' | 'En Camino' | 'Completado' | 'Cancelado';
export type ShippingDetails = {
  firstName: string;
  lastName: string;
  email: string;
  address: string;
  region: string;
  city: string;
};
export type Order = {
  id: string; 
  userEmail: string; 
  date: string;
  status: OrderStatus;
  cartItems: CartItem[]; 
  shippingDetails: ShippingDetails;
  totalAmount: number;
};

export type Review = {
  id: number;
  name: string;
  product: string;
  rating: number; // 1-5
  comment: string;
};
export type NewReview = Omit<Review, 'id'>;

type DataContextType = {
  products: Product[];
  users: User[];
  blogs: Blog[];
  orders: Order[];
  reviews: Review[]; 
  // Productos
  addProduct: (product: NewProduct) => void;
  updateProduct: (id: number, updatedProduct: Product) => void;
  deleteProduct: (id: number) => void;
  // Usuarios
  updateUserRole: (id: number, role: User['role']) => void;
  registerUser: (newUser: NewUser) => RegisterResult;
  updateUserProfile: (userId: number, data: Partial<User>) => void;
  // Blogs
  addBlog: (blog: NewBlog) => void;
  updateBlog: (id: number, updatedBlog: Blog) => void;
  deleteBlog: (id: number) => void;
  // Órdenes
  addOrder: (orderData: Omit<Order, 'id' | 'date' | 'status'>) => void; 
  updateOrderStatus: (orderId: string, status: OrderStatus) => void;
  // Reseñas
  addReview: (review: NewReview) => void;
};

const DataContext = createContext<DataContextType | null>(null);

export function DataProvider({ children }: { children: ReactNode }) {
  
  const [products, setProducts] = useState<Product[]>(() => getStoredData(PRODUCTS_KEY, initialProducts));
  const [users, setUsers] = useState<User[]>(() => getStoredData(USERS_KEY, initialUsers));
  const [blogs, setBlogs] = useState<Blog[]>(() => getStoredData(BLOGS_KEY, initialBlogs));
  const [orders, setOrders] = useState<Order[]>(() => getStoredData(ORDERS_KEY, [])); 
  const [reviews, setReviews] = useState<Review[]>(() => getStoredData(REVIEWS_KEY, initialReviews));

  // --- useEffects para guardar en localStorage ---
  useEffect(() => { localStorage.setItem(PRODUCTS_KEY, JSON.stringify(products)); }, [products]);
  useEffect(() => { localStorage.setItem(USERS_KEY, JSON.stringify(users)); }, [users]);
  useEffect(() => { localStorage.setItem(BLOGS_KEY, JSON.stringify(blogs)); }, [blogs]);
  useEffect(() => { localStorage.setItem(ORDERS_KEY, JSON.stringify(orders)); }, [orders]); 
  useEffect(() => { localStorage.setItem(REVIEWS_KEY, JSON.stringify(reviews)); }, [reviews]);

  

  const addProduct = (product: NewProduct) => { const newId = Date.now(); setProducts((prev: Product[]) => [...prev, { ...product, id: newId }]); };
  const updateProduct = (id: number, updatedProduct: Product) => { setProducts((prev: Product[]) => prev.map(p => (p.id === id ? updatedProduct : p))); };
  const deleteProduct = (id: number) => { setProducts((prev: Product[]) => prev.filter(p => p.id !== id)); };
  const updateUserRole = (id: number, role: User['role']) => { setUsers((prev: User[]) => prev.map(u => (u.id === id ? { ...u, role } : u))); };
  const updateUserProfile = (userId: number, data: Partial<User>) => { setUsers((prevUsers: User[]) => prevUsers.map(u => (u.id === userId ? { ...u, ...data } : u))); };
  const registerUser = (newUser: NewUser): RegisterResult => { const userExists = users.find(u => u.email === newUser.email); if (userExists) { return { success: false, message: "Este correo electrónico ya está registrado." }; } const userToSave: User = { id: Date.now(), ...newUser, role: 'client' }; setUsers((prev: User[]) => [...prev, userToSave]); return { success: true, message: null }; };
  const addBlog = (blog: NewBlog) => { const newId = Date.now(); const newModalId = `modalBlog${newId}`; setBlogs((prev: Blog[]) => [...prev, { ...blog, id: newId, modalId: newModalId }]); };
  const updateBlog = (id: number, updatedBlog: Blog) => { setBlogs((prev: Blog[]) => prev.map(b => (b.id === id ? updatedBlog : b))); };
  const deleteBlog = (id: number) => { setBlogs((prev: Blog[]) => prev.filter(b => b.id !== id)); };
  const addOrder = (orderData: Omit<Order, 'id' | 'date' | 'status'>) => { setProducts(currentProducts => { const updatedProducts = [...currentProducts]; for (const item of orderData.cartItems) { const productIndex = updatedProducts.findIndex(p => p.id === item.id); if (productIndex !== -1) { const newStock = updatedProducts[productIndex].stock - item.qty; updatedProducts[productIndex].stock = Math.max(0, newStock); } } return updatedProducts; }); const newOrder: Order = { ...orderData, id: 'nro-' + Date.now().toString().slice(-6), date: new Date().toISOString().split('T')[0], status: 'Procesando' }; setOrders((prevOrders: Order[]) => [newOrder, ...prevOrders]); };
  const updateOrderStatus = (orderId: string, status: OrderStatus) => { setOrders((prevOrders: Order[]) => prevOrders.map(o => (o.id === orderId ? { ...o, status } : o))); };
  
  //funcion de añadir la reseña
  const addReview = (review: NewReview) => {
    const newReview: Review = {
      ...review,
      id: Date.now()
    };

    setReviews((prev: Review[]) => [newReview, ...prev]);
  };

  return (
    <DataContext.Provider
      value={{
        products,
        users,
        blogs,
        orders, 
        reviews,
        addProduct,
        updateProduct,
        deleteProduct,
        updateUserRole,
        registerUser, 
        updateUserProfile,
        addBlog,
        updateBlog,
        deleteBlog,
        addOrder,
        updateOrderStatus,
        addReview
      }}
    >
      {children}
    </DataContext.Provider>
  );
}

// eslint-disable-next-line react-refresh/only-export-components
export const useData = () => {
  const ctx = useContext(DataContext);
  if (!ctx) throw new Error("useData debe usarse dentro de <DataProvider>");
  return ctx;
};