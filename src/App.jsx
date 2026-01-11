import { useState, createContext, useEffect } from 'react'
import './App.css'
import Header from './Components/ui/Header/Header'
import { Outlet } from 'react-router';
import useNetworkSpeed from './Components/States/useNetworkSpeed';

export const NeedsContext = createContext();

function App() { 
  const [loading, setLoading] = useState(false);
  const network = useNetworkSpeed(setLoading);

  const needs= {
    units:{
      temperature: 'celsius',
      wind: 'km/h',
      precipitation: 'mm'
    },
    connection: network,
    loading:loading
  }
  
  return (
      <NeedsContext.Provider value={needs}>
          <Header/>
          <Outlet/>
      </NeedsContext.Provider> 
  )
}

export default App
