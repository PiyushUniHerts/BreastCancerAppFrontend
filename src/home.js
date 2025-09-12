import logo from "./Ribbon.png";
import { useNavigate } from "react-router-dom";
import "./home.css";
import Footer from "./footer.js";
function Home(){
    const navigate =useNavigate();
    const HandleClick= () =>{
        navigate("/patient-info");
    };
    return(
        <div className= "container">
       <h1>Breast Cancer Prediction Tool</h1>
       <img src={logo} className="logo-zoom"/>
        <h2>This app was developed as part of the completion of my MSc in AI and Robotics at the University of Hertfordshire (© 2025).
This tool is for research and educational purposes only and is not certified for clinical use.
For proper medical analysis and diagnosis, please consult a qualified doctor.</h2>
        <div className="btnHouse"><button className="btn" onClick={HandleClick}></button></div> 
       </div>
       
    )
}
export default Home;    