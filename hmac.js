import { createHmac } from "crypto";

const textRed = "\x1b[31m";
const textYellow = "\x1b[33m";
const endColor = "\x1b[0m";
const lineBreak = "\n";

const key = "super-secret!";
const message = "Don't eat tomatoes!";

const hmac = createHmac("sha256", key).update(message).digest("hex");

const key2 = "other-secret!";
const hmac2 = createHmac("sha256", key2).update(message).digest("hex");

console.log(lineBreak);
console.log(`${textYellow} Hmac1: ${endColor} ${hmac}`);
console.log(`${textYellow} Hmac2: ${endColor} ${hmac2}`);
console.log(lineBreak);

// with different key, hmac will create different hash
