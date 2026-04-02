import { useNavigate } from "react-router-dom";
import { useState } from "react";

export default function Signup() {
  const nav = useNavigate();

  const [user, setUser] = useState("");
  const [pass, setPass] = useState("");

  const handleSignup = () => {
    if (!user || !pass) {
      alert("Fill all fields");
      return;
    }

    if (!user.endsWith(".stu") && !user.endsWith(".ad")) {
      alert("Username must end with .stu or .ad");
      return;
    }

    alert("Account created successfully!");
    nav("/");
  };

  return (
    <div className="h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white w-96 p-8 rounded-xl shadow-md">
        <h2 className="text-2xl font-semibold text-center mb-6">
          Create Account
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
          onClick={handleSignup}
          className="w-full bg-gray-900 text-white p-3 rounded mb-3"
        >
          Signup
        </button>

        <button
          onClick={() => nav("/")}
          className="w-full border p-3 rounded hover:bg-gray-100"
        >
          Back to Login
        </button>
      </div>
    </div>
  );
}