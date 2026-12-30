export interface ResolvedLocation {
  address: string;
  city: string;
  pincode: string;
}

export interface PlaceSuggestion {
  label: string;
  lat: number;
  lng: number;
}

export async function reverseGeocodeCoords(
  latitude: number,
  longitude: number
): Promise<ResolvedLocation> {
  let formattedAddress = '';
  let detectedCity = '';
  let detectedPin = '';

  try {
    const osmRes = await fetch(
      `https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${latitude}&lon=${longitude}&zoom=18&addressdetails=1`,
      { headers: { Accept: 'application/json' } }
    );
    if (osmRes.ok) {
      const osm = await osmRes.json();
      const addr = osm?.address || {};
      const streetParts = [
        addr.building || addr.amenity || addr.shop,
        addr.house_number,
        addr.road || addr.pedestrian || addr.footway,
        addr.neighbourhood || addr.residential || addr.quarter,
        addr.suburb || addr.city_district,
      ].filter(Boolean);
      const uniqueParts = Array.from(new Set(streetParts));
      if (uniqueParts.length > 0) {
        formattedAddress = uniqueParts.join(', ');
      } else if (osm?.display_name) {
        formattedAddress = osm.display_name
          .split(',')
          .slice(0, 4)
          .map((s: string) => s.trim())
          .join(', ');
      }
      detectedCity =
        addr.city ||
        addr.town ||
        addr.village ||
        addr.state_district ||
        addr.county ||
        '';
      detectedPin = (addr.postcode || '')
        .toString()
        .replace(/\D/g, '')
        .slice(0, 6);
    }
  } catch {}

  if (!formattedAddress || !detectedCity || !detectedPin) {
    try {
      const bdcRes = await fetch(
        `https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${latitude}&longitude=${longitude}&localityLanguage=en`
      );
      if (bdcRes.ok) {
        const bdc = await bdcRes.json();
        if (!formattedAddress) {
          const parts = [
            bdc.locality,
            bdc.city,
            bdc.principalSubdivision,
          ].filter(Boolean);
          formattedAddress = Array.from(new Set(parts)).join(', ');
        }
        if (!detectedCity) {
          detectedCity = bdc.city || bdc.locality || '';
        }
        if (!detectedPin) {
          detectedPin = (bdc.postcode || '')
            .toString()
            .replace(/\D/g, '')
            .slice(0, 6);
        }
      }
    } catch {}
  }

  if (!formattedAddress) {
    formattedAddress = `Lat ${latitude.toFixed(5)}, Lng ${longitude.toFixed(5)}`;
  }

  return {
    address: formattedAddress,
    city: detectedCity,
    pincode: detectedPin,
  };
}

export async function searchPlacesByQuery(
  query: string
): Promise<PlaceSuggestion[]> {
  const clean = query.trim();
  if (!clean) return [];

  try {
    const res = await fetch(
      `https://nominatim.openstreetmap.org/search?format=jsonv2&q=${encodeURIComponent(
        clean
      )}&countrycodes=in&limit=5`,
      { headers: { Accept: 'application/json' } }
    );
    if (!res.ok) return [];
    const items = await res.json();
    if (!Array.isArray(items)) return [];
    return items.map(
      (item: { display_name: string; lat: string; lon: string }) => ({
        label: item.display_name,
        lat: Number(item.lat),
        lng: Number(item.lon),
      })
    );
  } catch {
    return [];
  }
}
