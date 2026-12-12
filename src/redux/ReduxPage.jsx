import React from 'react'
import { Navigate, NavLink, Route, Routes } from 'react-router-dom'
import ReduxSync from './ReduxSync'
import ReduxAsync from './ReduxAsync'

const ReduxPage = () => {
  return (
    <>
      <nav className="sub-nav">
        <NavLink to="/redux/sync" className="sub-link">Sync</NavLink>
        <NavLink to="/redux/async" className="sub-link">Async</NavLink>
      </nav>

      <div className="page page-one">
        <Routes>
          <Route index element={<Navigate to="sync" replace />} />
          <Route path="sync" element={<ReduxSync />} />
          <Route path="async" element={<ReduxAsync />} />
        </Routes>
      </div>
    </>
  )
}

export default ReduxPage
