import type { latlong } from "@/components/map/Leaflet"
import axios from "axios"

export async function fetch_location_ditail(markerPosition: null | latlong) {
  if(markerPosition){
    const response = await axios.get(`https://nominatim.openstreetmap.org/reverse?lat=${markerPosition?.lat}&lon=${markerPosition?.lng}&format=jsonv2`)
    return { display_name:response.data.display_name,address:response.data.address }
  }
  return { display_name:"position not found",address:null}
}
