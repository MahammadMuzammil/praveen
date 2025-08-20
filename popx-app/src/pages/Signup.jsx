import { useNavigate } from "react-router-dom";
import { useState } from "react";

export default function Signup() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    password: "",
    company: "",
    agency: "yes",
  });

  const handleChange = (field) => (e) =>
    setForm({ ...form, [field]: e.target.value });

  const submit = (e) => {
    e.preventDefault();
    navigate("/profile");
  };

  return (
    <div className="signup-container">
      <h1 className="title" style={{ paddingTop: "40px", lineHeight: "36px" }}>Create your PopX account</h1>

      <form onSubmit={submit} className="form">
        {/* Full Name */}
        <div className="input-group">
          <input
            required
            className="input"
            value={form.name}
            onChange={handleChange("name")}
          />
          <label className="floating-label">
            Full Name<span>*</span>
          </label>
        </div>

        {/* Phone */}
        <div className="input-group">
          <input
            required
            className="input"
            value={form.phone}
            onChange={handleChange("phone")}
          />
          <label className="floating-label">
            Phone number<span>*</span>
          </label>
        </div>

        {/* Email */}
        <div className="input-group">
          <input
            required
            className="input"
            value={form.email}
            onChange={handleChange("email")}
          />
          <label className="floating-label">
            Email address<span>*</span>
          </label>
        </div>

        {/* Password */}
        <div className="input-group">
          <input
            required
            type="password"
            className="input"
            value={form.password}
            onChange={handleChange("password")}
          />
          <label className="floating-label">
            Password<span>*</span>
          </label>
        </div>

        {/* Company */}
        <div className="input-group">
          <input
            className="input"
            value={form.company}
            onChange={handleChange("company")}
          />
          <label className="floating-label">Company name</label>
        </div>

        {/* Radio */}
        {/* Radio */}
<div className="radio-group">
  <p className="label">
    Are you an Agency?<span>*</span>
  </p>
  <div className="radio-options">
    <label>
      <input
        type="radio"
        style={{ accentColor: "#642AF5" }}
        value="yes"
        checked={form.agency === "yes"}
        onChange={handleChange("agency")}
      />
      Yes
    </label>

    <label>
      <input
        type="radio"
        style={{ accentColor: "#642AF5" }}
        value="no"
        checked={form.agency === "no"}
        onChange={handleChange("agency")}
      />
      No
    </label>
  </div>
</div>


        {/* Button fixed bottom */}
        <div className="form-footer">
          <button className="btn btn-primary">Create Account</button>
        </div>
      </form>
    </div>
  );
}
