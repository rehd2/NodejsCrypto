import { createHash } from "crypto";

// colors
const textRed = "\x1b[31m";
const textYellow = "\x1b[33m";
const endColor = "\x1b[0m";
const lineBreak = "\n";

let secret = "This is super secret!";

// Hash function
function hash(input) {
    return createHash("sha256").update(input).digest("hex"); // For hashing, there are different algorithns that can hash data, we used 'sha256' here and seted the output to be in HEX
}

const hashed = hash(secret);

console.log(lineBreak);
console.log(`${textYellow} input: ${endColor} ${secret}`);
console.log(`${textYellow} hashed: ${endColor} ${hashed}`);
console.log(lineBreak);
