import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import AuthLayout from "./AuthLayout";
import { EyeIcon } from "./Login";

export default function Signup() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: "", email: "", password: "", confirm: "" });
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState({});

  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = "Full name is required";
    if (!form.email) e.email = "Email is required";
    else if (!/^\S+@\S+\.\S+$/.test(form.email)) e.email = "Enter a valid email";
    if (!form.password) e.password = "Password is required";
    else if (form.password.length < 6) e.password = "Minimum 6 characters";
    if (form.confirm !== form.password) e.confirm = "Passwords do not match";
    return e;
  };

  const handleSubmit = (ev) => {
    ev.preventDefault();
    const e = validate();
    setErrors(e);
    if (Object.keys(e).length) return;

    const users = JSON.parse(localStorage.getItem("users") || "[]");
    if (users.some((u) => u.email === form.email)) {
      setErrors({ email: "This email is already registered" });
      return;
    }
    users.push({ name: form.name, email: form.email, password: form.password });
    localStorage.setItem("users", JSON.stringify(users));
    navigate("/login");
  };

  return (
    <AuthLayout
      title="Sign Up"
      subtitle="Create your Afriva account"
      footer={<>Already have an account? <Link to="/login">Log in</Link></>}
    >
      <form onSubmit={handleSubmit} noValidate>
        <label htmlFor="name">Full Name</label>
        <input id="name" name="name" placeholder="Enter full name"
          className={errors.name ? "input-error" : ""}
          value={form.name} onChange={change} />
        {errors.name && <p className="error">{errors.name}</p>}

        <label htmlFor="email">Email</label>
        <input id="email" name="email" type="email" placeholder="Enter email"
          className={errors.email ? "input-error" : ""}
          value={form.email} onChange={change} />
        {errors.email && <p className="error">{errors.email}</p>}

        <label htmlFor="password">Password</label>
        <div className="password-wrap">
          <input id="password" name="password"
            type={showPassword ? "text" : "password"} placeholder="Enter password"
            className={errors.password ? "input-error" : ""}
            value={form.password} onChange={change} />
          <button type="button" className="eye-btn"
            onClick={() => setShowPassword(!showPassword)}>
            <EyeIcon open={showPassword} />
          </button>
        </div>
        {errors.password && <p className="error">{errors.password}</p>}

        <label htmlFor="confirm">Confirm Password</label>
        <input id="confirm" name="confirm" type="password" placeholder="Re-enter password"
          className={errors.confirm ? "input-error" : ""}
          value={form.confirm} onChange={change} />
        {errors.confirm && <p className="error">{errors.confirm}</p>}

        <button type="submit" className="login-btn" style={{ marginTop: 6 }}>
          Sign Up
        </button>
      </form>
    </AuthLayout>
  );
}
