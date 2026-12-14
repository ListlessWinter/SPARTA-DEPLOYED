import { useEffect, useState } from "react";
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import "../styles/Service.css"
import "../styles/Spectator.css"
import { API_URL } from "../config";
const spartaLogo = "/assets/SPARTA_Logo.svg";

export default function ServicePage() {
  // State for form fields
  const [email, setEmail] = useState("");
  const [body, setBody] = useState("");
  const [file, setFile] = useState(null);

  // State for loading and feedback 
  const [status, setStatus] = useState("idle");
  const [message, setMessage] = useState("");

  // Set the document title on component mount
  useEffect(() => {
    document.title = "SPARTA | Service Request";
  }, []);

  // Form Submit Handler 
  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("sending");
    setMessage("Sending your request...");

    const formData = new FormData();
    formData.append("email", email);
    formData.append("body", body);
    if (file) {
      formData.append("attachment", file);
    }

    try {
      const response = await fetch(`${API_URL}/api/send-request`, {
        method: "POST",
        body: formData,
      });

      const result = await response.json();

      if (response.ok) {
        setStatus("success");
        setMessage("Request sent successfully! We will get back to you soon.");
        setEmail("");
        setBody("");
        setFile(null);
        e.target.reset();
      } else {
        setStatus("error");
        setMessage(result.message || "An error occurred. Please try again.");
      }
    } catch (error) {
      console.error("Form submission error:", error);
      setStatus("error");
      setMessage("Failed to connect to the server. Please check your connection.");
    }
  };

  return (

    <div className="service-page-container service-compact">
      <header className="service-topbar"><div><Link className="service-brand" to="/register"><img src={spartaLogo} alt="" /><span><strong>SPARTA</strong><small>Institution requests</small></span></Link><Link className="service-back" to="/register"><ArrowLeft size={14} /> Back to registration</Link></div></header>
      <div className="service-intro"><span>Institution onboarding</span><h1>Request an institution</h1><p>Help us bring your sporting community to SPARTA.</p></div>

      <div className="service-page-wrapper">
        <div className="instructions-section">
          <h2>What to include</h2>
          <p>
            Send the details below so our team can review your institution.
          </p>

          <ol className="instructions-list">
            <li>
              <strong>Contact email</strong> An address where we can send updates.
            </li>
            <li>
              <strong>Institution details</strong>
              <ul>
                <li>Official institution name.</li>
                <li>Address: city, province/state, and country.</li>
                <li>Official website or a contact person, if known.</li>
                <li>Any other relevant details.</li>
              </ul>
            </li>
            <li>
              <strong>Supporting document (optional)</strong> An official letter, logo, or brochure can help.
            </li>
            <li>
              <strong>Send your request</strong> Our team will begin the verification process.
            </li>
          </ol>

          <div className="service-help"><p>Please expect a confirmation email within 3–5 business days.</p><p>Need help? <b>sparta.capstoneproject@gmail.com</b></p></div>
        </div>

        <div className="form-section">
          <h2>Institution request</h2>
          <form className="service-form" onSubmit={handleSubmit}>

            {/* Email Field  */}
            <div className="service-form-group">
              <label htmlFor="email">Your Contact Email</label>
              <input
                type="email"
                id="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                required
              />
            </div>

            {/* Body Field */}
            <div className="service-form-group">
              <label htmlFor="body">Institution details</label>
              <textarea
                id="body"
                rows="6"
                value={body}
                onChange={(e) => setBody(e.target.value)}
                placeholder="Please enter the institution's details as per the instructions given..."
                required
              ></textarea>
            </div>

            <div className="service-form-group">

              <span className="service-attachment-label">Supporting document <small>(optional)</small></span>
              <div className="file-upload">
                <label htmlFor="file-upload" className="upload-btn">
                  Choose file
                  <input id="file-upload" name="file-upload" type="file" aria-label="Choose supporting document" onChange={(e) => setFile(e.target.files[0])} />
                </label>
                <span>{file ? file.name : "No file chosen"}</span>
              </div>

            </div>

            <button type="submit" className="submit-btn" disabled={status === "sending"}>
              {status === "sending" ? "Sending..." : "Send Request"}
            </button>

            {message && (
              <p className={`status-message ${status}`} role="status">{message}</p>
            )}
          </form>
        </div>

      </div>
    </div>
  );
}
