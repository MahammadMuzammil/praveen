import { useNavigate } from "react-router-dom";

export default function Welcome() {
  const navigate = useNavigate();
  return (
    <div style={{ padding: "24px", marginTop: "auto", marginBottom: "80px" }}>
      <h1 className="title">Welcome to PopX</h1>
      <p className="subtitle">
        Lorem ipsum dolor sit amet, consectetur adipiscing elit,
      </p>
      <button className="btn btn-primary" onClick={() => navigate("/signup")}>
        Create Account
      </button>
      <button
        className="btn btn-secondary"
        style={{ marginTop: "12px" }}
        onClick={() => navigate("/login")}
      >
        Already Registered? Login
      </button>
    </div>
  );
}
