import React, { useState, useEffect } from 'react';
import axios from 'axios';

const HomeServices = () => {
  const [services, setServices] = useState([]);
  const [technicians, setTechnicians] = useState([]);
  const [selectedService, setSelectedService] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [clientLocation, setClientLocation] = useState(null);
  const [loading, setLoading] = useState(false);
  const [newBooking, setNewBooking] = useState({
    service: '',
    date: '',
    time: '',
    address: '',
    notes: '',
  });

  // Get user's location and fetch data
  useEffect(() => {
    // Get user's location
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setClientLocation({
            latitude: position.coords.latitude,
            longitude: position.coords.longitude,
          });
        },
        (error) => {
          // Use default location (Mumbai)
          setClientLocation({
            latitude: 19.076,
            longitude: 72.8777,
          });
        }
      );
    }

    // Mock data for services (keep as is for now)
    const mockServices = [
      {
        id: 1,
        name: 'Emergency Plumbing',
        category: 'plumbing',
        description: '24/7 emergency plumbing repairs and leak fixes',
        price: '₹7407-20750',
        duration: '1-3 hours',
        rating: 4.8,
        reviews: 124,
        available: true,
        features: ['Leak Repair', 'Pipe Replacement', 'Drain Cleaning', 'Fixture Installation'],
        popular: true,
      },
      {
        id: 2,
        name: 'Electrical Wiring',
        category: 'electrical',
        description: 'Complete electrical wiring and panel upgrades',
        price: '₹12450-41500',
        duration: '2-6 hours',
        rating: 4.9,
        reviews: 89,
        available: true,
        features: ['Panel Upgrade', 'Outlet Installation', 'Lighting Setup', 'Safety Inspection'],
        popular: true,
      },
      {
        id: 3,
        name: 'HVAC Maintenance',
        category: 'hvac',
        description: 'Heating and cooling system maintenance and repair',
        price: '₹6547-24900',
        duration: '1-4 hours',
        rating: 4.7,
        reviews: 156,
        available: true,
        features: ['System Check', 'Filter Replacement', 'Duct Cleaning', 'Performance Optimization'],
        popular: false,
      },
      {
        id: 4,
        name: 'Appliance Repair',
        category: 'appliances',
        description: 'Repair and maintenance of home appliances',
        price: '₹5395-16600',
        duration: '1-2 hours',
        rating: 4.6,
        reviews: 78,
        available: true,
        features: ['Diagnosis', 'Parts Replacement', 'Performance Testing', 'Warranty Service'],
        popular: false,
      },
      {
        id: 5,
        name: 'Carpentry Services',
        category: 'carpentry',
        description: 'Custom woodworking and furniture repair',
        price: '₹6225-29050',
        duration: '2-8 hours',
        rating: 4.8,
        reviews: 92,
        available: true,
        features: ['Custom Furniture', 'Repairs', 'Installation', 'Finishing'],
        popular: true,
      },
      {
        id: 6,
        name: 'Smart Home Setup',
        category: 'technology',
        description: 'Smart home device installation and configuration',
        price: '₹8300-33200',
        duration: '1-3 hours',
        rating: 4.9,
        reviews: 67,
        available: true,
        features: ['Device Setup', 'Network Configuration', 'Automation', 'Training'],
        popular: true,
      },
    ];

    setServices(mockServices);
  }, []);

  // Fetch technicians when client location is available
  useEffect(() => {
    const fetchTechnicians = async () => {
      if (!clientLocation) return;

      setLoading(true);
      try {
        const response = await axios.get('http://localhost:5001/api/users/technicians', {
          params: {
            clientLat: clientLocation.latitude,
            clientLng: clientLocation.longitude,
            maxDistance: 50, // 50km radius
          },
        });

        if (response.data.success && response.data.data) {
          setTechnicians(Array.isArray(response.data.data) ? response.data.data : []);
        }
      } catch (error) {
        console.error('Error fetching technicians:', error);
            // Fallback to mock data if API fails
            const mockTechnicians = [
              {
                _id: '1',
                name: 'Rajesh Kumar',
                location: 'Mumbai, Maharashtra',
                coordinates: { latitude: 19.076, longitude: 72.8777 },
                preferredWorkingAreas: ['Mumbai', 'Thane', 'Navi Mumbai'],
                expertise: ['Plumbing'],
                rating: 4.9,
                phone: '+91-9876543210',
                distance: 2.5,
                isNearby: true,
                image: '👨‍🔧',
                skills: ['Pipe Repair', 'Leak Detection', 'Water Heater Installation'],
                available: true,
                completedJobs: 45,
                hourlyRate: '₹750',
                nextAvailable: 'Today',
              },
              {
                _id: '2',
                name: 'Priya Sharma',
                location: 'Delhi, NCR',
                coordinates: { latitude: 28.7041, longitude: 77.1025 },
                preferredWorkingAreas: ['Delhi', 'Gurgaon', 'Noida'],
                expertise: ['Electrical'],
                rating: 5.0,
                phone: '+91-9876543211',
                distance: null,
                isNearby: false,
                image: '👩‍💻',
                skills: ['Wiring', 'Panel Upgrade', 'Smart Home Integration'],
                available: false,
                completedJobs: 32,
                hourlyRate: '₹850',
                nextAvailable: 'Tomorrow',
              },
            ];
            setTechnicians(mockTechnicians);
      } finally {
        setLoading(false);
      }
    };

    fetchTechnicians();
  }, [clientLocation]);

  const categories = [
    { id: 'all', name: 'All Services' },
    { id: 'plumbing', name: 'Plumbing' },
    { id: 'electrical', name: 'Electrical' },
    { id: 'hvac', name: 'HVAC' },
    { id: 'appliances', name: 'Appliances' },
    { id: 'carpentry', name: 'Carpentry' },
    { id: 'technology', name: 'Smart Home' },
  ];

  const filteredServices = services.filter((service) => {
    const matchesSearch =
      service.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      service.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || service.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const handleBookService = (service) => {
    setSelectedService(service);
    setNewBooking((prev) => ({ ...prev, service: service.name }));
  };

  const handleBookingSubmit = (e) => {
    e.preventDefault();
    // Here you would typically send the booking to your backend
    alert(`Booking confirmed for ${newBooking.service} on ${newBooking.date} at ${newBooking.time}`);
    setSelectedService(null);
    setNewBooking({ service: '', date: '', time: '', address: '', notes: '' });
  };

  // const getAvailableTechnicians = (serviceCategory) => {
  //   return technicians.filter(
  //     (tech) => tech.specialty === serviceCategory && tech.available
  //   );
  // };

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <h1 className="text-3xl font-bold text-gray-800 mb-6">Home Services</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {services.map((service) => (
          <div key={service.id} className="bg-white shadow-md rounded-lg p-6">
            <h2 className="text-xl font-semibold text-gray-700 mb-2">{service.name}</h2>
            <p className="text-gray-600 mb-4">{service.description}</p>
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-500">Price: {service.price}</span>
              <span className="text-sm text-gray-500">Rating: {service.rating}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default HomeServices;
