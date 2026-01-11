import CWeather from "../CWeather/CWeather";
import DForcast from "../DForecast/DForecast";
import HForecast from "../HForecast/HForecast";
import SearchBar from "/src/Components/ui/SearchBar/SearchBar";


export default function Main(){
    return (
        <div>
            <h1 className="font-bold">How's the sky looking today?</h1>

            <SearchBar/>

            <div className="sm:flex gap-7 justify-center m-auto">
                <div className="px-4 sm:px-0 sm:w-(--daily-forecast-size-desktop)">
                    <CWeather/>
                    <DForcast/>
                </div>
                <HForecast/>
            </div>
            
        </div>
    )
}