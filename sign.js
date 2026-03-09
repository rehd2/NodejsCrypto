import { createSign, createVerify } from "crypto";
import { publicKey, privateKey } from "./keypair";

// colors
const textRed = "\x1b[31m";
const textYellow = "\x1b[33m";
const endColor = "\x1b[0m";
const lineBreak = "\n";

const message = "This data must be sighed";

/// SIGN

const signer = createSign("rsa-sha256").update(message); // give the algorithem and message to sign

const signature = signer.sign(privateKey, "hex"); // create signature with private key

/// VARIFY

const verifier = createVerify("rsa-sha256").update(message); // give the algorithem and message to varify

const isVarified = verifier.verify(publicKey, signature, "hex"); // varify with public key and signature

console.log(lineBreak);
console.log(`${textYellow} Signature: ${endColor} ${signature}`);
console.log(`${textYellow} IsVarified: ${endColor} ${isVarified}`);
console.log(lineBreak);
