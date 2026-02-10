 /**
   * Encrypts (hashes) sensitive data using AWS KMS.
   * @param {string} plaintext - The data to encrypt.
   * @returns {Promise<string>} - Encrypted Base64 string.
  */
 
 async encryptData(plaintext: any): Promise<string> {
     try {

      if(typeof plaintext !== "string") plaintext = JSON.stringify(plaintext);

         if (!plaintext) throw new Error("No data provided for encryption");
 
         // Initialize AWS KMS
         const { accessKeyId, secretAccessKey, awsKms, region } = awsAccountConfig;
         const kms = new AWS.KMS({
             region: region || "ap-south-1",
             credentials: { accessKeyId, secretAccessKey }
         });
 
         // Encrypt data
         const { CiphertextBlob } = await kms.encrypt({
             KeyId: awsKms,
             Plaintext: Buffer.from(plaintext, "utf-8")
         }).promise();
 
         if (!CiphertextBlob) throw new Error("Encryption failed, no CiphertextBlob returned");
 
         const encryptedBase64 = CiphertextBlob.toString("base64");
        
         return encryptedBase64;

     } catch (error) {
         console.error("Encryption Error:", error);
         throw new Error("Encryption failed");
     }
 }


/**
 * Decrypts encrypted data using AWS KMS.
 * @body {string} encryptedBase64 - The encrypted Base64 string.
 * @returns {Promise<string>} - Decrypted original text.
 */
    
async decryptData(encryptedBase64: string): Promise<string> {
    try {

        if (!encryptedBase64) throw new Error("No data provided for decryption");

        // **🔹 Validate Base64 format** (Prevent invalid data from causing issues)
        if (!/^[A-Za-z0-9+/=]+$/.test(encryptedBase64)) {
            throw new Error("Invalid Base64 input");
        }

        // Initialize AWS KMS
        const { accessKeyId, secretAccessKey, region } = awsAccountConfig;
        const kms = new AWS.KMS({
            region: region || "ap-south-1",
            credentials: { accessKeyId, secretAccessKey }
        });

        // Decode base64 before passing to KMS
        const encryptedBuffer = Buffer.from(encryptedBase64, "base64");

        // Decrypt data
        const { Plaintext } = await kms.decrypt({
            CiphertextBlob: encryptedBuffer
        }).promise();

        if (!Plaintext) throw new Error("Decryption failed, no Plaintext returned");

        return Plaintext.toString("utf-8");

    } catch (error) {
        console.error("Decryption Error:", error);
        throw new Error("Decryption failed");
    }
}

async  testKms(original) {
    const originalText = original;
    
    console.log("Original Text:", originalText);

    const encrypted = await this.encryptData(originalText);
    console.log("Encrypted Text:", encrypted);

    const decrypted = await this.decryptData(encrypted);
    console.log("Decrypted Text:", decrypted);
    return {encrypted, decrypted}
}

