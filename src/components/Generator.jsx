import { useState } from "react";
import { saveCertificate } from "../utils/storage";
import { generateKeyPair, signData, generateCertificateId } from "../utils/crypto";

export default function Generator({ preview, setPreview }) {
  const [form, setForm] = useState({
    name: "",
    course: "",
    certificateTitle: "",
    issuedBy: "",
    date: ""
  });

  const updateField = (field, value) => {
    setForm({ ...form, [field]: value });

    setPreview((prev) => ({
      ...prev,
      data: { ...prev.data, [field]: value }
    }));
  };


  const handleGenerate = async () => {

    //Validation
    if (!form.name.trim() ||
      !form.course.trim() ||
      !form.certificateTitle.trim() ||
      !form.issuedBy.trim()) {
      alert("Please fill in all required fields.");
      return;
    }

    //CRYPTO.JS
    const keys = generateKeyPair();

    const data = {
      ...form,
      date: form.date || new Date().toISOString(),
    };

    const signature = signData(data, keys.privateKey);

    // 🔥 NEW: Generate ID based on publicKey + signature
    const id = await generateCertificateId(keys.publicKey, signature);

    const cert = {
      id,
      data,
      signature,
      publicKey: keys.publicKey,
    };

    saveCertificate(cert);
    setPreview(cert);
  };

  return (
    <div className="section">
      <h2>Certificate Generator</h2>

      <label>Certificate Title</label>
      <input onChange={(e) => updateField("certificateTitle", e.target.value)} />

      <label>Full Name</label>
      <input onChange={(e) => updateField("name", e.target.value)} />

      <label>Course</label>
      <input onChange={(e) => updateField("course", e.target.value)} />

      <label>Issued By</label>
      <input onChange={(e) => updateField("issuedBy", e.target.value)} />

      <label>Date Issued</label>
      <input type="date" onChange={(e) => updateField("date", e.target.value)} />

      <button onClick={handleGenerate}>
        Generate Certificate
      </button>
    </div>
  );
}