import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Button from "../../../components/ui/Button";
import { registerApi } from "../authService";

export default function RegisterPage() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    role: "INDIVIDUAL",
  });

  const [error, setError] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);

    try {
      await registerApi(form);
      navigate("/login");
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="max-w-md mx-auto card space-y-6">
      <h1 className="text-2xl title-font">Register</h1>

      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          placeholder="Full Name"
          className="w-full border rounded-lg px-3 py-2"
          onChange={(e) => setForm({ ...form, name: e.target.value })}
        />

        <input
          type="email"
          placeholder="Email"
          className="w-full border rounded-lg px-3 py-2"
          onChange={(e) => setForm({ ...form, email: e.target.value })}
        />

        <input
          type="password"
          placeholder="Password"
          className="w-full border rounded-lg px-3 py-2"
          onChange={(e) => setForm({ ...form, password: e.target.value })}
        />

        <select
          className="w-full border rounded-lg px-3 py-2"
          onChange={(e) => setForm({ ...form, role: e.target.value })}
        >
          <option value="INDIVIDUAL">Individual</option>
          <option value="COMPANY">Company</option>
        </select>

        {error && <p className="text-sm text-red-600">{error}</p>}

        <Button className="w-full">Register</Button>
      </form>
    </div>
  );
}
