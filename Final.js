Problem-1
function newPrice(currentPrice, discount) {
    
    if (typeof currentPrice !== "number" || typeof discount !== "number") {
        return "Invalid";
    }

    if (discount < 0 || discount > 100) {
        return "Invalid";
    }

    let discountAmount = (currentPrice * discount) / 100;
    let finalPrice = currentPrice - discountAmount;

    return finalPrice.toFixed(3);

}


Problem-2
function validOtp(otp) {

        // invalid-String
    if (typeof otp !== "string") {
        return "Invalid";
    }
        // Otp-leanth
    if (otp.length !== 8) {
        return false;
    }
        // ph-start 
    if (!otp.startsWith("ph-")) {
        return false;
    }
    // return 
    return true;
}


Problem-3
function finalScore (omr) {

    // input jodi object na hoy
    if (typeof omr !== "object" || omr === null || Array.isArray(omr)) {
        return "Invalid";
    }
    
    let right = omr.right;
    let wrong = omr.wrong;
    let skip = omr.skip;

    if (typeof right !== "number" || typeof wrong !== "number" || typeof skip !== "number") {
    return "Invalid";
    }

    // if total not 100
    if (right + wrong + skip !== 100) {
        return "Invalid";
    }

    let rightScore = right * 1;

    let wrongScore = wrong * 0.5;

    //Total score 
    let totalScore = rightScore - wrongScore;

    // Rounded- Retrun
    return Math.round  (totalScore);
}


Problem-4
function gonoVote(array) {

    // Array-invalid
    if (!Array.isArray(array)) {
        return "Invalid";
    }

    let ha = 0;
    let na = 0;
    
    // for- x = 0
    for (let x = 0; x < array.length; x++) {
        if (array[x] === "ha") {
            ha++;
        }
        if (array[x] === "na") {
            na++;
        }
    }
    // if-true
    if (ha > na) {
        return true;

        // if-equal
    } else if (ha === na) {
        return "equal";

        // if-false
    } else {
        return false;
    }
}


Problem-5
function analyzeText(str) {
     // string - invalid
    if (typeof str !== "string") {
        return "Invalid";
    }

    // string 
    if (str.trim() === "") {
        return "Invalid";
    }

    let words = str.split(" ");

    // big- variable
    let longestWord = "";

    
    for (let x = 0; x < words.length; x++) {

        // longWord
        if (words[x].length > longestWord.length) {
            longestWord = words[x];
        }
    }

    // space-total character
    let withoutSpace = str.split(" ").join("");

    let totalChar = withoutSpace.length;

    // object- retrun
    return {
        longwords: longestWord,
        token: totalChar
    };
}