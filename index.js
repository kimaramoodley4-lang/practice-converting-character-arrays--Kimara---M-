// Task 1: Decode the Following Reversed Messages
let msg1 = " lyako eb ll'uoy dna ,gniog peeK !sgnittes fo yteirav a ni slliks gnidoc esu osla nac uoY !ti teg ll'uoy ,tsisrep uoy fi tub ,tsrif ta drah mees yam gnidoC";
let msg2 = "lecitcarp htiw retteb teg ll'uoy ,emit ekaT .tsrif ta drah leef lliw gnitirw edoc tuB";
let msg3 = "!elpoep rehto morf tnereffid on era uoy ,elbuort evah uoy fi .lanoisseforp a ekil leef ot evah t'nod uoY";
let msg4 = ".rettam llits yeht ,smargorp llams etirw ylno nac uoY fl .tnemom tcefrep eht rof tiaw t'noD .yadot trats tsuj";

// Function to handle the decoding logic
function decode(message) {
    return message.split("").reverse().join("");
}

console.log("Message 1 decoded:", decode(msg1));
console.log("Message 2 decoded:", decode(msg2));
console.log("Message 3 decoded:", decode(msg3));
console.log("Message 4 decoded:", decode(msg4));

// Task 2: Write your own reverse messages
let myInspiration = "Progress is not linear, keep showing up.";
let myInspiration2 = "Your only limit is your mind.";

let reversed1 = myInspiration.split("").reverse().join("");
let reversed2 = myInspiration2.split("").reverse().join("");

console.log("Original 1:", myInspiration);
console.log("Reversed 1:", reversed1);
console.log("Original 2:", myInspiration2);
console.log("Reversed 2:", reversed2);
