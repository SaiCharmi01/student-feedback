import { useEffect, useState } from "react";
import StudentLayout from "../Layouts/StudentLayout";

export default function MySubmissions() {
  const [data, setData] = useState([]);

  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("feedbacks")) || [];
    setData(stored);
  }, []);

  return (
    <StudentLayout>
      <div className="bg-white p-6 rounded shadow">
        <h2 className="text-lg font-semibold mb-4">My Submissions</h2>

        {data.length === 0 ? (
          <p>No submissions yet</p>
        ) : (
          <ul className="space-y-3">
            {data.map((item, i) => (
              <li key={i} className="border p-3 rounded">
                <p><b>{item.subject}</b> ({item.year})</p>
                <p>{"★".repeat(item.rating)}</p>
                <p className="text-sm">{item.comment}</p>
              </li>
            ))}
          </ul>
        )}
      </div>
    </StudentLayout>
  );
}