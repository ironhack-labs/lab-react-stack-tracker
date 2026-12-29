import { useState } from 'react'
import { Routes, Route } from "react-router-dom"

import companiesData from './companies.json'
import technologiesData from './technologies.json'

import Navbar from './components/Navbar'
import HomePage from './pages/HomePage'
import CompanyPage from './pages/CompanyPage'
import TechnologyPage from './pages/TechnologyPage'

import "./App.css"

function App() {
  const [companies, setCompanies] = useState(companiesData)
  const [technologies, setTechnologies] = useState(technologiesData)


  return (
    <div className="App">
      <header>
        <Navbar></Navbar>
      </header>
      <main>
        <Routes>
          <Route path="/" element={<HomePage companies={companies} />} />
          <Route path="/company/:companySlug" element={<CompanyPage companies={companies} />} />
          <Route path="/tech/:techSlug" element={<TechnologyPage technologies={technologies} />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;
