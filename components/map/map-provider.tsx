'use client';

import { Libraries, useJsApiLoader } from '@react-google-maps/api';
import { ReactNode } from 'react';

const libraries = ['places' ];

export function MapProvider({ children }: { children: ReactNode }) {
    const { isLoaded: scriptLoaded, loadError } = useJsApiLoader({
        googleMapsApiKey: process.env.NEXT_PUBLIC_GOOGLE_MAP_API as string,
        libraries: libraries as Libraries,
        mapIds: ['57cd7eae29094e66'],
    });

    if (loadError) return <p>Encountered error while loading google maps</p>;
    if (!scriptLoaded) return <p>Loading Google Maps...</p>;

    return <>{children}</>;
}
