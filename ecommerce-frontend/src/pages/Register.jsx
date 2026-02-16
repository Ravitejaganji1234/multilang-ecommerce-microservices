import { useState } from "react";
import { registerUser } from "../api/userApi";
import { useNavigate } from "react-router-dom";

const Register = () => {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [error, setError] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (form.password !== form.confirmPassword) {
      setError("Passwords do not match");
      return;
    }

    try {
      await registerUser({
        name: form.name,
        email: form.email,
        password: form.password,
      });

      alert("Registration successful. Please login.");
      navigate("/login");
    } catch (err) {
      setError(
        err.response?.data?.message || "Registration failed"
      );
    }
  };

  return (
    <div className="flex justify-center items-center min-h-[70vh]">
      <form
        onSubmit={handleSubmit}
        className="bg-white/5 backdrop-blur-xl p-10 rounded-2xl shadow-2xl w-full max-w-md border border-white/10"
      >
        <h2 className="text-3xl font-semibold mb-8 text-center text-indigo-400">
          Register
        </h2>

        {error && (
          <div className="bg-red-500/20 text-red-300 p-3 rounded-lg mb-6 text-sm">
            {error}
          </div>
        )}

        <input
          name="name"
          className="input-field mb-4"
          placeholder="Full Name"
          onChange={handleChange}
        />

        <input
          name="email"
          className="input-field mb-4"
          placeholder="Email"
          onChange={handleChange}
        />

        <input
          type="password"
          name="password"
          className="input-field mb-4"
          placeholder="Password"
          onChange={handleChange}
        />

        <input
          type="password"
          name="confirmPassword"
          className="input-field mb-8"
          placeholder="Confirm Password"
          onChange={handleChange}
        />

        <button className="btn-primary w-full">
          Register
        </button>
      </form>
    </div>
  );

};

export default Register;
