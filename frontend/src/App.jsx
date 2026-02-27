import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import AssignmentList from "./pages/AssignmentList";
import AssignmentAttempt from "./pages/AssignmentAttempt";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<AssignmentList />} />
          <Route path="/assignment/:id" element={<AssignmentAttempt />} />
      </Routes>
    </Router>
  );
}

export default App;