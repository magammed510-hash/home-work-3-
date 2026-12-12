import React from 'react'
import { Navigate, NavLink, Route, Routes } from 'react-router-dom'
import JotaiSync from './JotaiSync'
import JotaiAsync from './JotaiAsync'

const JotaiPage = () => {
  return (
    <>
      <nav className="sub-nav">
        <NavLink to="/jotai/sync" className="sub-link">Sync</NavLink>
        <NavLink to="/jotai/async" className="sub-link">Async</NavLink>
      </nav>

      <div className="page page-one">
        <Routes>
          <Route index element={<Navigate to="sync" replace />} />
          <Route path="sync" element={<JotaiSync />} />
          <Route path="async" element={<JotaiAsync />} />
        </Routes>
      </div>
    </>
  )
}

export default JotaiPage
