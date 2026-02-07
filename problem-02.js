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