import { useEffect, useState } from "react";
import AdminLayout from "../Layouts/AdminLayout";

import {
  BarChart, Bar, XAxis, YAxis, Tooltip,
  PieChart, Pie, Cell, ResponsiveContainer
} from "recharts";

export default function AdminDashboard() {
  const [data, setData] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [yearFilter, setYearFilter] = useState("");
  const [search, setSearch] = useState("");
  const [editIndex, setEditIndex] = useState(null);
  const [editData, setEditData] = useState({});

  // Load data
  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("feedbacks")) || [];
    setData(stored);
    setFiltered(stored);
  }, []);

  // Filter logic
  useEffect(() => {
    let temp = data;

    if (yearFilter) {
      temp = temp.filter((item) => item.year === yearFilter);
    }

    if (search) {
      temp = temp.filter((item) =>
        item.subject.toLowerCase().includes(search.toLowerCase())
      );
    }

    setFiltered(temp);
  }, [yearFilter, search, data]);

  // Delete
  const handleDelete = (i) => {
    const updated = data.filter((_, index) => index !== i);
    setData(updated);
    localStorage.setItem("feedbacks", JSON.stringify(updated));
  };

  // Delete All
  const handleDeleteAll = () => {
    if (confirm("Delete all feedback?")) {
      setData([]);
      setFiltered([]);
      localStorage.removeItem("feedbacks");
    }
  };

  // Edit
  const handleEdit = (i) => {
    setEditIndex(i);
    setEditData(filtered[i]);
  };

  const handleSave = () => {
    const updated = [...data];
    data.findIndex((d) => d.id === editData.id)
    updated[index] = editData;

    setData(updated);
    localStorage.setItem("feedbacks", JSON.stringify(updated));
    setEditIndex(null);
  };

  // Export JSON
  const handleExport = () => {
    const blob = new Blob([JSON.stringify(data, null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "feedback.json";
    a.click();
  };

  // Analytics
  const total = data.length;
  const avg =
    total > 0
      ? (data.reduce((sum, i) => sum + i.rating, 0) / total).toFixed(1)
      : 0;

  const subjects = [...new Set(data.map((d) => d.subject))].length;

  // 📊 Chart Data
  const subjectData = Object.values(
    data.reduce((acc, item) => {
      if (!acc[item.subject]) {
        acc[item.subject] = { subject: item.subject, total: 0, count: 0 };
      }
      acc[item.subject].total += item.rating;
      acc[item.subject].count += 1;
      acc[item.subject].avg = (
        acc[item.subject].total / acc[item.subject].count
      ).toFixed(1);
      return acc;
    }, {})
  );

  const recommendationData = [
    {
      name: "Yes",
      value: data.filter((d) => d.recommend === "Yes").length,
    },
    {
      name: "No",
      value: data.filter((d) => d.recommend === "No").length,
    },
  ];

  return (
    <AdminLayout>
      <div className="space-y-6">

        {/* 📊 Analytics */}
        <div className="grid grid-cols-3 gap-4">
          <div className="bg-white p-4 rounded shadow">
            <p>Total Feedback</p>
            <h2 className="text-xl font-bold">{total}</h2>
          </div>

          <div className="bg-white p-4 rounded shadow">
            <p>Average Rating</p>
            <h2 className="text-xl font-bold">{avg} ⭐</h2>
          </div>

          <div className="bg-white p-4 rounded shadow">
            <p>Subjects</p>
            <h2 className="text-xl font-bold">{subjects}</h2>
          </div>
        </div>

        {/* 📊 Charts */}
        <div className="grid grid-cols-2 gap-6">

          <div className="bg-white p-4 rounded shadow">
            <h3 className="mb-2 font-semibold">Subject Ratings</h3>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={subjectData}>
                <XAxis dataKey="subject" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="avg" />
              </BarChart>
            </ResponsiveContainer>
          </div>

          <div className="bg-white p-4 rounded shadow">
            <h3 className="mb-2 font-semibold">Recommendation</h3>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie data={recommendationData} dataKey="value" outerRadius={100} label>
                  <Cell fill="#4ade80" />
                  <Cell fill="#f87171" />
                </Pie>
              </PieChart>
            </ResponsiveContainer>
          </div>

        </div>

        {/* 🔍 Filters */}
        <div className="flex gap-4">
          <select onChange={(e) => setYearFilter(e.target.value)} className="p-2 border">
            <option value="">All Years</option>
            <option value="1">1st Year</option>
            <option value="2">2nd Year</option>
            <option value="3">3rd Year</option>
          </select>

          <input
            placeholder="Search Subject"
            onChange={(e) => setSearch(e.target.value)}
            className="p-2 border"
          />

          <button onClick={handleExport} className="bg-blue-500 text-white px-3">
            Export
          </button>

          <button onClick={handleDeleteAll} className="bg-red-600 text-white px-3">
            Delete All
          </button>
        </div>

        {/* 📋 Table */}
        <div className="bg-white p-4 rounded shadow overflow-auto">
          {filtered.length === 0 ? (
            <p>No data</p>
          ) : (
            <table className="w-full border">
              <thead>
                <tr className="bg-gray-100">
                  <th className="p-2 border">Year</th>
                  <th className="p-2 border">Subject</th>
                  <th className="p-2 border">Faculty</th>
                  <th className="p-2 border">Rating</th>
                  <th className="p-2 border">Comment</th>
                  <th className="p-2 border">Action</th>
                </tr>
              </thead>

              <tbody>
                {filtered.map((item, i) => (
                  <tr key={i} className="text-center">

                    {editIndex === i ? (
                      <>
                        <td><input value={editData.year} onChange={(e)=>setEditData({...editData,year:e.target.value})} /></td>
                        <td><input value={editData.subject} onChange={(e)=>setEditData({...editData,subject:e.target.value})} /></td>
                        <td><input value={editData.faculty} onChange={(e)=>setEditData({...editData,faculty:e.target.value})} /></td>
                        <td><input type="number" value={editData.rating} onChange={(e)=>setEditData({...editData,rating:Number(e.target.value)})} /></td>
                        <td><input value={editData.comment} onChange={(e)=>setEditData({...editData,comment:e.target.value})} /></td>
                        <td><button onClick={handleSave} className="bg-green-500 text-white px-2">Save</button></td>
                      </>
                    ) : (
                      <>
                        <td className="p-2 border">{item.year}</td>
                        <td className="p-2 border">{item.subject}</td>
                        <td className="p-2 border">{item.faculty}</td>
                        <td className="p-2 border">{"★".repeat(item.rating)}</td>
                        <td className="p-2 border">{item.comment}</td>
                        <td className="p-2 border space-x-2">
                          <button onClick={()=>handleEdit(i)} className="bg-blue-500 text-white px-2">Edit</button>
                          <button onClick={()=>handleDelete(i)} className="bg-red-500 text-white px-2">Delete</button>
                        </td>
                      </>
                    )}

                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>

      </div>
    </AdminLayout>
  );
}