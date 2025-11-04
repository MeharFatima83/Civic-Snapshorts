// src/component/Navbar.jsx
import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="bg-blue-600 text-white p-4 flex justify-between items-center">
      <h1 className="text-xl font-bold">Civic Snapshot</h1>
      <div className="space-x-4">
        <Link to="/">Home</Link>
        <Link to="/login">Login</Link>
        <Link to="/signup">Sign Up</Link>
        <Link to="/report">Report</Link>
        <Link to="/about">About</Link>
        <Link to="/admin-login">Admin</Link>
      </div>
    </nav>
  );
}

export default Navbar;
