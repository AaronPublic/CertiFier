import { useState } from "react";
import Generator from "./components/Generator";
import Verifier from "./components/Verifier";
import CertificateCard from "./components/CertificateCard";
import "./index.css";

function App() {
  const [preview, setPreview] = useState({
    data: {},
    id: null
  });

  return (
    <div className="app">

      {/* LEFT SIDEBAR */}
      <div className="sidebar">
        <Generator preview={preview} setPreview={setPreview} />
        <Verifier setPreview={setPreview} />
      </div>

      {/* RIGHT PREVIEW */}
      <div className="preview">
        {preview ? (
          <CertificateCard
            data={preview.data}
            id={preview.id}
            invalid={status?.type === "invalid"}
          />
        ) : (
          <p className="placeholder">
            Certificate preview will appear here.
          </p>
        )}
      </div>

    </div>
  );
}

export default App;