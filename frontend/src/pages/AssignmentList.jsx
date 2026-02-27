import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";

function AssignmentList() {
  const [assignments, setAssignments] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    API.get("/assignments")
      .then(res => {
        setAssignments(res.data);
      })
      .catch(err => {
        console.error("Error fetching assignments", err);
      });
  }, []);

  return (
    <div style={{ padding: "20px" }}>
      <h1>SQL Assignments</h1>

      {assignments.length === 0 && <p>No assignments found</p>}

      {assignments.map(item => (
        <div
          key={item._id}
          onClick={() => navigate(`/assignment/${item._id}`)}
          style={{
            border: "1px solid #ccc",
            padding: "15px",
            margin: "10px 0",
            cursor: "pointer"
          }}
        >
          <h3>{item.title}</h3>
          <p>{item.description}</p>
          <p><strong>Difficulty:</strong> {item.difficulty}</p>
        </div>
      ))}
    </div>
  );
}

export default AssignmentList;