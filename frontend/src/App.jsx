import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Dashboard from "./pages/Dashboard";
import ReportItem from "./pages/ReportItem";
import "./App.css";

function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <main className="main-content">
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="*" element={<h2>404 - Page Not Found</h2>} />
        </Routes>
      </main>

      <footer className="footer">
        <p>Campus Lost & Found Portal</p>
        <p>Student Name: AAROHI GUPTA | Roll Number: 2500320100009</p>
      </footer>
    </BrowserRouter>
  );
}

export default App;
