import React, { useEffect, useRef, useState } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { LocateFixed, MapPin, Search, X } from 'lucide-react';
import {
  PlaceSuggestion,
  ResolvedLocation,
  reverseGeocodeCoords,
  searchPlacesByQuery,
} from '../../services/locationService';

interface LocationMapPickerModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: (location: ResolvedLocation) => void;
}

const DEFAULT_COORDS: [number, number] = [12.9716, 77.5946];

export const LocationMapPickerModal: React.FC<LocationMapPickerModalProps> = ({
  isOpen,
  onClose,
  onConfirm,
}) => {
  const mapContainerRef = useRef<HTMLDivElement | null>(null);
  const mapInstanceRef = useRef<L.Map | null>(null);
  const markerRef = useRef<L.Marker | null>(null);

  const [searchText, setSearchText] = useState('');
  const [suggestions, setSuggestions] = useState<PlaceSuggestion[]>([]);
  const [isSearching, setIsSearching] = useState(false);
  const [isResolving, setIsResolving] = useState(false);
  const [resolved, setResolved] = useState<ResolvedLocation>({
    address: '',
    city: '',
    pincode: '',
  });
  const [coords, setCoords] = useState<[number, number]>(DEFAULT_COORDS);

  const updatePinAndResolve = async (lat: number, lng: number, zoom?: number) => {
    setCoords([lat, lng]);
    if (markerRef.current) {
      markerRef.current.setLatLng([lat, lng]);
    }
    if (mapInstanceRef.current) {
      mapInstanceRef.current.setView([lat, lng], zoom || mapInstanceRef.current.getZoom());
    }
    setIsResolving(true);
    const info = await reverseGeocodeCoords(lat, lng);
    setResolved(info);
    setIsResolving(false);
  };

  useEffect(() => {
    if (!isOpen || !mapContainerRef.current) return;

    const pinIcon = L.divIcon({
      className: '',
      html: `<div style="width:28px;height:28px;background:#1C1C1A;border:3px solid #FDE7B8;border-radius:50% 50% 50% 0;transform:rotate(-45deg);box-shadow:0 3px 8px rgba(0,0,0,0.4);"></div>`,
      iconSize: [28, 28],
      iconAnchor: [14, 28],
    });

    const map = L.map(mapContainerRef.current, {
      center: DEFAULT_COORDS,
      zoom: 15,
    });

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; OpenStreetMap',
      maxZoom: 19,
    }).addTo(map);

    const marker = L.marker(DEFAULT_COORDS, {
      draggable: true,
      icon: pinIcon,
    }).addTo(map);

    map.on('click', (e: L.LeafletMouseEvent) => {
      void updatePinAndResolve(e.latlng.lat, e.latlng.lng);
    });

    marker.on('dragend', () => {
      const pos = marker.getLatLng();
      void updatePinAndResolve(pos.lat, pos.lng);
    });

    mapInstanceRef.current = map;
    markerRef.current = marker;

    setTimeout(() => {
      map.invalidateSize();
    }, 150);

    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          void updatePinAndResolve(pos.coords.latitude, pos.coords.longitude, 17);
        },
        () => {
          void updatePinAndResolve(DEFAULT_COORDS[0], DEFAULT_COORDS[1], 14);
        },
        { enableHighAccuracy: true, timeout: 6000, maximumAge: 60000 }
      );
    } else {
      void updatePinAndResolve(DEFAULT_COORDS[0], DEFAULT_COORDS[1], 14);
    }

    return () => {
      map.remove();
      mapInstanceRef.current = null;
      markerRef.current = null;
    };
  }, [isOpen]);

  if (!isOpen) return null;

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchText.trim()) return;
    setIsSearching(true);
    const results = await searchPlacesByQuery(searchText);
    setSuggestions(results);
    setIsSearching(false);
    if (results.length > 0) {
      void updatePinAndResolve(results[0].lat, results[0].lng, 16);
    }
  };

  const handleSnapToGps = () => {
    if (!navigator.geolocation) return;
    setIsResolving(true);
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        void updatePinAndResolve(pos.coords.latitude, pos.coords.longitude, 17);
      },
      () => {
        setIsResolving(false);
      },
      { enableHighAccuracy: true, timeout: 8000, maximumAge: 0 }
    );
  };

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-[70] bg-black/65 backdrop-blur-xs flex items-center justify-center p-3 sm:p-5"
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Pick Delivery Location on Map"
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-2xl bg-white rounded-xs shadow-2xl overflow-hidden flex flex-col max-h-[90vh]"
      >
        <div className="px-4 py-3 bg-[#EFEFEF] border-b border-[#E0E0E0] flex items-center justify-between">
          <div className="flex items-center gap-2">
            <MapPin className="w-4 h-4 text-[#1C1C1A]" />
            <span className="text-xs font-bold uppercase tracking-widest text-[#1C1C1A]">
              Pin Your Delivery Location
            </span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close Map Picker"
            className="p-1 rounded-full hover:bg-gray-300 text-black transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-3 border-b border-[#EEEEEE] bg-[#FAF9F7] space-y-2">
          <form onSubmit={handleSearch} className="flex gap-2">
            <div className="relative flex-1">
              <Search className="w-3.5 h-3.5 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchText}
                onChange={(e) => setSearchText(e.target.value)}
                placeholder="Search area, street, or landmark (e.g. Indiranagar, Bengaluru)"
                className="w-full pl-8 pr-3 py-2 text-xs bg-white border border-[#DCDCDC] rounded-xs focus:outline-none focus:border-black"
              />
            </div>
            <button
              type="submit"
              disabled={isSearching}
              className="px-4 py-2 bg-[#1C1C1A] hover:bg-black text-white text-[10px] font-bold uppercase tracking-widest rounded-xs disabled:opacity-50"
            >
              {isSearching ? 'Finding...' : 'Search'}
            </button>
            <button
              type="button"
              onClick={handleSnapToGps}
              title="Use My GPS"
              className="px-3 py-2 bg-white hover:bg-[#FDE7B8] border border-[#DCDCDC] text-[#1C1C1A] rounded-xs flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider"
            >
              <LocateFixed className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">My GPS</span>
            </button>
          </form>

          {suggestions.length > 0 && (
            <div className="max-h-28 overflow-y-auto bg-white border border-[#E5E5E5] rounded-xs divide-y divide-[#F0F0F0]">
              {suggestions.map((item, idx) => (
                <button
                  key={`${item.lat}-${item.lng}-${idx}`}
                  type="button"
                  onClick={() => {
                    setSuggestions([]);
                    void updatePinAndResolve(item.lat, item.lng, 17);
                  }}
                  className="w-full text-left px-3 py-1.5 text-[11px] text-[#333330] hover:bg-[#FAF9F7] truncate block"
                >
                  {item.label}
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="relative w-full h-64 sm:h-80 bg-[#EAE6DC]">
          <div ref={mapContainerRef} className="w-full h-full" />
        </div>

        <div className="p-4 bg-white border-t border-[#E5E5E5] space-y-3">
          <div className="text-[11px] text-gray-600 space-y-1">
            <div className="flex items-center justify-between">
              <span className="font-bold uppercase tracking-wider text-[10px] text-gray-500">
                Selected Address (Click map or drag pin to adjust)
              </span>
              <span className="text-[10px] text-gray-400">
                {coords[0].toFixed(4)}, {coords[1].toFixed(4)}
              </span>
            </div>
            <div className="p-2.5 bg-[#FAF9F7] border border-[#E5E5E5] rounded-xs text-xs text-[#1C1C1A] min-h-[42px]">
              {isResolving
                ? 'Detecting exact street address...'
                : resolved.address || 'Tap on the map to select your delivery point.'}
              {(resolved.city || resolved.pincode) && !isResolving && (
                <div className="text-[11px] text-gray-500 mt-0.5">
                  {[resolved.city, resolved.pincode].filter(Boolean).join(' — ')}
                </div>
              )}
            </div>
          </div>

          <div className="flex gap-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2.5 border border-[#DCDCDC] text-xs font-bold uppercase tracking-wider text-gray-700 hover:bg-gray-100 rounded-xs"
            >
              Cancel
            </button>
            <button
              type="button"
              disabled={isResolving || !resolved.address}
              onClick={() => {
                onConfirm(resolved);
                onClose();
              }}
              className="flex-1 py-2.5 bg-[#FDE7B8] hover:bg-[#FCD79B] text-black text-xs font-bold uppercase tracking-super rounded-xs disabled:opacity-50"
            >
              Confirm This Location
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
