import React from 'react'
import { Link, NavLink } from 'react-router-dom';

function Navigation() {
  return (
    // <div className='navbar'>
    //   <Link to="/">Home</Link>
    //   <Link to="/about">About</Link>
    //   <Link to="/login">Login</Link>
    // </div>
    <nav className='navbar'>
      <NavLink className = {(e)=> {return e.isActive ? "bgwhite" : ""}} to="/">Home</NavLink>
      <NavLink className = {(e)=> {return e.isActive ? "bgwhite" : ""}} to="/about">About</NavLink>
      <NavLink className = {(e)=> {return e.isActive ? "bgwhite" : ""}} to="/login">Login/Logout</NavLink>
    </nav>
  );
}

export default Navigation;

      
