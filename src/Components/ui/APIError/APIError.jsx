import { useNavigate } from "react-router"

export default function APIError(){
    const navigator = useNavigate();
    return <div className="text-center w-[60%] md:w-[50%] lg:w-[25%] m-auto mt-20 scale-120">
        <img className="m-auto" src="/src/assets/weather-app-main/assets/images/icon-error.svg" alt="" />

        <h1 className="text-2xl my-5">Something went wrong</h1>
        <p>We couldn't connect to the server (API error). Please try again in a few moments.</p>

        <div onClick={()=>{
            navigator('/');
            location.reload();
        }} className="cursor-pointer hover:opacity-70 flex items-center gap-2 rounded-lg p-2 bg-(--bg-blue-700) mt-5 w-max m-auto">
            <img src="/src/assets/weather-app-main/assets/images/icon-retry.svg" alt="" />
            Retry
        </div>
    </div>
}