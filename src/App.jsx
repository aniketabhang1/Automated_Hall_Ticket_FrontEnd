import { BrowserRouter, Routes, Route } 
from "react-router-dom";

import Login from "./pages/Login";
import Dashboard from "./pages/Dashbord";
import Register from "./pages/Register";
import Verify from "./pages/Verify";

function App() {
  return (
    <BrowserRouter>
      <Routes>

        <Route path="/" element={<Login/>}/>
         <Route path="/dashboard" element={<Dashboard/>}/>
        <Route path="/register" element={<Register/>}/>
       <Route path="/verify" element={<Verify/>}/> 

      </Routes>
    </BrowserRouter>
  );
}

export default App;
