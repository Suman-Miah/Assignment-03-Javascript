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