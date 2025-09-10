import React, { useState } from 'react';
import { Route, BrowserRouter as Router, Routes } from 'react-router-dom';

import Home from './Pages/Home';
import Register from './Pages/Register';
import Menu from './Pages/Menu';
import About_Us from './Pages/About_Us';
import Contact_us from './Pages/Contact_us';
import Single_page from './Pages/Single_page';
import Cart from './Pages/Cart';
import YourOrder from './Pages/Yourorder';
import Error_page from './Pages/Error_page';

const App = () => {
  const [darkMode, setDarkMode] = useState(false);  // light/dark toggle state
  let details = localStorage.getItem('userregdetails');

  return (
    <div className={darkMode ? "dark" : "light"}>
      <Router>
        {/* Toggle Button on top */}
        <div style={{ padding: "10px", textAlign: "right" }}>
          <button 
            onClick={() => setDarkMode(!darkMode)} 
            style={{
              padding: "8px 16px",
              borderRadius: "6px",
              border: "none",
              cursor: "pointer"
            }}
          >
            {darkMode ? "☀️ Light Mode" : "🌙 Dark Mode"}
          </button>
        </div>

        {/* Routes */}
        <Routes>
          <Route path="/" element={details ? <Home/> : <Register/>}/>
          <Route path="/home" element={<Home/>}/>
          <Route path="/menu" element={<Menu/>}/>
          <Route path="/cart" element={<Cart/>} /> 
          <Route path="/aboutus" element={<About_Us/>}/>
          <Route path="/contactus" element={<Contact_us/>}/>
          <Route path="/Single_page/:id" element={<Single_page/>}/>
          <Route path="/your-order" element={<YourOrder/>}/>
          <Route path="*" element={<Error_page/>} />
        </Routes>
      </Router>
    </div>
  );
}

export default App;
