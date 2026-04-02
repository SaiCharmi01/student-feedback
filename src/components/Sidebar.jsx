import { Link } from "react-router-dom";
import { Home, MessageSquare, User, HelpCircle, FileText } from "lucide-react";

export default function Sidebar() {
  return (
    <div className="w-64 h-screen bg-white border-r p-6 space-y-4 shadow-sm">

      <h2 className="text-xl font-semibold mb-6">🎓 Feedback</h2>

      <Link className="flex items-center gap-2 p-2 rounded hover:bg-gray-100" to="/student">
        <Home size={18}/> Dashboard
      </Link>

      <Link className="flex items-center gap-2 p-2 rounded hover:bg-gray-100" to="/feedback">
        <MessageSquare size={18}/> Feedback
      </Link>

      <Link className="flex items-center gap-2 p-2 rounded hover:bg-gray-100" to="/mysubmissions">
        <FileText size={18}/> My Submissions
      </Link>

      <Link className="flex items-center gap-2 p-2 rounded hover:bg-gray-100" to="/help">
        <HelpCircle size={18}/> Help
      </Link>

      <Link className="flex items-center gap-2 p-2 rounded hover:bg-gray-100" to="/account">
        <User size={18}/> Account
      </Link>
    </div>
  );
}