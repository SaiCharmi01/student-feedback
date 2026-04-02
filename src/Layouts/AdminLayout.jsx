import { Link } from "react-router-dom";

export default function AdminLayout({ children }) {
  return (
    <div className="flex">
      
      {/* Sidebar */}
      <div className="w-64 h-screen bg-black text-white p-6 space-y-4">
        <h2 className="text-xl font-bold mb-6">Admin Panel</h2>

        <Link to="/admin" className="block">Dashboard</Link>
        <Link to="/" className="block">Logout</Link>
      </div>

      {/* Content */}
      <div className="flex-1 bg-gray-100 min-h-screen p-6">
        {children}
      </div>
    </div>
  );
}