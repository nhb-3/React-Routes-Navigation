import React from 'react'
import { Link } from 'react-router-dom';
import { Outlet } from 'react-router-dom';

const Dashboard = () => {
  return (
    <>
    <h1>Dashboard</h1>
    <div className = "dashboard">
      <aside className='sidebar'>
         <Link to="/dashboard/profile">Profile</Link>
         <Link to="/dashboard/settings">Settings</Link>
      </aside>
      <main className='main'>
        <h2>Dashboard Main Content</h2>
        {/* Outlet is the Placeholder where child routes render */}
        <Outlet />
      </main>
    
    </div>
    </>
  )
}

export default Dashboard
