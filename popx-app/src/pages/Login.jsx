import { useNavigate } from "react-router-dom";
import { useState } from "react";

export default function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [pwd, setPwd] = useState("");

  const canLogin = email && pwd;

  const submit = (e) => {
    e.preventDefault();
    if (canLogin) navigate("/profile");
  };

  return (
    <div style={{ padding: "10px", paddingBottom: "100px" }}>
      <h1 className="title" style={{ paddingTop: "50px"}}>Sign in to your PopX account</h1>
      <p className="subtitle">
        Lorem ipsum dolor sit amet, consectetur adipiscing elit,
      </p>

      <form onSubmit={submit} style={{ marginTop: "24px" }}>
        {/* Email */}
        <div className="field">
          <label className="floating-label">
            Email Address
          </label>
          <input
            type="email"
            className="input"
            placeholder="Enter email address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>

        {/* Password */}
        <div className="field">
          <label className="floating-label">
            Password
          </label>
          <input
            type="password"
            className="input"
            placeholder="Enter password"
            value={pwd}
            onChange={(e) => setPwd(e.target.value)}
          />
        </div>

        {/* Button */}
        <button
          type="submit"
          className={`btn ${canLogin ? "btn-primary" : "btn-disabled"}`}
          style={{ marginTop: "16px" }}
          disabled={!canLogin}
        >
          Login
        </button>
      </form>
    </div>
  );
}
