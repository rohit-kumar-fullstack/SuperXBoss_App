/**
 * Calculates the distance between two geographical points using the Haversine formula.
 * @param lat1 Latitude of point A
 * @param lon1 Longitude of point A
 * @param lat2 Latitude of point B
 * @param lon2 Longitude of point B
 * @returns Distance in kilometers (rounded to 2 decimal places)
 */
export const getDistanceInKm = (
  lat1: number,
  lon1: number,
  lat2: number,
  lon2: number
): number => {
  const toRad = (value: number): number => (value * Math.PI) / 180;

  const R = 6371; // Earth's radius in kilometers

  const dLat = toRad(lat2 - lat1);
  const dLon = toRad(lon2 - lon1);

  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(toRad(lat1)) *
      Math.cos(toRad(lat2)) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2);

  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  const distance = R * c;

  return parseFloat(distance.toFixed(2));
};







// import Variable from "../Constant/Variable";

// /**
//  * Calculates the shortest path distance between two points using Google Maps Directions API
//  * @param originLat Origin latitude
//  * @param originLng Origin longitude
//  * @param destLat Destination latitude
//  * @param destLng Destination longitude
//  * @param apiKey Google Maps API key
//  * @param mode Travel mode (driving, walking, bicycling, transit)
//  * @returns Promise resolving to distance in meters or null if error occurs
//  */

// export const getShortestPathDistance = async (
//   originLat: number,
//   originLng: number,
//   destLat: number,
//   destLng: number,
// ): Promise<number | null> => {
//   try {
//     const origin = `${originLat},${originLng}`;
//     const destination = `${destLat},${destLng}`;
    
//     const url = `https://maps.googleapis.com/maps/api/directions/json?origin=${origin}&destination=${destination}&mode=driving&key=${Variable.GOOGLE_API_KEY}`;

//     const response = await fetch(url);
//     const data = await response.json();

//     if (data.status === 'OK' && data.routes[0]?.legs[0]?.distance) {
//       return data.routes[0].legs[0].distance.value; // Distance in meters
//     } else {
//       console.error('Google Maps API error:', data.status, data.error_message);
//       return null;
//     }
//   } catch (error) {
//     console.error('Error fetching directions:', error);
//     return null;
//   }
// };

// // Usage example:
// // const distance = await getShortestPathDistance(
// //   40.7128, -74.0060,  // New York
// //   34.0522, -118.2437, // Los Angeles
// //   'YOUR_API_KEY',
// //   'driving'
// // );