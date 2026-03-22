import { useState } from "react";
import { getCertificate } from "../utils/storage";
import { verifySignature } from "../utils/crypto";

export default function Verifier({ setPreview }) {
  const [certId, setCertId] = useState("");
  const [status, setStatus] = useState({
    message: "",
    type: "" // "valid" | "invalid" | "loading"
  });

  const handleVerify = () => {
    setPreview(null);
    setStatus({ message: "Verifying...", type: "loading" });

    if (!certId.trim()) {
      setStatus({
        message: "Please enter a Certificate ID.",
        type: "invalid"
      });
      return;
    }

    const found = getCertificate(certId.trim());

    if (!found) {
      setStatus({
        message: "Invalid Certificate",
        type: "invalid"
      });
      return;
    }

    const isValid = verifySignature(
      found.data,
      found.signature,
      found.publicKey
    );

    if (isValid) {
      setStatus({
        message: "Valid Certificate",
        type: "valid"
      });

      setPreview(found);
    } else {
      setStatus({
        message: "Invalid Certificate",
        type: "invalid"
      });
    }
  };

  return (
    <div className="section">
      <h2>Certification Verifier</h2>

      <label>Certificate ID</label>
      <input
        placeholder="Enter certificate ID"
        onChange={(e) => setCertId(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "Enter") handleVerify();
        }}
      />

      <button onClick={handleVerify}>
        Verify Certificate
      </button>

      {status.message && (
        <p className={`status ${status.type}`}>
          {status.type === "valid" && "● "}
          {status.type === "invalid" && "● "}
          {status.type === "loading" && "⏳ "}
          {status.message}
        </p>
      )}
    </div>
  );
}