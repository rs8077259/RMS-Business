import { MapContainer, TileLayer, Marker, Popup, useMapEvents, useMap } from 'react-leaflet'
import 'leaflet/dist/leaflet.css'
import { useEffect, useState,type Dispatch,type SetStateAction } from 'react'
import axios from 'axios'

export type latlong = {
  lat: number,
  lng:number
}

function MapEventHandler({ setMarkerPosition,latlng }:{setMarkerPosition:Dispatch<SetStateAction<latlong|null>>,latlng:latlong|null}) {
  useMapEvents({
    click(e) {
      setMarkerPosition!(e.latlng)
    },

  })
  const map = useMap();
  if(latlng)
    map.flyTo(latlng,17)
  return null
}
type location_detail = {
  display_name: string,
  address:Address|null
}
async function fetch_location_ditail(markerPosition: null | latlong) {
  if(markerPosition){
    const response = await axios.get(`https://nominatim.openstreetmap.org/reverse?lat=${markerPosition?.lat}&lon=${markerPosition?.lng}&format=jsonv2`)
    return { display_name:response.data.display_name,address:response.data.address }
  }
  return { display_name:"position not found",address:null}
}


export type Address = {
  amenity?: string
  house_number?:string
  //
  village?: string,
  locality?: string,
  residential?:string
  neighbourhood?: string,
  road?:string,
  //
  suburb?:string,
  county?:string,
  //
  hamlet?:string,
  city_district?: string,
  sub_district?:string,
  town?: string,
  city?: string,

  state_district?: string,
  district?:string,
  state: string

  postcode?:number
}
type OSMType = {
  markerPosition: latlong | null,
  setMarkerPosition: Dispatch<SetStateAction<latlong | null>>,

  setAddress?: Dispatch<SetStateAction<Address | null>>
  className?:string
}

//markerPosition can be null a value of latlong
export default function OSMComponent({ markerPosition, setMarkerPosition, setAddress,className }: OSMType) {
  const [displayName, setDisplayName] = useState('');
  useEffect(function () {
    fetch_location_ditail(markerPosition).then((detail: location_detail) => {
      setDisplayName(detail.display_name)
      if (setAddress)
        setAddress (detail.address)
    })
  },[markerPosition])

  return (
    <div>
      <MapContainer  center={markerPosition||[20,0]} zoom={5}  maxZoom={18} minZoom={0} scrollWheelZoom={true} className={className}

      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        {markerPosition && <Marker position={markerPosition}>
          <Popup>
            {displayName}
          </Popup>
        </Marker>}
        <MapEventHandler setMarkerPosition={setMarkerPosition} latlng={markerPosition} />
      </MapContainer>

    </div>
  )
}
