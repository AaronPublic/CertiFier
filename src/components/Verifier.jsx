import { useState } from "react";
import { getCertificate } from "../utils/storage";
import { verifySignature } from "../utils/crypto";

export default function Verifier({ setPreview }) {
  const [certId, setCertId] = useState("");
  const [status, setStatus] = useState({
    message: "",
    type: "" // "valid" | "invalid" | "loading"
  });
  //Back to Default State if Invalid
  const defaultCert = {
  id: "",
  data: {
    name: "",
    course: "",
    certificateTitle: "",
    issuedBy: "",
    date: ""
  },
  signature: "",
  publicKey: ""
};

  const handleVerify = () => {
    // STEP 1: Check muna kung empty ang input. 
    // Kung walang laman, hihinto tayo rito at hindi tatawagin ang setPreview(null).
    if (!certId.trim()) {
      setStatus({
        message: "Please enter a Certificate ID.",
        type: "invalid"
      });
      return; 
    }

    // STEP 2: Kung may laman ang input, tsaka lang natin i-clear ang lumang preview
    // at magpapakita ng loading status.
    setPreview(defaultCert);
    setStatus({ message: "Verifying...", type: "loading" });

    // STEP 3: Hanapin ang certificate sa storage
    const found = getCertificate(certId.trim());

    if (!found) {
      setStatus({
        message: "Invalid Certificate: ID not found.",
        type: "invalid"
      });
      return;
    }

    // STEP 4: Crypto validation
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
      setPreview(found); // Ipakita ang bagong nahanap na certificate
    } else {
      setStatus({
        message: "Invalid Certificate: Signature mismatch.",
        type: "invalid"
      });
      // Note: Optional kung gusto mong i-null ang preview dito 
      // dahil ibig sabihin may nahanap na ID pero fake ang signature.
    }
  };

  return (
    <div className="section">
      <h2>Certification Verifier</h2>

      <div className="input-group">
        <label>Certificate ID</label>
        <input
          value={certId}
          placeholder="Enter certificate ID"
          onChange={(e) => {
            setCertId(e.target.value);
            // Optional: Linisin ang error message habang nagtatype ang user
            if (status.message) setStatus({ message: "", type: "" });
          }}
          onKeyDown={(e) => {
            if (e.key === "Enter") handleVerify();
          }}
          style={{ borderColor: status.type === "invalid" && !certId ? "red" : "" }}
        />
      </div>

      <button onClick={handleVerify}>
        Verify Certificate
      </button>

      {status.message && (
        <p className={`status ${status.type}`}>
          {status.type === "valid" && "✅ "}
          {status.type === "invalid" && "❌ "}
          {status.type === "loading" && "⏳ "}
          {status.message}
        </p>
      )}
    </div>
  );
}
//OLD CERT IDS BASED FOR DATE
//CERT-1774353536376
//CERT-1774353590283


//NEW ID BASED ON PUBLIC KEY + SIGNATURE
//CERT-AD4C2AFBEDB5DEB8

//UA-E1BB0B3E4835586E