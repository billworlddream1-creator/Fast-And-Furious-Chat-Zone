
/**
 * Simple encryption utility for Fast & Furious Chat Zone.
 * In a real-world scenario, this would use Web Crypto API (AES-GCM).
 * This implementation simulates the concept for the UI/UX.
 */

const FAMILY_SECRET = "NEVER_TURN_YOUR_BACK_ON_FAMILY";

export const encryptMessage = (text: string): string => {
  // Simple XOR-based encryption + Base64 to simulate ciphertext
  const textChars = text.split("");
  const keyChars = FAMILY_SECRET.split("");
  const encrypted = textChars.map((char, i) => {
    const charCode = char.charCodeAt(0) ^ keyChars[i % keyChars.length].charCodeAt(0);
    return String.fromCharCode(charCode);
  }).join("");
  
  return btoa(unescape(encodeURIComponent(encrypted)));
};

export const decryptMessage = (ciphertext: string): string => {
  try {
    const decoded = decodeURIComponent(escape(atob(ciphertext)));
    const keyChars = FAMILY_SECRET.split("");
    return decoded.split("").map((char, i) => {
      const charCode = char.charCodeAt(0) ^ keyChars[i % keyChars.length].charCodeAt(0);
      return String.fromCharCode(charCode);
    }).join("");
  } catch (e) {
    return "[DECRYPTION_ERROR: ILLEGAL_ACCESS]";
  }
};
