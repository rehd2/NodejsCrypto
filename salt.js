import { scryptSync, randomBytes, timingSafeEqual } from "crypto";

// colors
const textRed = "\x1b[31m";
const textGreen = "\x1b[32m";
const textYellow = "\x1b[33m";
const endColor = "\x1b[0m";
const lineBreak = "\n";

/// SALTING

// fake Database ---
const usersDatabase = [
    {
        email: "user@gmail.com",
        password:
            "3c17d62d8d4b73cc957e8e76d274f247:f37df74782f41d9a5d0df34a85fbf5474e170cebc6df957a152669d34f3c9157b1f2e8c569d99e86982bb819fb87704c43f0e0d4b21187e5b6bf34d19fa5557e",
    },
    {
        email: "user2@gmail.com",
        password:
            "bc7b586d030ad8d5d1252c7631808709:00c1496088318e65c5efbd1b19e977e1028ba63cf2c51fc7a47f1ec343642ee17bc067221490d7fd11979ead14fdb1e97d490e890ebaef4dc2718843b2dd6d85",
    },
];
// --- ---

function signup(email, password) {
    // Create random strings ( 16 characters ). and changed to hex
    const salt = randomBytes(16).toString("hex");

    // creates a hash
    const hashedPassword = scryptSync(password, salt, 64).toString("hex");

    // concat both salt and hash: main full password ... Adding the colon so we use to seperate salt from hash in LOGIN function
    const fullPassword = `${salt}:${hashedPassword}`;

    console.log(lineBreak);
    console.log("// SIGNUP");
    console.log(`${textYellow} Salt: ${endColor} ${salt}`);
    console.log(`${textYellow} Hashed: ${endColor} ${hashedPassword}`);
    console.log(`${textYellow} Full_Password: ${endColor} ${fullPassword}`);
    console.log(lineBreak);

    // const test = scryptSync('12345', 'Hello', 64).toString('hex')          // this is to test that with scryptSync, given the same 'password' and the same 'salt' if the output is the same and yes it is.
    // console.log(test)
}

function logIn(email, password) {
    // iterates the users array and find's a user with matching email
    const user = usersDatabase.find((user) => user.email === email);

    // seperates the salt and the hashed password so to use the salt
    const [salt, key] = user.password.split(":");

    // creates a hash with the given user password so to compare password when mixed with salt
    const hashedBuffer = scryptSync(password, salt, 64);

    const fullHashedBuffer = `${salt}:${hashedBuffer.toString("hex")}`;
    console.log("// LOGIN");
    // we could do:
    /*
    if (fullHashedBuffer === user.password) {
        console.log(`${textGreen} Password Matched ${endColor}`);
        console.log(lineBreak);
    } else {
        console.log(`${textRed} wrong password!!!! ${endColor}`);
        console.log(lineBreak);
    }
    */
    // but that gives access to timing attacts, where people guess the right password based on the time it took to compare each password
    // so we handle it more safely using the timingSafeEqual in nodejs crypto

    const keyBuffer = Buffer.from(key, "hex"); // convert the Hex 'key' to buffer

    const isMatch = timingSafeEqual(hashedBuffer, keyBuffer);

    if (isMatch) {
        console.log(`${textGreen} Password Matched ${endColor}`);
        console.log(lineBreak);
    } else {
        console.log(`${textRed} wrong password!!!! ${endColor}`);
        console.log(lineBreak);
    }
}

signup("user@gmail.com", "123456789");
logIn("user@gmail.com", "12345678");
