import { Link } from "react-router-dom";
import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";

const Navbar = () => {
  const { token, logout } = useContext(AuthContext);

  return (
    <nav className="flex justify-between items-center px-10 py-4 backdrop-blur-lg bg-white/10 shadow-lg">
      <h1 className="text-2xl font-bold tracking-wide">
        E-Commerce
      </h1>

      <div className="space-x-6">
        {token && (
          <>
            <Link to="/products">Products</Link>
            <Link to="/orders">Orders</Link>
            <Link to="/create-product">Create Product</Link>
            <button
              onClick={logout}
              className="bg-red-500 px-4 py-1 rounded hover:bg-red-600"
            >
              Logout
            </button>
          </>
        )}

        {!token && (
          <>
            <Link to="/login">Login</Link>
            <Link to="/register">Register</Link>
            
          </>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
