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