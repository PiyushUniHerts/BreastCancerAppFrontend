import React, { useState, useEffect } from "react";
import Ribbon from "./Ribbon.png";
import { useLocation } from "react-router-dom";
import "./results.css";
import Footer from "./footer";
import jsPDF from "jspdf";
import "jspdf-autotable";
import autoTable from "jspdf-autotable";

function Results() {
  const [prediction, setPrediction] = useState(null);
  const [probability, setProbability] = useState(null);

  const location = useLocation();
  const {firstName,lastName,patientId,dob, result } = location.state || {};






  useEffect(() => {
    if (result) {
      setPrediction(result.class);
      let adjustedProb =
        result.class === 1 ? result.probability : 1 - result.probability;
      setProbability(adjustedProb * 100);
    }
  }, [result]);

const exportPDF = () => {
    const doc = new jsPDF();
    doc.text("Patient Report", 14, 10);

    const tableColumn = ["Field", "Value"];
    const tableRows = [
      ["First Name", firstName],
      ["Last Name", lastName],
      ["Patient ID", patientId],
      ["Date of Birth", dob],
      ["Prediction", result.class === 1 ? "Cancer" : "Normal"],
      ["Probability", (result.probability * 100).toFixed(2) + "%"],
      ["Generated At", new Date().toLocaleString()],
    ];

   autoTable(doc, {
  head: [["Field", "Value"]],
  body: [
      ["First Name", firstName],
      ["Last Name", lastName],
      ["Patient ID",patientId],
      ["Date of Birth", dob],
      ["Prediction", result.class === 1 ? "Cancer" : "Normal"],
      [  "Probability",  result.probability >= 0.5 ? (result.probability * 100).toFixed(2) + "%" : ((1 - result.probability) * 100).toFixed(2) + "%"
]

    ], 
  startY: 20, // optional, position below text
});
    doc.save(`${firstName}_${lastName}_Report.pdf`);
  };


  return (
    <div className="results-container">
      <a href="/"><img src={Ribbon} alt="Ribbon" className="results-logo"  /></a>
      

      <div className="results-card">
        <h1>Breast Cancer Prediction</h1>
        <h2 className="paitientInfo">Patient Name: {firstName} {lastName} </h2>
        <h2 className="paitientInfo">Patient Id:{patientId} </h2>
        {prediction !== null && (
          <h2
            className={`prediction ${
              prediction === 1 ? "cancer" : "normal"
            }`}
          >
            {prediction === 1 ? "⚠️ Cancer Detected" : "✅ Normal"}
          </h2>
        )}

        {probability !== null && (
          <p className="probability">
            Confidence: {probability.toFixed(2)}%
          </p>
        )}
        <button onClick={exportPDF}>📄 Download PDF Report</button>
      </div>

        <Footer/>
    </div>
    
  );
}

export default Results;
