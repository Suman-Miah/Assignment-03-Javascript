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