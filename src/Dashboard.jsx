import { useNavigate, Navigate } from "react-router-dom";

export default function Dashboard() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("currentUser") || "null");

  if (!user) return <Navigate to="/login" replace />;

  const logout = () => {
    localStorage.removeItem("currentUser");
    navigate("/login");
  };

  return (
    <div className="dashboard">
      <h1>Welcome, {user.name}</h1>
      <p>{user.email}</p>
      <button className="login-btn logout-btn" onClick={logout}>Log Out</button>
    </div>
  );
}
