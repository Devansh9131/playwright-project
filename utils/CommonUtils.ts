import cryptoJs from 'crypto-js';
import { error } from 'console';
export default class CommonUtils{

    private secretKey: string;

    /**
     * Initializing Secret Key
     */
    constructor(){
        // this.secretKey = process.env.SECRET_KEY ? process.env.SECRET_KEY : "";
        if (process.env.SECRET_KEY){
            this.secretKey = process.env.SECRET_KEY;
        }else{
            throw error("Please provide Secret Key while starting execution.")
        }
    }

    /**
     * Providing Encrypted data for string
     * @param data 
     * @returns encryptedData
     */
    public encryptData(data: string){
        const encryptedData = cryptoJs.AES.encrypt(data, this.secretKey).toString();
        console.log(encryptedData);
        return encryptedData;
    }

    /**
     * Providing Decrypting data in string format
     * @param encData 
     * @returns decryptedData
     */
    public decryptedData(encData: string){
        const decryptedData = cryptoJs.AES.decrypt(encData, this.secretKey).toString(cryptoJs.enc.Utf8);
        return decryptedData;
    }
}