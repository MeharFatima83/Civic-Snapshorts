// src/App.js
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import HomePage from "./app/main/home/page.jsx";
import LoginPage from "./app/main/user-login/page.jsx";
import SignupPage from "./app/main/user-signup/page.jsx";
import ReportPage from "./app/main/report/page.jsx";
import AboutPage from "./app/main/about/page.jsx";
import AdminLoginPage from "./app/main/admin-login/page.jsx";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/signup" element={<SignupPage />} />
        <Route path="/report" element={<ReportPage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/admin-login" element={<AdminLoginPage />} />
      </Routes>
    </Router>
  );
}

export default App;
