import React, { useRef } from "react";
import html2canvas from "html2canvas";
import jsPDF from "jspdf";
import "./CertificateCard.css";

export default function CertificateCard({ data, id, invalid }) {
  const { name, course, certificateTitle, issuedBy, date, dateIssued } = data || {};
  const displayDate = date || dateIssued || "MM/DD/YYYY";
  const certificateRef = useRef(null);

  const downloadPDF = async () => {
    const element = certificateRef.current;
    if (!element) return;

    try {
      const canvas = await html2canvas(element, {
        scale: 2, // moderate resolution to balance quality and file size
        useCORS: true,
        backgroundColor: "#ffffff",
      });

      const imgData = canvas.toDataURL("image/png");

      const orientation = canvas.width > canvas.height ? "l" : "p";
      const pdf = new jsPDF(orientation, "mm", "a4");
      const pageWidth = pdf.internal.pageSize.getWidth();
      const pageHeight = pdf.internal.pageSize.getHeight();

      const pxToMm = 25.4 / 96;
      const canvasWidthMm = canvas.width * pxToMm;
      const canvasHeightMm = canvas.height * pxToMm;

      // Scale to cover the entire A4 page (may crop some parts)
      const scale = Math.max(pageWidth / canvasWidthMm, pageHeight / canvasHeightMm);
      const renderWidthMm = canvasWidthMm * scale;
      const renderHeightMm = canvasHeightMm * scale;

      // Center on the page
      const x = (pageWidth - renderWidthMm) / 2;
      const y = (pageHeight - renderHeightMm) / 2;

      pdf.addImage(imgData, "PNG", x, y, renderWidthMm, renderHeightMm);
      pdf.save(`Certificate_${name || "Student"}.pdf`);
    } catch (error) {
      console.error("Error:", error);
    }
  };

  return (
    <div className="certificate-container">
      <div ref={certificateRef} className={`certificate-card ${invalid ? "invalid" : ""}`}>
        
        {/* TOP DECORATION USING SVG (Para hindi maging Box sa PDF) */}
        <div className="certificate-top">
          {/* Left Blue Triangle */}
          <svg className="left-triangle" width="200" height="200" viewBox="0 0 100 100" preserveAspectRatio="none">
            <polygon points="0,0 100,0 0,100" fill="url(#blueGrad)" />
            <defs>
              <linearGradient id="blueGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#0f4c81" />
                <stop offset="100%" stopColor="#1e90ff" />
              </linearGradient>
            </defs>
          </svg>

          {/* Right Yellow/Red Triangle */}
          <svg className="right-triangle" width="200" height="200" viewBox="0 0 100 100" preserveAspectRatio="none">
            <polygon points="100,0 100,100 0,0" fill="url(#yellowGrad)" />
            <defs>
              <linearGradient id="yellowGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#ffcc00" />
                <stop offset="100%" stopColor="#ca4e4e" />
              </linearGradient>
            </defs>
          </svg>
        </div>

        <div className="certificate-content">
          <h1>CERTIFICATE</h1>
          <h2>{certificateTitle || "OF APPRECIATION"}</h2>
          <p className="presented">This certificate is proudly presented to</p>
          <h3 className="name">{name || "Recipient Name"}</h3>
          <p className="course">{course || "Course Description"}</p>

          <div className="mid-id-section">
            <span className="id-label">CERTIFICATE ID</span>
            <div className="id-value">{id || "PENDING"}</div>
          </div>

          <div className="footer">
            <div className="date">
              <span>Date</span>
              <div>{displayDate}</div>
            </div>
            <div className="signature">
              <span>Issued By</span>
              <div>{issuedBy || "Issuer Name"}</div>
            </div>
          </div>
        </div>
      </div>

      <button className="download-btn" onClick={downloadPDF}>
        Download as PDF
      </button>
    </div>
  );
}