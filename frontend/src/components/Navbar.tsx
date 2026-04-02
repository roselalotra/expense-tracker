import { NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <nav className="bg-white shadow p-4 flex justify-between items-center">
      <div>
        <NavLink to="/" className="font-bold text-xl">
          SpendSmart
        </NavLink>
      </div>
      <div className="space-x-3">
        {user ? (
          <>
            <NavLink to="/dashboard" className="hover:underline">
              Dashboard
            </NavLink>
            <NavLink to="/transactions" className="hover:underline">
              Transactions
            </NavLink>
            <NavLink to="/budgets" className="hover:underline">
              Budgets
            </NavLink>
            <button onClick={handleLogout} className="text-red-600">
              Logout
            </button>
          </>
        ) : (
          <>
            <NavLink to="/login" className="hover:underline">
              Login
            </NavLink>
            <NavLink to="/register" className="hover:underline">
              Register
            </NavLink>
          </>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
