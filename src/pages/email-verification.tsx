import axios from "axios";
import { useEffect, useState } from "react";

function EmailVerification(){
    //read tokenId from url query params
    const urlParams = new URLSearchParams(window.location.search);
    const tokenId = urlParams.get("tokenId");
    if(!tokenId){
        return <div>Invalid token</div>;

    }

    const [loading, setLoading] = useState(true);
    const [success, setSuccess] = useState(false);

    const handleEmailVerification = async () => {
        try {
            const backendUrl = 'http://localhost:5000/app/users/verify-email'; // replace with your backend URL
            await axios.post(backendUrl, {tokenId})
            setSuccess(true);
        } catch (error: any) {
            console.log("Error:", error.response?.data || error.message)
            setSuccess(false);
        }finally { setLoading(false);
        }
    };

useEffect(() =>{
    handleEmailVerification();
}, [tokenId]);

return (
    <div>
        {loading ?(
            <p>Verifying your email...</p>
        ) : success ? (
            <p>Your email has been successfully verified!</p>
        ) : (
            <p>Failed to verify your email. Please try again.</p>
        )}

    </div>

);
}

export default EmailVerification;