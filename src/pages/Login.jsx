import { useNavigate } from "react-router-dom";
import { useState } from "react";

export default function Login() {
  const nav = useNavigate();
  const [user, setUser] = useState("");
  const [pass, setPass] = useState("");

  const handleLogin = () => {
    if (!user || !pass) {
      alert("Enter username & password");
      return;
    }

    if (user.endsWith(".stu")) {
      nav("/student");
    } else if (user.endsWith(".ad")) {
      nav("/admin");
    } else {
      alert("Username must end with .stu or .ad");
    }
  };

  return (
    <div className="h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white w-96 p-8 rounded-xl shadow-md">
        <h2 className="text-2xl font-semibold text-center mb-6">
          Student Feedback Login
        </h2>

        <input
          placeholder="Username (.stu/.ad)"
          value={user}
          onChange={(e) => setUser(e.target.value)}
          className="w-full p-3 border rounded mb-4"
        />

        <input
          type="password"
          placeholder="Password"
          value={pass}
          onChange={(e) => setPass(e.target.value)}
          className="w-full p-3 border rounded mb-6"
        />

        <button
          onClick={handleLogin}
          className="w-full bg-gray-900 text-white p-3 rounded mb-3 hover:bg-gray-800"
        >
          Login
        </button>

        <p className="text-center text-gray-500 text-sm mb-2">
          Don’t have an account?
        </p>

        <button
          onClick={() => nav("/signup")}
          className="w-full border border-gray-300 p-3 rounded hover:bg-gray-100"
        >
          Create Account
        </button>
      </div>
    </div>
  );
}