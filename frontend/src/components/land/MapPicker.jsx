import { MapContainer, Marker, TileLayer, useMapEvents } from "react-leaflet";

const MapClickHandler = ({ onSelect }) => {
  useMapEvents({
    click(event) {
      const { lat, lng } = event.latlng;
      onSelect({ latitude: lat, longitude: lng });
    }
  });
  return null;
};

const MapPicker = ({ coordinates, onSelect }) => {
  const center = coordinates?.latitude
    ? [coordinates.latitude, coordinates.longitude]
    : [20.5937, 78.9629];

  return (
    <div className="h-[360px] overflow-hidden rounded-[28px] border border-white/30 dark:border-white/10">
      <MapContainer center={center} zoom={5} scrollWheelZoom className="z-0">
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        <MapClickHandler onSelect={onSelect} />
        {coordinates?.latitude ? <Marker position={[coordinates.latitude, coordinates.longitude]} /> : null}
      </MapContainer>
    </div>
  );
};

export default MapPicker;
