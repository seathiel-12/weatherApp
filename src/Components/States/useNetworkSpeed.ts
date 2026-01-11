import { useEffect, useState } from "react";

export default function useNetworkSpeed(setloading:React.Dispatch<React.SetStateAction<boolean>>){
    const [networkSpeed, setNetworkSpeed] = useState({
        downlink: null,
        effectiveType: '',
        rtt: null,
        saveData: null
    });
    const connection = navigator.connection || navigator.mozConnection || navigator.webkitConnection;
    
    if(!connection) return;

    const updateConnection = ()=>{
            setNetworkSpeed({
                downlink: connection.downlink,
                effectiveType: connection.effectiveType,
                rtt: connection.rtt,
                saveData: connection.saveData
            });
            setloading(connection.effectiveType === "2g" || connection.effectiveType === "slow-2g");
        }
    useEffect(()=>{
        connection.addEventListener('change', updateConnection);
        updateConnection();
        return ()=>connection.removeEventListener('change', updateConnection)
    },[]);
    
    return networkSpeed
}