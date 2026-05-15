
import React, {useState} from 'react';
import Navigation from './components/Navigation';
import Home from './components/Home';
import About from './components/About';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import './App.css';
import Login from './components/Login';
import Product from './components/Product';
import Profile from './components/Profile';
import Settings from './components/Settings';
import Dashboard from './components/Dashboard';


function App() {
 return (
  <>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<><Navigation/><Home /></>} />
        <Route path="/about" element={<><Navigation/><About /></>} />
        <Route path="/login" element={<><Navigation/><Login /></>} />
        {/* Nested Routes */}
        <Route path="/dashboard" element={<><Navigation/><Login><Dashboard/></Login></>}>        
                <Route path="profile" element={<Profile />} />
                <Route path="settings" element={<Settings />} />
        </Route>
        <Route path="/products/:id" element={<><Navigation/><Product /></>} />
        {/* Page Not Found Route */}
        <Route path="*" element={<h1>Page Not Found</h1>} />
      </Routes>
    </BrowserRouter>
  </>
  );
}
export default App;