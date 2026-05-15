import { useNavigate, Navigate } from "react-router-dom";
import { useEffect, useState } from "react";

function Login({children}) {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const navigate = useNavigate();
  const handleLogin = () => {
    const newValue = !isLoggedIn;
    setIsLoggedIn(newValue);
    if (newValue) {
      navigate("/dashboard");
    }else{
        navigate("/login");
    }
  };
  
  return (
    <>
    <div  className="login"> 
      Login/Logout Page
      <button onClick={handleLogin} className={isLoggedIn ? 'bg-red' :'bg-green'}>
          {isLoggedIn ? 'Log Out' : 'Log In'} </button>
    </div>
    {isLoggedIn ? children : <Navigate to="/login" />}
    </>
  );
}
export default Login;