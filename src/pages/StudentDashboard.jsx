import StudentLayout from "../Layouts/StudentLayout";

export default function StudentDashboard() {
  return (
    <StudentLayout>
      <div className="grid grid-cols-3 gap-4">
        <div className="bg-purple-500 text-white p-6 rounded">Feedback</div>
        <div className="bg-pink-500 text-white p-6 rounded">Subjects</div>
        <div className="bg-green-500 text-white p-6 rounded">Students</div>
      </div>
    </StudentLayout>
  );
}