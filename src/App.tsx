import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import MainApp from "./MainApp";
import AdminDashboard from "./components/AdminDashboard";
import AiAssistant from "./components/AiAssistant";

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<><MainApp /><AiAssistant /></>} />
        <Route path="/admin" element={<AdminDashboard />} />
      </Routes>
    </Router>
  );
}
