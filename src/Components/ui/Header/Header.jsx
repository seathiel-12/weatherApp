import logo from '/src/assets/weather-app-main/assets/images/logo.svg'
import unit from '/src/assets/weather-app-main/assets/images/icon-units.svg'
import dropdown from '/src/assets/weather-app-main/assets/images/icon-dropdown.svg'
import { useContext, useState } from 'react'
import { NeedsContext } from '../../../App'


export default function Header() {
    const [isUnitOpened, setIsUnitOpened] = useState(false)
    const {units} = useContext(NeedsContext);

    return (
        <header className="flex items-center justify-between py-8 px-4 sm:px-16"> 
            <img src={logo} alt="logo" />
            <div className='relative'>
                <button onClick={()=>setIsUnitOpened(!isUnitOpened)} className="flex gap-2 rounded-lg bg-(--bg-blue-700) py-1 px-2 cursor-pointer">
                    <img src={unit} alt="unit" />
                    <span>Units</span>
                    <img src={dropdown} alt="dropdown" />
                </button>
                {isUnitOpened && <div className='p-2 bg-(--bg-blue-800) w-[200px] rounded-lg absolute right-0 mt-3 border border-gray-700 z-2'>
                    <h2>Switch to imperial</h2>

                    <div className='my-3'>
                        <p className='mb-2 text-sm text-gray-600 font-medium'>Temperature</p>
                        {['Celsius (°C)', 'Fareinheit (°F)'].map(temp => {

                            const isChecked = temp.toLowerCase().includes(units.temperature);

                            return <div key={temp} className={'mt-[1px] cursor-pointer  p-1 rounded-lg flex justify-between items-center ' + ( isChecked ? 'checked':'hover:bg-(--hover-elements)')}>{temp} {isChecked && <img src="/src/assets/weather-app-main/assets/images/icon-checkmark.svg" alt="checked" />} </div>
                        } )}
                    </div>
                    <hr className='border-(--bg-blue-600)' />
                    <div className='my-3'>
                        <p className='mb-2 text-sm text-gray-600 font-medium'>Wind speed</p>
                        {['km/h', 'mph'].map(wind => {
                            
                            const isChecked = wind.toLowerCase().includes(units.wind);

                            return <div key={wind} className={'mt-[1px] cursor-pointer p-1 rounded-lg flex justify-between items-center ' + (isChecked ? 'checked':'hover:bg-(--hover-elements)')}>{wind} {isChecked && <img src="/src/assets/weather-app-main/assets/images/icon-checkmark.svg" alt="checked" />}</div>})}
                    </div>

                    <hr className='border-(--bg-blue-600)' />
                    
                    <div className='my-3'>
                        <p className='mb-2 text-sm text-gray-600 font-medium'>Precipitation</p>
                        {['Millimeters (mm)', 'Inches (in)'].map(prec => {
                            
                            const isChecked = prec.toLowerCase().includes(units.precipitation);
                            
                            return <div key={prec} className={ 'mt-[1px] cursor-pointer p-1 rounded-lg flex justify-between items-center ' + (isChecked ? 'checked':'hover:bg-(--hover-elements)')}>{prec} {isChecked && <img src="/src/assets/weather-app-main/assets/images/icon-checkmark.svg" alt="checked" />}</div>})}
                    </div>

                    </div>}
            </div>
            
        </header>
        )
    }