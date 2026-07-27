import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

function Login({setIsUserLoggedIn , isUserLoggedIn}) {
    const navigate = useNavigate();
    useEffect(() => {
        if(isUserLoggedIn) {
            navigate("/wallet")
        }
    }, [isUserLoggedIn])
    return (
        <div className="flex flex-col items-center justify-center">
            <h1 className="text-3xl font-bold text-red-500">صفحه ثبت نام</h1>
            <form action="#" className="mt-10 flex flex-col gap-y-10">
                <input type="text" placeholder="نام و نام خانوادگی" className="border-b-2 border-gray-500 p-2 focus:outline-0 focus:border-red-500 transition-all"/>
                <input type="number" placeholder="شماره تماس" className="border-b-2 border-gray-500 p-2 focus:outline-0 focus:border-red-500 transition-all"/>
                <input type="email" placeholder="ایمیل" className="border-b-2 border-gray-500 p-2 focus:outline-0 focus:border-red-500 transition-all"/>
                <button className="bg-red-500 p-1 text-white rounded-sm hover:text-red-500 hover:bg-white hover:border hover:border-red-500 transition-all cursor-pointer">ثبت</button>
            </form>
        </div>
    )
}

export default Login;