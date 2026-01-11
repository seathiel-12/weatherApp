import { useContext } from "react"
import { NeedsContext } from "../../../App"

export default function DForcast(){
    const days = {
        Tue:{
            img: 'rain',
            values:[68,57],
        },
        Wed:{
            img:'drizzle',
            values:[70,59]
        },
        Thu:{
            img:'sunny',
            values:[75,57]
        },
        Fri:{
            img:'partly-cloudy',
            values:[77,55]
        }, 
        Sat:{
            img:'storm',
            values:[70,59]
        }, 
        Sun:{
            img:'snow',
            values:[77, 61]
        }, 
        Mon:{
            img:'fog',
            values:[75,59]
        }
    }
    const {loading} = useContext(NeedsContext);

    return (
        <div className="mt-5">
            <h3 className="mb-3">Daily forecast</h3>
            <div className="flex flex-wrap sm:flex-nowrap gap-4 sm:gap-2 w-full text-sm">
                {Object.entries(days).map((day, i)=> 
                <div key={i} className={"bg-(--bg-blue-800) w-[30%] sm:w-1/7 rounded-lg text-center py-2 sm:px-0 px-3 border border-gray-700 " + (!loading ? "" : "loading")}>
                    {!loading ? <div><p>{Object.keys(days)[i]}</p>
                    <img width={60} className="m-auto" src={"/src/assets/weather-app-main/assets/images/icon-" + day[1].img + '.webp'} alt={day[1].img} />
                    <div className="flex justify-between p-1">
                        <p>{day[1].values[0]}°</p>
                        <p>{day[1].values[1]}°</p>
                    </div></div>  : <p className="text-2xl py-10">---</p>}
                </div>)}
                
            </div>
        </div>
    )
}