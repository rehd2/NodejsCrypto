import { publicEncrypt, privateDecrypt } from "crypto";
import { publicKey, privateKey } from "./keypair";

// colors
const textRed = "\x1b[31m";
const textYellow = "\x1b[33m";
const endColor = "\x1b[0m";
const lineBreak = "\n";

const message = "The british are coming!!!";

/// Encrypt
const encryptedData = publicEncrypt(publicKey, Buffer.from(message));

/// Decrypt ( using Private key )

const decryptedData = privateDecrypt(privateKey, encryptedData);
// OR  ---

/*
const decryptedData = privateDecrypt({
    key: privateKey,
    passphrase: "your passPhrase | password here",
    encryptedData
})

// NOTE: Only if u enabled passPhrase and cipher while creating the key  --- ---
*/

console.log(lineBreak);
console.log(
    `${textYellow} Encrypted: ${endColor} ${encryptedData.toString("hex")}`,
);
console.log(
    `${textYellow} Decrypted: ${endColor} ${decryptedData.toString("utf-8")}`,
);
console.log(lineBreak);
