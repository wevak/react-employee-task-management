import { Link, Outlet, useLocation, useNavigate } from "react-router";

function AdminLayout() {
    const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  }

  const isActive = (path) => {
    return location.pathname.includes(path);
  };

  return (
    <div className="container-fluid p-0">
      <div className="row g-0">
        
        <nav className="col-md-3 col-lg-2 bg-dark sidebar">
          <div className="position-sticky pt-3">
            <h5 className="text-white px-3 mb-4">Admin Panel</h5>
            <ul className="nav flex-column list-group list-group-flush">
              <li className={`nav-item ${isActive("/dashboard") && "bg-primary"}`}>
                <Link to="/admin/dashboard" className="nav-link text-white opacity-75 hover-opacity-100">
                  Dashboard
                </Link>
              </li>
              <li className={`nav-item ${isActive("/categories") && "bg-primary"}`}>
                <Link to="/admin/categories" className="nav-link text-white opacity-75 hover-opacity-100">
                  Categories
                </Link>
              </li>
              <li className={`nav-item ${isActive("/products") && "bg-primary"}`}>
                <Link to="/admin/products" className="nav-link text-white opacity-75 hover-opacity-100">
                  Products
                </Link>
              </li>
            </ul>
            
            <div className="mt-5 px-3">
              <button onClick={handleLogout} className="btn btn-outline-danger btn-sm w-100">Logout</button>
            </div>
          </div>
        </nav>

        <main className="col-md-9 ms-sm-auto col-lg-10 px-md-4 main-content">
          <Outlet />
        </main>

      </div>
    </div>
  );
}

export default AdminLayout;