import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

function Wallet() {
    const isUserLoggedIn = false;
    const navigate = useNavigate();

    useEffect(() => {
        if(!isUserLoggedIn) {
            alert("برای ورود به بخش کیف پول اول ثبت نام کنید")
            navigate("/login")
        }
    },[isUserLoggedIn , navigate])
    if(!isUserLoggedIn) {
        return null;
    }
    return (
        <div>
            <h1>Profile</h1>
        </div>
    )
}

export default Wallet;