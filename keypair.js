import { generateKeyPairSync, Cipheriv } from "crypto";

const { privateKey, publicKey } = generateKeyPairSync("rsa", {
    modulusLength: 2048, // Length of key in bits
    publicKeyEncoding: {
        type: "spki",
        format: "pem", // Human readable format
    },
    privateKeyEncoding: {
        type: "pkcs8",
        format: "pem", // Human readable format
        // cipher: 'aes',   // How to lock, (optional). Provide it with passPhrase for extra protection key
        // passPhrase: 'my secret key'  // secret passKey/password you must use when decrypting
    },
});

// console.log(publicKey);
// console.log(privateKey);

export default { privateKey, publicKey };
