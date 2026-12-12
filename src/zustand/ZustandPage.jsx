import React from 'react'
import { Navigate, NavLink, Route, Routes } from 'react-router-dom'
import ZustandSync from './ZustandSync'
import ZustandAsync from './ZustandAsync'

const ZustandPage = () => {
  return (
    <>
      <nav className="sub-nav">
        <NavLink to="/zustand/sync" className="sub-link">Sync</NavLink>
        <NavLink to="/zustand/async" className="sub-link">Async</NavLink>
      </nav>

      <div className="page page-one">
        <Routes>
          <Route index element={<Navigate to="sync" replace />} />
          <Route path="sync" element={<ZustandSync />} />
          <Route path="async" element={<ZustandAsync />} />
        </Routes>
      </div>
    </>
  )
}

export default ZustandPage
