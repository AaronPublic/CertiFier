import nacl from "tweetnacl";
import * as util from "tweetnacl-util";

/**
 * STEP 1: KEY GENERATION (Paggawa ng Susi)
 * Sa EdDSA, gumagawa tayo ng asymmetric key pair.
 * Ang Private Key ay para sa pag-sign (Secret), 
 * at ang Public Key ay para sa pag-verify (Public).
 */
export function generateKeyPair() {

  // Ang nacl.sign.keyPair() ay gumagawa ng 32-byte public key 
  // at 64-byte secret key gamit ang Curve25519.

  const keyPair = nacl.sign.keyPair(); //Generator .jsx

  return {

    // Kinokonvert natin ang binary (Uint8Array) sa Base64 string 
    // para madaling i-save sa localStorage o i-display.

    publicKey: util.encodeBase64(keyPair.publicKey),
    privateKey: util.encodeBase64(keyPair.secretKey),
  };
}

/**
 * STEP 2: SIGNING (Pag-tatak ng Digital Signature)
 * Dito ini-implement ang EdDSA signing process.
 * Kinukuha ang data at ginagamitan ng Private Key para makabuo ng 
 * isang unique signature na hindi pwedeng pekein.
 */

export function signData(data, privateKeyBase64) {

  // 1. I-decode ang Base64 private key pabalik sa raw binary bytes.

  const privateKey = util.decodeBase64(privateKeyBase64);
  
  // 2. I-serialize ang certificate data (JSON) at i-convert sa UTF-8 bytes.
  // BABALA: Ang EdDSA ay sensitive sa characters. Kahit isang space lang ang magbago, 
  // mag-iiba ang signature (Deterministic property).

  const message = util.decodeUTF8(JSON.stringify(data));

  // 3. Gamit ang nacl.sign.detached, pinipirmahan ang mensahe.
  // Sa ilalim nito, ginagamit ang SHA-512 hashing at Ed25519 algorithm.
  // Ang resulta ay isang 64-byte signature.

  const signature = nacl.sign.detached(message, privateKey);//Generator.jsx
  
  return util.encodeBase64(signature);
}

/**
 * STEP 3: VERIFICATION (Pag-check kung Legit)
 * Ito ang huling bahagi ng EdDSA. Tinitingnan kung ang pirma (signature) 
 * ay tumutugma sa data at sa Public Key ng nag-issue.
 */

export function verifySignature(data, signatureBase64, publicKeyBase64) {

  // 1. I-decode lahat ng inputs mula Base64/String pabalik sa Binary Bytes.

  const publicKey = util.decodeBase64(publicKeyBase64);
  const signature = util.decodeBase64(signatureBase64);
  const message = util.decodeUTF8(JSON.stringify(data));

  // 2. Mathematical Verification:
  // Ibabalik nito ay 'true' kung ang signature ay ginawa gamit ang 
  // kapares na Private Key ng Public Key na ito para sa saktong message na ito.
  // Kung may nabago kahit isang tuldok sa 'data', magbabalik ito ng 'false'.

  return nacl.sign.detached.verify(message, signature, publicKey);
}

// Generate Certificate ID based on publicKey + signature

export async function generateCertificateId(publicKey, signature) {
  const encoder = new TextEncoder();
  const data = encoder.encode(publicKey + signature);

  const hashBuffer = await crypto.subtle.digest("SHA-256", data);
  const hashArray = Array.from(new Uint8Array(hashBuffer));

  // Convert to HEX

  const hashHex = hashArray.map(b => b.toString(16).padStart(2, "0")).join("");

  // Optional: paikliin (first 16 chars)
  
  return "UA-" + hashHex.substring(0, 16).toUpperCase();
}