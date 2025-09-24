import React, { useState, useEffect } from 'react';
import { AlertTriangle, MapPin, Shield, Phone, FileText, Clock, User, AlertCircle } from 'lucide-react';
import { motion } from 'framer-motion';
import { Alert, EmergencyContact } from '../types';

interface TouristInterfaceProps {
  touristId: string;
}

const TouristInterface: React.FC<TouristInterfaceProps> = ({ touristId }) => {
  const [location, setLocation] = useState<{ lat: number; lng: number } | null>(null);
  const [alerts, setAlerts] = useState<Alert[]>([]);
  const [emergencyContacts, setEmergencyContacts] = useState<EmergencyContact[]>([]);
  const [sosActive, setSosActive] = useState(false);
  const [checkInPrompt, setCheckInPrompt] = useState(false);

  useEffect(() => {
    // Simulate getting current location
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition((position) => {
        setLocation({
          lat: position.coords.latitude,
          lng: position.coords.longitude
        });
      });
    }

    // Simulate alerts
    setAlerts([
      {
        id: '1',
        type: 'weather',
        title: 'Weather Alert',
        message: 'Heavy rain expected in your area. Please seek shelter.',
        severity: 'warning',
        location: 'City Center',
        acknowledged: false,
        timestamp: new Date()
      },
      {
        id: '2',
        type: 'restricted_zone',
        title: 'Restricted Area Warning',
        message: 'You are approaching a restricted zone. Please avoid this area.',
        severity: 'danger',
        acknowledged: false,
        timestamp: new Date()
      }
    ]);

    // Simulate check-in prompt
    setTimeout(() => {
      setCheckInPrompt(true);
    }, 3000);
  }, []);

  const handleSOS = () => {
    setSosActive(true);
    // Simulate SOS activation
    setTimeout(() => {
      setSosActive(false);
      alert('Emergency services have been notified. Help is on the way!');
    }, 3000);
  };

  const handleLocationShare = () => {
    if (location) {
      alert(`Location shared: ${location.lat.toFixed(6)}, ${location.lng.toFixed(6)}`);
    } else {
      alert('Location not available. Please enable GPS.');
    }
  };

  const handleCheckIn = () => {
    setCheckInPrompt(false);
    alert('Check-in successful! Your safety status has been updated.');
  };

  const acknowledgeAlert = (alertId: string) => {
    setAlerts(alerts.map(alert => 
      alert.id === alertId ? { ...alert, acknowledged: true } : alert
    ));
  };

  const reportIncident = () => {
    const incidentType = prompt('What type of incident would you like to report?\n1. Suspicious Activity\n2. Personal Emergency\n3. Environmental Hazard\n4. Other');
    if (incidentType) {
      alert('Incident reported successfully. Authorities have been notified.');
    }
  };

  return (
    <div className="p-6 max-w-md mx-auto">
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-gray-800 mb-2">Tourist Safety Dashboard</h2>
        <div className="flex items-center text-sm text-gray-600">
          <User className="h-4 w-4 mr-1" />
          <span>ID: {touristId}</span>
        </div>
      </div>

      {/* SOS Button */}
      <motion.button
        onClick={handleSOS}
        className={`w-full h-24 rounded-lg font-bold text-white text-xl mb-6 ${
          sosActive ? 'bg-red-600 animate-pulse' : 'bg-red-500 hover:bg-red-600'
        }`}
        whilePress={{ scale: 0.95 }}
        disabled={sosActive}
      >
        <div className="flex items-center justify-center">
          <AlertTriangle className="h-8 w-8 mr-2" />
          {sosActive ? 'SOS ACTIVATED...' : 'EMERGENCY SOS'}
        </div>
      </motion.button>

      {/* Quick Actions */}
      <div className="grid grid-cols-2 gap-4 mb-6">
        <motion.button
          onClick={handleLocationShare}
          className="p-4 bg-blue-500 text-white rounded-lg hover:bg-blue-600"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          <MapPin className="h-6 w-6 mx-auto mb-2" />
          <span className="text-sm">Share Location</span>
        </motion.button>

        <motion.button
          onClick={reportIncident}
          className="p-4 bg-orange-500 text-white rounded-lg hover:bg-orange-600"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          <FileText className="h-6 w-6 mx-auto mb-2" />
          <span className="text-sm">Report Incident</span>
        </motion.button>
      </div>

      {/* Check-in Prompt */}
      {checkInPrompt && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mb-6"
        >
          <div className="flex items-center mb-3">
            <Clock className="h-5 w-5 text-yellow-600 mr-2" />
            <span className="font-semibold text-yellow-800">Check-in Required</span>
          </div>
          <p className="text-yellow-700 text-sm mb-3">
            Please confirm your safety status. You entered a monitored area.
          </p>
          <button
            onClick={handleCheckIn}
            className="w-full bg-yellow-500 text-white py-2 rounded-lg hover:bg-yellow-600"
          >
            I'm Safe - Check In
          </button>
        </motion.div>
      )}

      {/* Alerts */}
      <div className="mb-6">
        <h3 className="text-lg font-semibold text-gray-800 mb-3">Safety Alerts</h3>
        {alerts.filter(alert => !alert.acknowledged).map((alert) => (
          <motion.div
            key={alert.id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className={`border-l-4 p-4 mb-3 rounded-r-lg ${
              alert.severity === 'danger' ? 'bg-red-50 border-red-400' : 
              alert.severity === 'warning' ? 'bg-yellow-50 border-yellow-400' : 
              'bg-blue-50 border-blue-400'
            }`}
          >
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <div className="flex items-center mb-1">
                  <AlertCircle className={`h-4 w-4 mr-2 ${
                    alert.severity === 'danger' ? 'text-red-500' : 
                    alert.severity === 'warning' ? 'text-yellow-500' : 
                    'text-blue-500'
                  }`} />
                  <span className="font-semibold text-gray-800">{alert.title}</span>
                </div>
                <p className="text-gray-600 text-sm mb-2">{alert.message}</p>
                {alert.location && (
                  <p className="text-gray-500 text-xs">Location: {alert.location}</p>
                )}
              </div>
            </div>
            <button
              onClick={() => acknowledgeAlert(alert.id)}
              className="mt-3 w-full bg-gray-200 text-gray-800 py-1 px-3 rounded text-sm hover:bg-gray-300"
            >
              Acknowledge
            </button>
          </motion.div>
        ))}
      </div>

      {/* Safety Status */}
      <div className="bg-green-50 border border-green-200 rounded-lg p-4">
        <div className="flex items-center mb-2">
          <Shield className="h-5 w-5 text-green-600 mr-2" />
          <span className="font-semibold text-green-800">Safety Status: Normal</span>
        </div>
        <p className="text-green-700 text-sm">
          Last check-in: {new Date().toLocaleTimeString()}
        </p>
      </div>
    </div>
  );
};

export default TouristInterface;
