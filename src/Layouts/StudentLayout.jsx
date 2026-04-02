import Sidebar from "../components/Sidebar";

export default function StudentLayout({ children }) {
  return (
    <div className="flex min-h-screen bg-gradient-to-br from-gray-100 to-gray-200">

      {/* Sidebar */}
      <Sidebar />

      {/* Content */}
      <div className="flex-1 flex justify-center items-start p-10">
        <div className="w-full max-w-4xl">
          {children}
        </div>
      </div>

    </div>
  );
}