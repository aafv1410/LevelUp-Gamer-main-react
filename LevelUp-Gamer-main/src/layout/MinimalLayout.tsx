import { Outlet, Link } from "react-router-dom";
import { Footer } from "../components/Footer";

export const MinimalLayout = () => {
  return (
    <>
      <nav className="navbar navbar-expand-lg navbar-dark bg-dark border-bottom border-secondary sticky-top">
        <div className="container">
          <Link to={"/"} className="navbar-brand d-flex align-items-center gap-2">
            <img src="/img/iconav.png" alt="Logo" width={80} height={50} className="brand-icon" />
            <span className="logo-text">LEVEL-UP <span className="text-accent">GAMER</span></span>
          </Link>
        </div>
      </nav>

      <main style={{ minHeight: "70vh" }}>
        <Outlet />
      </main>
      
      <Footer />
    </>
  );
};