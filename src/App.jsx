import Companies from "./companies.json"
import Technologies from "./technologies.json"
import Navbar from "./components/Navbar";
import HomePage from "./pages/HomePage";
import CompanyPage from "./pages/CompanyPage";
import TechnologyPage from "./pages/TechnologyPage";
import { Routes,Route } from "react-router-dom";
import "./App.css";

function App() {
  return (
    <div className="App">
      <Navbar />
      <Routes>
        <Route path="/" element={<HomePage companies={Companies} />} />
        <Route path="/company/:companySlug" element={<CompanyPage companies={Companies} />} />
        <Route path="/tech/:technologySlug" element={<TechnologyPage technologies={Technologies} />} />
      </Routes>
    </div>
  );
}

export default App;
