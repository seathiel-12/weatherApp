const API_URL="localhost:4000"

export default async function fetchCountry(by:string, location:string){
    if (!by || !location) return null;
    return await fetch(`http://${API_URL}/locations?${by}=${location}`).then(res=>res.json())
}