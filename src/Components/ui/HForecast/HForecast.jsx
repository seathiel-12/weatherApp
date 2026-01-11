import { useContext, useState } from "react"
import { NeedsContext } from "../../../App";

export default function HForecast(){
    const iconPath = '/src/assets/weather-app-main/assets/images/icon-'
    const imgs = ['overcast', 'partly-cloudy', 'sunny', 'overcast', 'snow', 'fog', 'snow', 'overcast']
    const [isDayClicked, setIsDayClicked] = useState(false);
    const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
    const today = days.find(day=>day.slice(0, 2) === new Date().toDateString().slice(0,2))
    const {loading} = useContext(NeedsContext);
    return (
        <div className="sm:mt-0 sm:mx-0 mt-5 mx-4 sm:w-(--hourly-forecast-size-desktop) p-3 rounded-lg bg-(--bg-blue-800)">
            <div className="flex justify-between items-center">
                <h3>Hourly Forecast</h3>
                <div className="relative">
                    <button onClick={() => setIsDayClicked(!isDayClicked)} className="flex items-center gap-2 rounded-lg px-3 py-[5px] bg-(--bg-blue-600) text-sm">
                        <span>{!loading ?today : "--"}</span>
                        <img src={iconPath+'dropdown.svg'}alt="dropdown" />
                    </button>
                    {isDayClicked && <div className="p-1 w-[170px] rounded-lg bg-(--bg-blue-700) border border-gray-600 mt-2 absolute right-0 z-1">
                        {days.map((day, i) => {
                            const isToday = new Date().toDateString().startsWith(day.slice(0,2))

                            return <div key={i} className={((isToday && !loading) ? 'bg-(--bg-blue-600) ' : 'hover:bg-(--bg-blue-600) ') + "p-1 rounded-lg mt-[1px] flex items-center justify-between cursor-pointer"}>{day}{(isToday && !loading) && <img src="/src/assets/weather-app-main/assets/images/icon-checkmark.svg" alt="checked" />}</div>})}
                    </div>}
                </div>
                
            </div>
            
            <div>
                {imgs.map((img, i) => {
                    
                    if(!loading)
                       return <div key={i} className="flex justify-between items-center rounded-lg p-1 my-2 border border-gray-700 bg-(--bg-blue-700) cursor-pointer px-3 hover:bg-gray-500 ">
                        <div className="flex items-center ">
                            <img width={35} src={iconPath+img+'.webp'} alt={img} />
                            <span>{3+i} PM</span>
                        </div>
                        <p>{Math.random().toFixed()*4 + 64}°</p>
                     </div>

                     return <div key={i} className="rounded-lg bg-(--bg-blue-700) cursor-pointer flex items-center justify-center my-2">
                        <img className="py-[14.5px] animate-spin scale-120" src={iconPath + "loading.svg"} alt="loading" />
                     </div>
                })}
            </div>
        </div>
    )
}