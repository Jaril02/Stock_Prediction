// import Carousel from "./component/Homepage/Carousel";
// import Navbar from "./component/Navbar/Navbar";
// import Footer from "./component/Navbar/footer";
// import { slides } from "./imgdata";
import Login from "./component/Login/Login";
import Forgetpage from "./component/Login/Forgetpage";
const App=()=> {
  return (
    <div  >
      {/* <Navbar /> 
      <div className="max-w-lg items-center m-auto pt-10">
        <Carousel>{slides.map((s)=>(<img src={s.src} alt={s.title} className="max-w-full max-h-full object-contain" />))}</Carousel>
      </div>
      <Footer/> */}
      <Login/>
      <Forgetpage/>
      
    </div>
    
  )
};  
export default App;