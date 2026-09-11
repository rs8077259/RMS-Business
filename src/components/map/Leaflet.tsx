import { MapContainer, TileLayer, Marker, Popup, useMapEvents, useMap,GeoJSON } from 'react-leaflet'
import 'leaflet/dist/leaflet.css'
import { useEffect, useState,type Dispatch,type SetStateAction } from 'react'
import { fetch_location_ditail } from '@/utils/fetchLocation'
import indianGeoJson from '@/assets/india.json'
import type { FeatureCollection } from 'geojson'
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
    map.setView(latlng,17)
  return null
}
export type location_detail = {
  display_name: string,
  address:Address|null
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
  className?:string
}

//markerPosition can be null a value of latlong
export default function OSMComponent({ markerPosition, setMarkerPosition,className }: OSMType) {
  const [displayName, setDisplayName] = useState('');
  useEffect(function () {
    fetch_location_ditail(markerPosition).then((detail: location_detail) => {
      setDisplayName(detail.display_name)
    })
  },[markerPosition,setMarkerPosition])

  return (
    <div className='py-3'>
      <MapContainer  center={markerPosition||[25.20494,77.871093]} zoom={4}  maxZoom={18} minZoom={0} scrollWheelZoom={true} className={className}

      >
        <TileLayer className='z-0'
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        {markerPosition && <Marker position={markerPosition}>
          <Popup>
            {displayName}
          </Popup>
        </Marker>}
        <MapEventHandler setMarkerPosition={setMarkerPosition} latlng={markerPosition} />
        <GeoJSON data={indianGeoJson as FeatureCollection} style={{color:'black',weight:1,fill:false}}/>
      </MapContainer>

    </div>
  )
}
