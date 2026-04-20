import React, { useState, useEffect } from 'react';
import { mlService } from '../services/mockData';

const WorkerLocation = () => {
  const [userLocation, setUserLocation] = useState(null);
  const [workers, setWorkers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [locationError, setLocationError] = useState(null);
  const [selectedWorker, setSelectedWorker] = useState(null);
  const [searchRadius, setSearchRadius] = useState(50); // km

  // Default location (Mumbai, India)
  const defaultLocation = {
    latitude: 19.076,
    longitude: 72.8777,
    city: 'Mumbai, India',
  };

  useEffect(() => {
    getUserLocation();
  }, []);

  useEffect(() => {
    if (userLocation) {
      fetchNearbyWorkers();
    }
  }, [userLocation, searchRadius]);

  const getUserLocation = () => {
    setLoading(true);
    setLocationError(null);

    if (!navigator.geolocation) {
      setLocationError('Geolocation is not supported by this browser');
      setUserLocation(defaultLocation);
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const location = {
          latitude: position.coords.latitude,
          longitude: position.coords.longitude,
          accuracy: position.coords.accuracy,
          city: 'Your Location',
        };
        setUserLocation(location);
      },
      (error) => {
        console.warn('Geolocation error:', error);
        setLocationError('Unable to get your location. Using default location.');
        setUserLocation(defaultLocation);
      },
      {
        enableHighAccuracy: true,
        timeout: 10000,
        maximumAge: 300000, // 5 minutes
      }
    );
  };

  const fetchNearbyWorkers = async () => {
    try {
      setLoading(true);
      const response = await mlService.getNearbyWorkers({
        latitude: userLocation.latitude,
        longitude: userLocation.longitude,
        radius: searchRadius,
      });

      if (response.success) {
        const workersWithDistance = response.workers
          .map((worker) => ({
            ...worker,
            distance: calculateDistance(
              userLocation.latitude,
              userLocation.longitude,
              worker.coordinates.latitude,
              worker.coordinates.longitude
            ),
          }))
          .sort((a, b) => a.distance - b.distance);

        setWorkers(workersWithDistance);
      } else {
        console.error('Failed to fetch workers:', response.error);
        setWorkers([]);
      }
    } catch (error) {
      console.error('Error fetching workers:', error);
      setWorkers([]);
    } finally {
      setLoading(false);
    }
  };

  const calculateDistance = (lat1, lon1, lat2, lon2) => {
    const R = 6371; // Earth's radius in kilometers
    const dLat = toRadians(lat2 - lat1);
    const dLon = toRadians(lon2 - lon1);
    const a =
      Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos(toRadians(lat1)) * Math.cos(toRadians(lat2)) * Math.sin(dLon / 2) * Math.sin(dLon / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return R * c;
  };

  const toRadians = (degrees) => {
    return degrees * (Math.PI / 180);
  };

  const getAvailabilityColor = (available) => {
    return available ? 'bg-green-500' : 'bg-red-500';
  };

  const getAvailabilityText = (available) => {
    return available ? 'Available' : 'Busy';
  };

  const formatDistance = (distance) => {
    if (distance < 1) {
      return `${(distance * 1000).toFixed(0)}m away`;
    }
    return `${distance.toFixed(1)}km away`;
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Worker Location Tracker</h1>
        <p className="text-gray-600">
          Find technicians near your location based on current position and preferred working areas
        </p>
      </div>

      {/* Location Status */}
      <div className="bg-white shadow rounded-lg p-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
              <span className="text-2xl">📍</span>
            </div>
            <div>
              <h3 className="text-lg font-medium text-gray-900">Your Location</h3>
              {userLocation ? (
                <div className="text-sm text-gray-600">
                  <p>{userLocation.city}</p>
                  <p>
                    Lat: {userLocation.latitude.toFixed(4)}, Lng: {userLocation.longitude.toFixed(4)}
                  </p>
                  {userLocation.accuracy && <p>Accuracy: ±{userLocation.accuracy.toFixed(0)}m</p>}
                </div>
              ) : (
                <p className="text-sm text-gray-500">Getting location...</p>
              )}
            </div>
          </div>
          <button
            onClick={getUserLocation}
            className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition-colors"
          >
            Refresh Location
          </button>
        </div>

        {locationError && (
          <div className="mt-4 p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
            <p className="text-sm text-yellow-800">{locationError}</p>
          </div>
        )}

        {/* Search Radius */}
        <div className="mt-6">
          <label className="block text-sm font-medium text-gray-700 mb-2">Search Radius: {searchRadius} km</label>
          <input
            type="range"
            min="5"
            max="200"
            value={searchRadius}
            onChange={(e) => setSearchRadius(Number(e.target.value))}
            className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
          />
          <div className="flex justify-between text-xs text-gray-500 mt-1">
            <span>5km</span>
            <span>200km</span>
          </div>
        </div>
      </div>

      {/* Workers List */}
      <div className="bg-white shadow rounded-lg">
        <div className="px-6 py-4 border-b border-gray-200">
          <div className="flex justify-between items-center">
            <h2 className="text-lg font-medium text-gray-900">Nearby Technicians</h2>
            <span className="text-sm text-gray-500">{workers.length} technicians found</span>
          </div>
        </div>

        <div className="p-6">
          {loading ? (
            <div className="flex justify-center items-center py-12">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
              <span className="ml-3 text-gray-600">Finding nearby technicians...</span>
            </div>
          ) : workers.length === 0 ? (
            <div className="text-center py-12">
              <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">👷</span>
              </div>
              <h3 className="text-lg font-medium text-gray-900 mb-2">No technicians found</h3>
              <p className="text-gray-600">Try increasing the search radius or refreshing your location.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {workers.map((worker) => (
                <div
                  key={worker.id}
                  className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow cursor-pointer"
                  onClick={() => setSelectedWorker(worker)}
                >
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-center space-x-3">
                      <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                        <span className="text-lg font-semibold text-blue-600">
                          {worker.name
                            .split(' ')
                            .map((n) => n[0])
                            .join('')}
                        </span>
                      </div>
                      <div>
                        <h3 className="font-medium text-gray-900">{worker.name}</h3>
                        <p className="text-sm text-gray-600">{worker.specialization}</p>
                      </div>
                    </div>
                    <div className={`w-3 h-3 rounded-full ${getAvailabilityColor(worker.available)}`}></div>
                  </div>

                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-600">Distance:</span>
                      <span className="text-sm font-medium text-gray-900">{formatDistance(worker.distance)}</span>
                    </div>

                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-600">Status:</span>
                      <span className={`text-sm font-medium ${worker.available ? 'text-green-600' : 'text-red-600'}`}>
                        {getAvailabilityText(worker.available)}
                      </span>
                    </div>

                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-600">Rating:</span>
                      <div className="flex items-center">
                        <span className="text-sm font-medium text-gray-900 mr-1">{worker.rating}</span>
                        <span className="text-yellow-400">⭐</span>
                      </div>
                    </div>

                    <div className="pt-2">
                      <p className="text-xs text-gray-500 mb-1">Preferred Areas:</p>
                      <div className="flex flex-wrap gap-1">
                        {worker.preferredWorkingAreas.slice(0, 2).map((area, index) => (
                          <span
                            key={index}
                            className="inline-block bg-gray-100 text-gray-700 text-xs px-2 py-1 rounded-full"
                          >
                            {area}
                          </span>
                        ))}
                        {worker.preferredWorkingAreas.length > 2 && (
                          <span className="text-xs text-gray-500">+{worker.preferredWorkingAreas.length - 2} more</span>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Worker Details Modal */}
      {selectedWorker && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg max-w-md w-full mx-4 max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center space-x-3">
                  <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center">
                    <span className="text-xl font-semibold text-blue-600">
                      {selectedWorker.name
                        .split(' ')
                        .map((n) => n[0])
                        .join('')}
                    </span>
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-gray-900">{selectedWorker.name}</h3>
                    <p className="text-gray-600">{selectedWorker.specialization}</p>
                  </div>
                </div>
                <button onClick={() => setSelectedWorker(null)} className="text-gray-400 hover:text-gray-600">
                  <span className="text-2xl">×</span>
                </button>
              </div>

              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <span className="text-sm text-gray-600">Distance</span>
                    <p className="font-medium">{formatDistance(selectedWorker.distance)}</p>
                  </div>
                  <div>
                    <span className="text-sm text-gray-600">Status</span>
                    <p className={`font-medium ${selectedWorker.available ? 'text-green-600' : 'text-red-600'}`}>
                      {getAvailabilityText(selectedWorker.available)}
                    </p>
                  </div>
                  <div>
                    <span className="text-sm text-gray-600">Rating</span>
                    <p className="font-medium flex items-center">
                      {selectedWorker.rating} <span className="text-yellow-400 ml-1">⭐</span>
                    </p>
                  </div>
                  <div>
                    <span className="text-sm text-gray-600">Experience</span>
                    <p className="font-medium">{selectedWorker.experience} years</p>
                  </div>
                </div>

                <div>
                  <span className="text-sm text-gray-600">Location</span>
                  <p className="font-medium">{selectedWorker.location}</p>
                  <p className="text-sm text-gray-500">
                    Lat: {selectedWorker.coordinates.latitude.toFixed(4)}, Lng:{' '}
                    {selectedWorker.coordinates.longitude.toFixed(4)}
                  </p>
                </div>

                <div>
                  <span className="text-sm text-gray-600">Preferred Working Areas</span>
                  <div className="flex flex-wrap gap-2 mt-1">
                    {selectedWorker.preferredWorkingAreas.map((area, index) => (
                      <span key={index} className="bg-blue-100 text-blue-800 text-sm px-3 py-1 rounded-full">
                        {area}
                      </span>
                    ))}
                  </div>
                </div>

                <div>
                  <span className="text-sm text-gray-600">Skills</span>
                  <div className="flex flex-wrap gap-2 mt-1">
                    {selectedWorker.skills.map((skill, index) => (
                      <span key={index} className="bg-green-100 text-green-800 text-sm px-3 py-1 rounded-full">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                <div>
                  <span className="text-sm text-gray-600">Contact</span>
                  <p className="font-medium">{selectedWorker.phone}</p>
                  <p className="text-sm text-gray-500">{selectedWorker.email}</p>
                </div>

                <div className="flex space-x-3 pt-4">
                  <button
                    className="flex-1 bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 rounded-lg transition-colors"
                    onClick={() => {
                      // Implement booking functionality
                      alert(`Booking request sent to ${selectedWorker.name}`);
                      setSelectedWorker(null);
                    }}
                  >
                    Book Technician
                  </button>
                  <button
                    className="flex-1 bg-gray-200 hover:bg-gray-300 text-gray-800 py-2 px-4 rounded-lg transition-colors"
                    onClick={() => setSelectedWorker(null)}
                  >
                    Close
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default WorkerLocation;
