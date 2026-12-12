import { useState } from "react";
import "./App.css";

function App() {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [touched, setTouched] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const errors = {
    fullName: !formData.fullName.trim()
      ? "Full name is required"
      : "",

    email: !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)
      ? "Please enter a valid email address"
      : "",

    password: formData.password.length < 8
      ? "Password must be at least 8 characters"
      : "",

    confirmPassword:
      !formData.confirmPassword
        ? "Please confirm your password"
        : formData.confirmPassword !== formData.password
        ? "Passwords do not match"
        : "",
  };

  const isValid = Object.values(errors).every(
    (error) => error === ""
  );

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    setSubmitted(false);
  };

  const handleBlur = (e) => {
    const { name } = e.target;

    setTouched((prev) => ({
      ...prev,
      [name]: true,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!isValid) return;

    setSubmitted(true);

    setFormData({
      fullName: "",
      email: "",
      password: "",
      confirmPassword: "",
    });

    setTouched({});
  };

  return (
    <div className="page">
      <div className="form-container">
        <h1>Create Account</h1>

        <p className="subtitle">
          Register yourself to get started.
        </p>

        <form onSubmit={handleSubmit} noValidate>
          <div className="form-group">
            <label>Full Name</label>
            <input
              type="text"
              name="fullName"
              placeholder="Enter your full name"
              value={formData.fullName}
              onChange={handleChange}
              onBlur={handleBlur}
            />
            {touched.fullName && errors.fullName && (
              <small className="error">{errors.fullName}</small>
            )}
          </div>

          <div className="form-group">
            <label>Email Address</label>
            <input
              type="email"
              name="email"
              placeholder="Enter your email"
              value={formData.email}
              onChange={handleChange}
              onBlur={handleBlur}
            />
            {touched.email && errors.email && (
              <small className="error">{errors.email}</small>
            )}
          </div>

          <div className="form-group">
            <label>Password</label>
            <input
              type="password"
              name="password"
              placeholder="Create a password"
              value={formData.password}
              onChange={handleChange}
              onBlur={handleBlur}
            />
            {touched.password && errors.password && (
              <small className="error">{errors.password}</small>
            )}
          </div>

          <div className="form-group">
            <label>Confirm Password</label>
            <input
              type="password"
              name="confirmPassword"
              placeholder="Confirm your password"
              value={formData.confirmPassword}
              onChange={handleChange}
              onBlur={handleBlur}
            />
            {touched.confirmPassword && errors.confirmPassword && (
              <small className="error">
                {errors.confirmPassword}
              </small>
            )}
          </div>

          <button type="submit" disabled={!isValid}>
            Create Account
          </button>

          {submitted && (
            <p className="success">
              Account created successfully!
            </p>
          )}
        </form>
      </div>
    </div>
  );
}

export default App;