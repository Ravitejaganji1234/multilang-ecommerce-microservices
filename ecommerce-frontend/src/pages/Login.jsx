import { useState, useContext } from "react";
import { loginUser } from "../api/userApi";
import { AuthContext } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    try {
      const res = await loginUser({ email, password });

      login(res.data.token);
      navigate("/products");

    } catch (err) {
      setError(
        err.response?.data?.error || "Login failed. Try again."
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
          Login
        </h2>

        {error && (
          <div className="bg-red-500/20 text-red-300 p-3 rounded-lg mb-6 text-sm">
            {error}
          </div>
        )}

        <input
          className="input-field mb-5"
          placeholder="Email"
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          className="input-field mb-8"
          placeholder="Password"
          onChange={(e) => setPassword(e.target.value)}
        />

        <button className="btn-primary w-full">
          Login
        </button>
      </form>
    </div>
  );
};

export default Login;
