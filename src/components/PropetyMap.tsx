import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import L from "leaflet";

// Fix default marker icon path
delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl:
    "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
  iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
  shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
});

export default function PropertyMap({ lat, lng, propertyType, propertyZone } : any) {
  return (
    <div className="w-full h-[400px] rounded-md overflow-hidden shadow ">
      <MapContainer
        center={[lat, lng]}
        zoom={20}
        scrollWheelZoom={false}
        style={{ height: "100%", width: "100%" }}
        className="z-40"
      >
        <TileLayer
          attribution='&copy; <a href="https://osm.org/copyright">OpenStreetMap</a>'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        <Marker position={[lat, lng]}>
          <Popup>{propertyType};&nbsp;{propertyZone}</Popup>
        </Marker>
      </MapContainer>

    </div>
  );
}
