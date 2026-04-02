import StudentLayout from "../Layouts/StudentLayout";
import { useState } from "react";

export default function FeedbackForm() {
  const [year, setYear] = useState("");
  const [subject, setSubject] = useState("");
  const [faculty, setFaculty] = useState("");
  const [ratings, setRatings] = useState({
    teaching: 0,
    communication: 0,
    knowledge: 0,
    interaction: 0,
    practical: 0,
    infrastructure: 0,
    labs: 0,
  });
  const [overall, setOverall] = useState(0);
  const [recommend, setRecommend] = useState("");
  const [comment, setComment] = useState("");

  const data = {
    1: {
      Mathematics: "Dr. Rao",
      Physics: "Dr. Sharma",
      Chemistry: "Dr. Reddy",
      English: "Prof. Meena",
      "Computer Basics": "Prof. Kumar",
    },
    2: {
      "Data Structures": "Dr. Anil",
      DBMS: "Dr. Kavitha",
      Java: "Prof. Suresh",
      "Operating Systems": "Dr. Naresh",
      "Software Engineering": "Prof. Divya",
    },
    3: {
      "Artificial Intelligence": "Dr. Priya",
      "Machine Learning": "Dr. Arjun",
      "Web Development": "Prof. Kiran",
      "Cloud Computing": "Dr. Sneha",
      "Cyber Security": "Prof. Raj",
    },
  };

  const handleRating = (field, value) => {
    setRatings({ ...ratings, [field]: value });
  };

  const handleSubmit = () => {
    if (!year || !subject || !recommend || overall === 0) {
      alert("Fill all required fields!");
      return;
    }

    const feedback = {
      id: Date.now(),
      year,
      subject,
      faculty,
      ratings,
      overall,
      recommend,
      comment,
      time: new Date().toLocaleString(),
    };

    const existing = JSON.parse(localStorage.getItem("feedbacks")) || [];
    existing.push(feedback);
    localStorage.setItem("feedbacks", JSON.stringify(existing));

    alert("✅ Feedback submitted!");

    setYear("");
    setSubject("");
    setFaculty("");
    setRatings({
      teaching: 0,
      communication: 0,
      knowledge: 0,
      interaction: 0,
      practical: 0,
      infrastructure: 0,
      labs: 0,
    });
    setOverall(0);
    setRecommend("");
    setComment("");
  };

  const Star = ({ value, field }) => (
    <div className="flex gap-1 mt-1">
      {[1,2,3,4,5].map((i)=>(
        <span
          key={i}
          onClick={()=> field ? handleRating(field,i) : setOverall(i)}
          className={`cursor-pointer text-2xl transition ${
            i <= value ? "text-yellow-400 scale-110" : "text-gray-300"
          }`}
        >
          ★
        </span>
      ))}
    </div>
  );

  return (
    <StudentLayout>
      <div className="min-h-screen flex justify-center items-center bg-gradient-to-br from-gray-100 to-gray-200 p-6">

        {/* Card */}
        <div className="w-full max-w-2xl bg-white/80 backdrop-blur-lg p-8 rounded-2xl shadow-xl space-y-6 border">

          <h2 className="text-2xl font-semibold text-center">
            Student Feedback Form
          </h2>

          {/* Section 1 */}
          <div className="space-y-3">
            <h3 className="font-semibold text-gray-700">Course Details</h3>

            <select
              value={year}
              onChange={(e)=>setYear(e.target.value)}
              className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-gray-300"
            >
              <option value="">Select Year</option>
              <option value="1">1st Year</option>
              <option value="2">2nd Year</option>
              <option value="3">3rd Year</option>
            </select>

            {year && (
              <select
                value={subject}
                onChange={(e)=>{
                  const s = e.target.value;
                  setSubject(s);
                  setFaculty(data[year][s]);
                }}
                className="w-full p-3 border rounded-lg focus:ring-2"
              >
                <option value="">Select Subject</option>
                {Object.keys(data[year]).map((s)=>(
                  <option key={s}>{s}</option>
                ))}
              </select>
            )}

            <input
              value={faculty}
              readOnly
              className="w-full p-3 border rounded-lg bg-gray-100"
              placeholder="Faculty"
            />
          </div>

          {/* Section 2 */}
          <div className="space-y-4">
            <h3 className="font-semibold text-gray-700">Teaching Evaluation</h3>

            <div>
              <p>Teaching Quality</p>
              <Star value={ratings.teaching} field="teaching" />
            </div>

            <div>
              <p>Communication</p>
              <Star value={ratings.communication} field="communication" />
            </div>

            <div>
              <p>Subject Knowledge</p>
              <Star value={ratings.knowledge} field="knowledge" />
            </div>

            <div>
              <p>Interaction</p>
              <Star value={ratings.interaction} field="interaction" />
            </div>

            <div>
              <p>Practical Sessions</p>
              <Star value={ratings.practical} field="practical" />
            </div>
          </div>

          {/* Section 3 */}
          <div className="space-y-4">
            <h3 className="font-semibold text-gray-700">Environment</h3>

            <div>
              <p>Infrastructure</p>
              <Star value={ratings.infrastructure} field="infrastructure" />
            </div>

            <div>
              <p>Lab Facilities</p>
              <Star value={ratings.labs} field="labs" />
            </div>
          </div>

          {/* Section 4 */}
          <div className="space-y-4">
            <h3 className="font-semibold text-gray-700">Final Feedback</h3>

            <div>
              <p>Overall Rating</p>
              <Star value={overall} />
            </div>

            <div>
              <p>Would you recommend?</p>
              <label className="mr-4">
                <input type="radio" value="Yes" onChange={(e)=>setRecommend(e.target.value)} /> Yes
              </label>
              <label>
                <input type="radio" value="No" onChange={(e)=>setRecommend(e.target.value)} /> No
              </label>
            </div>

            <textarea
              value={comment}
              onChange={(e)=>setComment(e.target.value)}
              placeholder="Additional comments..."
              className="w-full p-3 border rounded-lg"
            />
          </div>

          {/* Submit */}
          <button
            onClick={handleSubmit}
            className="w-full bg-black text-white p-3 rounded-lg hover:bg-gray-800 transition"
          >
            Submit Feedback
          </button>

        </div>
      </div>
    </StudentLayout>
  );
}