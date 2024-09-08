/*Since the map was loaded on client side,
we need to make this component client rendered as well*/
'use client'

//Map component Component from library

import {useState, useCallback, useEffect} from 'react';
import {GoogleMap, DrawingManager, Polygon, useLoadScript} from '@react-google-maps/api';

//Map's styling
const defaultMapContainerStyle = {
    width: '100%',
    height: '8rem',
    borderRadius: '0px 0px 0px 0px',
};
const deeff = {
    width: '100%',
    height: '24rem',
    borderRadius: '0px 0px 0px 0px',
};

//K2's coordinates
const defaultMapCenter = {
    lat: 28.247609,
    lng: 76.813755
}

//Default zoom level, can be adjusted
const defaultMapZoom = 14

//Map options
const defaultMapOptions = {
    tilt: 0,
    gestureHandling: 'auto',
    zoomControl: false,
    mapId: '57cd7eae29094e66'
};
type MapComponentProps = {
    polygonCoords: { lat: number; lng: number }[]; // Expecting an array of lat/lng objects
    height: string; // Add a height prop as a string, e.g., '24rem', '50vh', etc.
};

type PolygonData = {
    id: number;
    coordinates: { lat: number; lng: number }[];
};
interface AllPolygonsMapProps {
    polygons: PolygonData[];
    height: string;
}

export default function AllPolygonsMap({ polygons, height }: AllPolygonsMapProps) {
    const { isLoaded } = useLoadScript({
        googleMapsApiKey: process.env.NEXT_PUBLIC_GOOGLE_MAP_API as string,
        libraries: ['drawing'],
    });
    const dynamicMapContainerStyle = {
        ...defaultMapContainerStyle,
        height, // Use the height passed in props
    };

    if (!isLoaded) return <div>Loading...</div>;

    return (
        <GoogleMap
            mapContainerStyle={dynamicMapContainerStyle}
            center={defaultMapCenter}
            zoom={defaultMapZoom}
            options={defaultMapOptions}
        >
            {polygons.map((polygon) => (
                <Polygon
                    key={polygon.id}
                    path={polygon.coordinates}
                    options={{
                        fillColor: '#2196F3',
                        fillOpacity: 0.2,
                        strokeColor: '#2196F3',
                        strokeOpacity: 1,
                        strokeWeight: 2,
                        clickable: false,
                        draggable: false,
                        editable: false,
                    }}
                />
            ))}
        </GoogleMap>
    );
}

const MapComponent: React.FC<MapComponentProps> = ({ polygonCoords, height }) => {
    const [mapCenter, setMapCenter] = useState({ lat: 0, lng: 0 });
    const [mapZoom, setMapZoom] = useState(14);

    const dynamicMapContainerStyle = {
        ...defaultMapContainerStyle,
        height, // Use the height passed in props
    };

    useEffect(() => {
        if (polygonCoords.length > 0) {
            const bounds = new google.maps.LatLngBounds();
            polygonCoords.forEach((coord) => {
                bounds.extend(new google.maps.LatLng(coord.lat, coord.lng));
            });
            setMapCenter(bounds.getCenter().toJSON());
            setMapZoom(14);
        }
    }, [polygonCoords]);

    return (
        <GoogleMap
            mapContainerStyle={dynamicMapContainerStyle} // Apply dynamic style
            center={mapCenter}
            zoom={mapZoom}
            options={defaultMapOptions}
        >
            {polygonCoords.length > 0 && (
                <Polygon
                    path={polygonCoords}
                    options={{
                        fillColor: '#2196F3',
                        strokeColor: '#2196F3',
                        strokeOpacity: 0.8,
                        strokeWeight: 2,
                        fillOpacity: 0.35,
                        clickable: false,
                        editable: false,
                    }}
                />
            )}
        </GoogleMap>
    );
};


// Define the props for MapPro
interface MapProProps {
    onPolygonComplete: (coords: { lat: number; lng: number }[]) => void;
}

const MapPro: React.FC<MapProProps> = ({ onPolygonComplete }) => {
    const [polygonCoords, setPolygonCoords] = useState<{ lat: number; lng: number }[]>([]);

    // Callback when a polygon is completed
    const handlePolygonComplete = useCallback((polygon: google.maps.Polygon) => {
        const path = polygon.getPath();
        const coordinates = path.getArray().map((latLng: google.maps.LatLng) => ({
            lat: latLng.lat(),
            lng: latLng.lng(),
        }));
        setPolygonCoords(coordinates); // Set the polygon coordinates in state
        onPolygonComplete(coordinates); // Send the coordinates to the parent component
    }, [onPolygonComplete]);

    return (
        <GoogleMap
            mapContainerStyle={deeff}
            center={defaultMapCenter}
            zoom={defaultMapZoom}
            options={defaultMapOptions}
        >
            <DrawingManager
                options={{
                    drawingControl: true,
                    drawingControlOptions: {
                        // eslint-disable-next-line @typescript-eslint/ban-ts-comment
                        //@ts-expect-error
                        drawingModes: ['polygon'], // Only allow polygons to be drawn
                    },
                    polygonOptions: {
                        fillColor: '#2196F3',
                        strokeColor: '#2196F3',
                        clickable: true,
                        editable: true,
                        draggable: false,
                    },
                }}
                onPolygonComplete={handlePolygonComplete} // Callback for completed polygon
            />
        </GoogleMap>
    );
};

export { MapComponent, MapPro };