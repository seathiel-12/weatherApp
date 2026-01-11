import { useContext, useEffect, useState } from 'react'
import search from '/src/assets/weather-app-main/assets/images/icon-search.svg'
import OpenMeteo from '../OpenMeteo/OpenMeteo'
import fetchCountry from '../../../Utils/fetchCountry';
import { NeedsContext } from '../../../App';
import { useNavigate } from 'react-router';

export default function SearchBar(){
    const API_URL="localhost:4000"
    const [location, setLocation] = useState('');
    const [searchBy, setSearchBy] = useState('')
    const [suggestions, setSuggestions] = useState([]);
    const [focus, setFocus] = useState(false);
    const {loading} = useContext(NeedsContext);
    const navigator = useNavigate();
    useEffect(()=>{
          async function fetchCountry(by, location){
            if (!by || !location) return null;
            
            if(!loading){
                const result = await fetch(`http://${API_URL}/locations?${by}=${location}`).then(res=>res.json())
                if(result)
                    setSuggestions(result);
            }
            return;
        }
        fetchCountry(searchBy, location);
        
    }, [location]);
    window.onclick = (e)=>{
        if(!location && e.target.contains(document.querySelector('.search')))
            setFocus(false);
    }

    const reset = ()=> {
        setLocation('');
        setSuggestions([]);
        setSearchBy('')
    }

    return (
    <form onSubmit={(e)=> {
        e.preventDefault();
        if(location && !loading)
            navigator('error');
        }} className="flex flex-col sm:flex-row gap-4 m-auto w-full my-10 justify-center relative px-4">
            <div className="sm:w-[450px] relative search">
                {searchBy && <div onClick={()=> setSearchBy('')} className='absolute right-0 p-1 top-[4px] bg-(--bg-blue-600) rounded-full px-4 scale-80 border border-gray-600 cursor-pointer hover:bg-gray-600'>{searchBy}</div>}

                <img src={search} alt="search" className='absolute top-[9px] left-5' />
                <input onFocus={()=>setFocus(true)} onChange={(e)=>{
                    if(searchBy){
                        setLocation(e.target.value.replace('Choose one of the options below!', ''))
                    }else{
                        setLocation('Choose one of the options below!')
                    }
                    }} type="search" id="search" className="w-full bg-(--bg-blue-800) py-[7px] pl-13 pr-5 rounded-lg" name="search" placeholder="Search for a place" value={location}/>

                {focus && (!loading ? <div className='absolute left-0 w-full mt-2 z-2'>
                    {!searchBy ? <div className='flex gap-2 text-center p-2 rounded-lg bg-(--bg-blue-800) w-full border border-gray-700'>
                        <option onClick={()=>{
                            reset();
                            setSearchBy('country')}} className='w-1/2 bg-(--bg-blue-600) py-7 rounded-lg cursor-pointer duration-100 hover:bg-gray-500 hover:scale-95' value="country">By Country</option>
                        <option onClick={()=>{
                            reset();
                            setSearchBy('city')}} className='w-1/2 py-7 bg-(--bg-blue-600) rounded-lg cursor-pointer duration-100 hover:bg-gray-500 hover:scale-95' value="city ">By City</option>
                    </div> : (!location ? <div className='text-center rounded-lg bg-(--bg-blue-800) w-full border border-gray-700 py-7'>
                       <p className='text-xl'>Search for a location</p> 
                        </div> : ( !(suggestions.length > 0) ? <div className='text-center rounded-lg bg-(--bg-blue-800) w-full border border-gray-700 py-7'><p className='text-xl'>No results found!</p></div> : <div className='py-2 px-1 pl-3 rounded-lg bg-(--bg-blue-800) w-full border border-gray-700 overflow-y-scroll max-h-[500px]'>{[suggestions].flat(Infinity).map((sug, i)=><div key={i} className='p-2 cursor-pointer hover:bg-(--bg-blue-700) rounded-lg'><p>{sug.country + ", " + sug.city}</p>
                    <span className='text-gray-500 text-sm'>Latitude: {sug.latitude} &nbsp; &nbsp; Longitude: {sug.longitude}</span>
                    </div>)}</div>) )} 
                </div>: <div className='absolute bg-(--bg-blue-800) left-0 z-2 w-full rounded-lg text-center mt-2'> <p className='w-2/3 m-auto py-5'>Network issue has been encountered. Please try again later.</p></div> )}
            </div>
        <button className="sm:w-max w-full bg-blue-800 py-[7px] px-4 rounded-lg hover:opacity-70" type="submit">Search</button>
    </form>)
}