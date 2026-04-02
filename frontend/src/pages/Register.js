import { useState } from "react";
import API from "../services/api";
import { useNavigate } from "react-router-dom";

export default function Register() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    role: "STUDENT",
    bio: "",
  });

  const navigate = useNavigate();

  const handleRegister = async () => {
    try {
        const dataToSend = {
      ...form,
      role: "STUDENT", // 🔥 force correct value
    };
      await API.post("/users/register", dataToSend);
      alert("Registration successful");
      navigate("/");
    } catch (err) {
  console.log("ERROR:", err.response?.data);  // 🔥 IMPORTANT
  alert(JSON.stringify(err.response?.data));
}
  };

  return (
    <div className="h-screen flex items-center justify-center bg-gray-900">
      <div className="bg-gray-800 p-8 rounded-2xl shadow-lg w-80">
        <h2 className="text-white text-2xl mb-6 text-center">Register</h2>

        <input
          className="w-full mb-3 p-2 rounded bg-gray-700 text-white"
          placeholder="Name"
          onChange={(e) => setForm({ ...form, name: e.target.value })}
        />

        <input
          className="w-full mb-3 p-2 rounded bg-gray-700 text-white"
          placeholder="Email"
          onChange={(e) => setForm({ ...form, email: e.target.value })}
        />

        <input
          type="password"
          className="w-full mb-3 p-2 rounded bg-gray-700 text-white"
          placeholder="Password"
          onChange={(e) => setForm({ ...form, password: e.target.value })}
        />

        <input
          className="w-full mb-3 p-2 rounded bg-gray-700 text-white"
          placeholder="Bio"
          onChange={(e) => setForm({ ...form, bio: e.target.value })}
        />

        <button
          onClick={handleRegister}
          className="w-full bg-green-500 p-2 rounded text-white hover:bg-green-600"
        >
          Register
        </button>
      </div>
    </div>
  );
}