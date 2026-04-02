import { Routes, Route } from "react-router-dom";

// Auth Pages
import Login from "./pages/Login";
import Signup from "./pages/Signup";

// Student Pages
import StudentDashboard from "./pages/StudentDashboard";
import FeedbackForm from "./pages/FeedbackForm";
import MySubmissions from "./pages/MySubmissions";

// Common Pages
import Help from "./pages/Help";
import Account from "./pages/Account";

// Admin Page
import AdminDashboard from "./pages/AdminDashboard";

function App() {
  return (
    <Routes>

      {/* Auth */}
      <Route path="/" element={<Login />} />
      <Route path="/signup" element={<Signup />} />

      {/* Student */}
      <Route path="/student" element={<StudentDashboard />} />
      <Route path="/feedback" element={<FeedbackForm />} />
      <Route path="/mysubmissions" element={<MySubmissions />} />

      {/* Admin */}
      <Route path="/admin" element={<AdminDashboard />} />

      {/* Common */}
      <Route path="/help" element={<Help />} />
      <Route path="/account" element={<Account />} />

    </Routes>
  );
}

export default App;