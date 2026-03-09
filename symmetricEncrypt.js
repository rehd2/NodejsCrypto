import { createCipheriv, randomBytes, createDecipheriv } from "crypto";

// colors
const textRed = "\x1b[31m";
const textYellow = "\x1b[33m";
const endColor = "\x1b[0m";
const lineBreak = "\n";

/// Cipher

const message = "The British are coming!!!";

const keyHex = randomBytes(32).toString("hex");
const ivHex = randomBytes(16).toString("hex");

const key = Buffer.from(keyHex, "hex");
const iv = Buffer.from(ivHex, "hex");

/// Encrypt
///-------------------------

const cipher = createCipheriv("aes-256-gcm", key, iv);

let encryptedMessage = cipher.update(message, "utf-8", "hex");
encryptedMessage += cipher.final("hex");

const authTag = cipher.getAuthTag(); // get authTag ( later used for intergrity check )

/// Decrypt
///-------------------------

const decipher = createDecipheriv("aes-256-gcm", key, iv);

decipher.setAuthTag(authTag); // set authTag ///NOTE: provide it before decrypting

let decryptedMessage = decipher.update(encryptedMessage, "hex", "utf-8");
decryptedMessage += decipher.final("utf-8");

console.log(`${textYellow} KEY: ${endColor} ${keyHex}`);
console.log(`${textYellow} IV: ${endColor} ${ivHex}`);
console.log(`${textYellow} AuthTag: ${endColor} ${authTag.toString("hex")} `);
console.log(lineBreak);
console.log(`Encrypted: ${encryptedMessage}`);
console.log(`Decrypted: ${decryptedMessage}`);
console.log(lineBreak);
