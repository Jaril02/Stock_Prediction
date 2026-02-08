// import Carousel from "./component/Homepage/Carousel";
// import Navbar from "./component/Navbar/Navbar";
// import Footer from "./component/Navbar/footer";
// import { slides } from "./imgdata";
import { Route, Routes } from "react-router-dom";
import Login from "./component/Login/Login";
import Dashboard from "./component/Homepage/Dashboard";

import Forgetpage from "./component/Login/forgetpage";
const App=()=> {
  return (
    <div  >
      {/* <Navbar /> 
      <div className="max-w-lg items-center m-auto pt-10">
        <Carousel>{slides.map((s)=>(<img src={s.src} alt={s.title} className="max-w-full max-h-full object-contain" />))}</Carousel>
      </div>
      <Footer/> */}
      <Routes>

      <Route path="/" element={<Login/>}/>
      <Route path="/forget" element={<Forgetpage />} />
      <Route path="/dashboard" element={<Dashboard/>}></Route>
      </Routes>
    </div>
    
  )
};  
export default App;