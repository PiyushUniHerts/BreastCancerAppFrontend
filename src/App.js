import ribbon from './ribbon.jpg';
import react,{useState} from "react";
import "./App.css"

function App() {
const [prediction,setPrediction] = useState(null);
const [probability,setProbability] = useState(null);

const handleUpload = async ()=>{
  const file =document.getElementById("ImageInput").files[0];
  if(!file) return alert("Please select an image!");
  const formData = new FormData();
  formData.append('file',file);
try{
  const response = await fetch("https://breastcancerdetection-zlcp.onrender.com/predict",{
    method: "POST",
    body: formData,
  });
  

  const result = await response.json();
    // alert(`Prediction: Class=${result.class}, Probability=${result.probability}`);
    setPrediction(result.class);
    setProbability(result.probability);
    let adjustedProb = result.class === 1?result.probability:1-result.probability;
    setProbability(adjustedProb*100);

  } catch (err) {
    console.error(err);
    alert("❌ Failed to fetch from backend. Check console for details.");
  }
}

  return (
    <div className="container">
      <h1 >Breast Cancer Predictor</h1>
      <input type ='file' id="ImageInput"/>
<button onClick={handleUpload} >Upload Image</button> 

{prediction !== null &&(
  <h2>Prediction: {prediction === 1 ?"Cancer":"normal"}  </h2>
  
)}
{probability !== null &&(
  <h2>probability:{probability.toFixed(2)}%</h2>
)
}
    </div>
  );
}

export default App;
