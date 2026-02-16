import "./App.css";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import LandingPage from "./Componants/Landing_page";
import Menu from "./Componants/Menu";
import NavbarAdmin from "./Componants/Navbar_admin";
import OfficialLogin from "./Componants/Official_Login";
import Dashboard from "./Componants/Dashboard";
import Certificate from "./Componants/Certificate";
import Inspection from "./Componants/Inspection";
import Enforcement from "./Componants/Enforcement";
import Payments from "./Componants/Payments";
import Report from "./Componants/Report";
import Property from "./Componants/Property";
import Inspector from "./Componants/Inspector";
import StateManagement from "./Componants/State_Management";
import UserManagement from "./Componants/User_Management";
import Settings from "./Componants/Settings";



function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/menu" element={<Menu />} />
        <Route path="/navbar_admin" element={<NavbarAdmin />} />
        <Route path="/official_Login" element={<OfficialLogin />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/certificate" element={<Certificate />} />
        <Route path="/inspection" element={<Inspection />} />
        <Route path="/enforcement" element={<Enforcement />} />
        <Route path="/payments" element={<Payments />} />
        <Route path="/report" element={<Report />} />
        <Route path="/Property" element={<Property />} />
        <Route path="/inspector" element={<Inspector />} />
        <Route path="/state_Management" element={<StateManagement />} />
        <Route path="/user_Management" element={<UserManagement />} />
        <Route path="/settings" element={<Settings />} />

      

      </Routes>
      
    </Router>
  );
}

export default App;


