import { NavLink } from "react-router-dom";

export default function NavBar() {
  return (
    <div className="navbar">
      <NavLink to="/" className={({ isActive }) => (isActive ? "active" : "")}>
        Welcome
      </NavLink>
      <NavLink to="/signup" className={({ isActive }) => (isActive ? "active" : "")}>
        Signup
      </NavLink>
      <NavLink to="/login" className={({ isActive }) => (isActive ? "active" : "")}>
        Login
      </NavLink>
      <NavLink to="/profile" className={({ isActive }) => (isActive ? "active" : "")}>
        Profile
      </NavLink>
    </div>
  );
}
