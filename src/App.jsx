import React from 'react'
import { Navigate, NavLink, Route, Routes } from 'react-router-dom'
import ReduxPage from './redux/ReduxPage'
import JotaiPage from './jotai/JotaiPage'
import ZustandPage from './zustand/ZustandPage'
import './App.css'

const App = () => {
  return (
    <>
      <nav className="nav">
        <NavLink to="/redux" className="nav-link">Redux</NavLink>
        <NavLink to="/jotai" className="nav-link">Jotai</NavLink>
        <NavLink to="/zustand" className="nav-link">Zustand</NavLink>
      </nav>

      <Routes>
        <Route path="/" element={<Navigate to="/redux" replace />} />
        <Route path="/redux/*" element={<ReduxPage />} />
        <Route path="/jotai/*" element={<JotaiPage />} />
        <Route path="/zustand/*" element={<ZustandPage />} />
      </Routes>
    </>
  )
}

export default App
