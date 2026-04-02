import { useNavigate } from "react-router-dom";
import StudentLayout from "../Layouts/StudentLayout";

export default function Account() {
  const nav = useNavigate();

  return (
    <StudentLayout>
      <h2>Account</h2>
      <button onClick={()=>nav("/")} className="bg-red-500 text-white p-2">
        Logout
      </button>
    </StudentLayout>
  );
}