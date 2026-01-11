import { useContext } from 'react'
import sunny from '/src/assets/weather-app-main/assets/images/icon-sunny.webp'
import { NeedsContext } from '../../../App'
export default function CWeather(){
    
    const {loading} = useContext(NeedsContext);
    return (
    <div className='w-full'>
        <div className={!loading? "w-full bg-center bg-[url(/src/assets/weather-app-main/assets/images/bg-today-large.svg)] bg-cover bg-no-repeat relative rounded-lg px-5" : "w-full rounded-lg bg-(--bg-blue-700)"}>
            { !loading ? <div className='flex h-max my-auto items-center py-17'>
                <div className='w-5/7'>
                    <p>Berlin, Germany</p>
                    <p className='text-[0.67rem] text-(--bg-blue-300)'>Tuesday, Aug 5 2025</p>
                </div>
                <img src={sunny} alt="sun" className='w-[55px]' />
                <p className='text-6xl ml-10'>68°</p>
            </div> : <div className='py-20 my-auto flex flex-col items-center justify-center scale-130'>
                <img className='animate-spin' src="/src/assets/weather-app-main/assets/images/icon-loading.svg" alt="loading" />
                <p>Loading</p>
            </div> }
        </div>

        <div className='w-full flex sm:flex-nowrap flex-wrap gap-2 mt-6'>
            <div className='w-[48.5%] sm:w-1/4 bg-(--bg-blue-800) p-2 rounded-lg border border-gray-700'>
                Feels like
                <p className='text-xl mt-3'>{!loading ? "64°": "..."}</p> 
            </div>
            <div className='w-[48.5%] sm:w-1/4 bg-(--bg-blue-800) p-2 rounded-lg border border-gray-700'>
                Humidity 
                <p className='text-xl mt-3'>{!loading ? "46%" : "..."}</p>
            </div>
            <div className='w-[48.5%] sm:w-1/4 bg-(--bg-blue-800) p-2 rounded-lg border border-gray-700'>
                Wind 
                <p className='text-xl mt-3'>{!loading ? "9 mph": "..."}</p>
            </div>
            <div className='w-[48.5%] sm:w-1/4 bg-(--bg-blue-800) p-2 rounded-lg border border-gray-700'>
                Precipitation
                <p className='text-xl mt-3'>{!loading ? "0 in" : "..."}</p>
            </div>
        </div>
    </div>
    )
}