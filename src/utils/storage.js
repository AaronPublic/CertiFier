// Save certificate
export function saveCertificate(cert) {
  const existing = JSON.parse(localStorage.getItem("certs")) || {};
  existing[cert.id] = cert;
  localStorage.setItem("certs", JSON.stringify(existing));
}

// Get certificate by ID
export function getCertificate(id) {
  const existing = JSON.parse(localStorage.getItem("certs")) || {};
  return existing[id];
}

//CERT-1774160873974
//CERT-1774159879591