import "./PatientInfo.css";
import ribbon from "./Ribbon.png";
import React, { useState } from "react";
import Footer from "./footer.js";
import { useNavigate } from "react-router-dom";


function PatientInfo() {
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [patientId, setPatientId] = useState("");
  const [dob, setDob] = useState("");
  const navigate = useNavigate();

  // Handle drag & drop
  const handleDrop = (e) => {
    e.preventDefault();
    const droppedFile = e.dataTransfer.files[0];
    if (droppedFile) setFile(droppedFile);
  };

  const handleDragOver = (e) => e.preventDefault();

  // Handle manual file selection
  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];
    if (selectedFile) setFile(selectedFile);
  };

  // Handle form submit
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!file) {
      alert("Please select an image!");
      return;
    }

    setLoading(true);

    try {
      // 1️⃣ Send file to Python backend for prediction
      const formData = new FormData();
      formData.append("file", file);

      const response = await fetch(
        "https://breastcancerdetection-zlcp.onrender.com/predict",
        {
          method: "POST",
          body: formData,
        }
      );

      const result = await response.json();
      console.log("Prediction:", result);
        // After prediction:
await fetch("http://localhost:5000/api/patients", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({
    firstName,
    lastName,
    patientId,
    dob,
    prediction: result.class,
    probability: result.probability,
  }),
});

      // 2️⃣ Navigate to results page with all data
      navigate("/results", {
        state: { firstName, lastName, patientId, dob, result },
      });
    } catch (error) {
      console.error("Upload failed:", error);
      alert("Something went wrong. Try again!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="patient-info-container">
      <img className="logo-zoom" src={ribbon} alt="Ribbon" />

      {loading ? (
        <div className="loading-screen">
    <div className="spinner"></div>
    <p className="analyzing">Analyzing...</p>
  </div>
      ) : (
        <>
          <form className="patient-form" onSubmit={handleSubmit}>
            <div className="form-row">
              <div className="form-group">
                <label>First Name</label>
                <input
                  type="text"
                  value={firstName}
                  onChange={(e) => setFirstName(e.target.value)}
                />
              </div>
              <div className="form-group">
                <label>Last Name</label>
                <input
                  type="text"
                  value={lastName}
                  onChange={(e) => setLastName(e.target.value)}
                />
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>Patient ID</label>
                <input
                  type="text"
                  value={patientId}
                  onChange={(e) => setPatientId(e.target.value)}
                />
              </div>
              <div className="form-group">
                <label>Date of Birth</label>
                <input
                  type="date"
                  value={dob}
                  onChange={(e) => setDob(e.target.value)}
                />
              </div>
            </div>

            {/* Upload box */}
            <div
              className="upload-box"
              onDrop={handleDrop}
              onDragOver={handleDragOver}
            >
              <label htmlFor="fileUpload" className="upload-label">
                {file
                  ? `✅ Selected: ${file.name} (click or drag to replace)`
                  : "Drag & Drop Biopsy Image or Click to Upload"}
              </label>
              <input
                type="file"
                id="fileUpload"
                accept=".jpg,.jpeg,.png,.pdf"
                className="upload-input"
                onChange={handleFileChange}
              />
            </div>

            {/* Submit button */}
            <button type="submit" className="analyze-btn">
              Analyze
            </button>
          </form>
        </>
      )}
      <Footer />
    </div>
  );
}

export default PatientInfo;
