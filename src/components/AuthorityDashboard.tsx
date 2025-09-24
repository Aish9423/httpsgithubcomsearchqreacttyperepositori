import React, { useState, useEffect } from 'react';
import { 
  MapPin, AlertTriangle, Users, Activity, Search, 
  Navigation, Shield, FileText, Monitor, Settings,
  Clock, CheckCircle, XCircle, Filter
} from 'lucide-react';
import { motion } from 'framer-motion';
import { Tourist, Incident } from '../types';
import { faker } from '@faker-js/faker';

const AuthorityDashboard: React.FC = () => {
  const [tourists, setTourists] = useState<Tourist[]>([]);
  const [incidents, setIncidents] = useState<Incident[]>([]);
  const [activeTab, setActiveTab] = useState<'overview' | 'incidents' | 'monitoring' | 'ids'>('overview');
  const [selectedIncident, setSelectedIncident] = useState<Incident | null>(null);

  useEffect(() => {
    // Generate mock tourist data
    const mockTourists: Tourist[] = Array.from({ length: 25 }, () => ({
      id: faker.string.uuid(),
      name: faker.person.fullName(),
      digitalId: faker.string.alphanumeric(8).toUpperCase(),
      location: {
        lat: faker.location.latitude({ min: 40.7, max: 40.8 }),
        lng: faker.location.longitude({ min: -74.1, max: -73.9 }),
        address: faker.location.streetAddress()
      },
      safetyScore: faker.number.int({ min: 60, max: 100 }),
      status: faker.helpers.arrayElement(['safe', 'warning', 'emergency', 'unknown']),
      lastCheckIn: faker.date.recent({ days: 1 }),
      emergencyContacts: [faker.phone.number(), faker.phone.number()],
      plannedRoute: faker.helpers.arrayElement(['City Tour', 'Mountain Hike', 'Beach Visit', 'Museum Circuit'])
    }));

    // Generate mock incidents
    const mockIncidents: Incident[] = Array.from({ length: 12 }, () => ({
      id: faker.string.uuid(),
      touristId: faker.helpers.arrayElement(mockTourists).id,
      type: faker.helpers.arrayElement(['sos', 'medical', 'police', 'fire', 'suspicious', 'environmental']),
      location: {
        lat: faker.location.latitude({ min: 40.7, max: 40.8 }),
        lng: faker.location.longitude({ min: -74.1, max: -73.9 }),
        address: faker.location.streetAddress()
      },
      description: faker.lorem.sentence(),
      timestamp: faker.date.recent({ days: 3 }),
      status: faker.helpers.arrayElement(['pending', 'dispatched', 'resolved']),
      severity: faker.helpers.arrayElement(['low', 'medium', 'high', 'critical']),
      assignedUnit: faker.helpers.arrayElement(['Unit-01', 'Unit-02', 'Unit-03', 'Fire-01', 'Med-01'])
    }));

    setTourists(mockTourists);
    setIncidents(mockIncidents);
  }, []);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'safe': return 'text-green-600 bg-green-100';
      case 'warning': return 'text-yellow-600 bg-yellow-100';
      case 'emergency': return 'text-red-600 bg-red-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'critical': return 'text-red-600 bg-red-100';
      case 'high': return 'text-orange-600 bg-orange-100';
      case 'medium': return 'text-yellow-600 bg-yellow-100';
      default: return 'text-blue-600 bg-blue-100';
    }
  };

  const dispatchResponse = (incident: Incident) => {
    setIncidents(incidents.map(i => 
      i.id === incident.id ? { ...i, status: 'dispatched' } : i
    ));
    alert(`Emergency response dispatched to ${incident.location.address}`);
  };

  const resolveIncident = (incident: Incident) => {
    setIncidents(incidents.map(i => 
      i.id === incident.id ? { ...i, status: 'resolved' } : i
    ));
  };

  const updateSafetyScore = (touristId: string, newScore: number) => {
    setTourists(tourists.map(t => 
      t.id === touristId ? { ...t, safetyScore: newScore } : t
    ));
  };

  const stats = {
    totalTourists: tourists.length,
    activeTourists: tourists.filter(t => t.status === 'safe').length,
    emergencies: tourists.filter(t => t.status === 'emergency').length,
    warnings: tourists.filter(t => t.status === 'warning').length,
    pendingIncidents: incidents.filter(i => i.status === 'pending').length
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="px-6 py-4">
          <h1 className="text-2xl font-bold text-gray-900">Emergency Response Command Center</h1>
          <p className="text-gray-600">Real-time tourist safety monitoring and incident management</p>
        </div>
      </div>

      {/* Navigation */}
      <div className="bg-white border-b">
        <div className="px-6">
          <nav className="flex space-x-8">
            {[
              { id: 'overview', label: 'Overview', icon: Activity },
              { id: 'incidents', label: 'Incidents', icon: AlertTriangle },
              { id: 'monitoring', label: 'Live Monitoring', icon: Monitor },
              { id: 'ids', label: 'Digital IDs', icon: Shield }
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`flex items-center py-4 px-2 border-b-2 text-sm font-medium ${
                  activeTab === tab.id
                    ? 'border-blue-500 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700'
                }`}
              >
                <tab.icon className="h-4 w-4 mr-2" />
                {tab.label}
              </button>
            ))}
          </nav>
        </div>
      </div>

      <div className="p-6">
        {/* Overview Tab */}
        {activeTab === 'overview' && (
          <div className="space-y-6">
            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
              <div className="bg-white p-6 rounded-lg shadow">
                <div className="flex items-center">
                  <Users className="h-8 w-8 text-blue-600" />
                  <div className="ml-4">
                    <p className="text-sm font-medium text-gray-600">Total Tourists</p>
                    <p className="text-2xl font-bold text-gray-900">{stats.totalTourists}</p>
                  </div>
                </div>
              </div>

              <div className="bg-white p-6 rounded-lg shadow">
                <div className="flex items-center">
                  <CheckCircle className="h-8 w-8 text-green-600" />
                  <div className="ml-4">
                    <p className="text-sm font-medium text-gray-600">Safe</p>
                    <p className="text-2xl font-bold text-gray-900">{stats.activeTourists}</p>
                  </div>
                </div>
              </div>

              <div className="bg-white p-6 rounded-lg shadow">
                <div className="flex items-center">
                  <AlertTriangle className="h-8 w-8 text-yellow-600" />
                  <div className="ml-4">
                    <p className="text-sm font-medium text-gray-600">Warnings</p>
                    <p className="text-2xl font-bold text-gray-900">{stats.warnings}</p>
                  </div>
                </div>
              </div>

              <div className="bg-white p-6 rounded-lg shadow">
                <div className="flex items-center">
                  <XCircle className="h-8 w-8 text-red-600" />
                  <div className="ml-4">
                    <p className="text-sm font-medium text-gray-600">Emergencies</p>
                    <p className="text-2xl font-bold text-gray-900">{stats.emergencies}</p>
                  </div>
                </div>
              </div>

              <div className="bg-white p-6 rounded-lg shadow">
                <div className="flex items-center">
                  <Clock className="h-8 w-8 text-orange-600" />
                  <div className="ml-4">
                    <p className="text-sm font-medium text-gray-600">Pending</p>
                    <p className="text-2xl font-bold text-gray-900">{stats.pendingIncidents}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Recent Incidents */}
            <div className="bg-white rounded-lg shadow">
              <div className="px-6 py-4 border-b">
                <h3 className="text-lg font-semibold text-gray-900">Recent Incidents</h3>
              </div>
              <div className="divide-y">
                {incidents.slice(0, 5).map((incident) => (
                  <div key={incident.id} className="p-6 hover:bg-gray-50">
                    <div className="flex items-center justify-between">
                      <div className="flex-1">
                        <div className="flex items-center mb-2">
                          <span className={`px-2 py-1 text-xs font-medium rounded-full ${getSeverityColor(incident.severity)}`}>
                            {incident.severity.toUpperCase()}
                          </span>
                          <span className="ml-2 text-sm text-gray-600">
                            {incident.type.charAt(0).toUpperCase() + incident.type.slice(1)}
                          </span>
                        </div>
                        <p className="text-gray-900 font-medium">{incident.description}</p>
                        <p className="text-sm text-gray-600 mt-1">{incident.location.address}</p>
                      </div>
                      <div className="ml-4">
                        <button
                          onClick={() => dispatchResponse(incident)}
                          disabled={incident.status !== 'pending'}
                          className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm hover:bg-blue-700 disabled:opacity-50"
                        >
                          {incident.status === 'pending' ? 'Dispatch' : incident.status.charAt(0).toUpperCase() + incident.status.slice(1)}
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Incidents Tab */}
        {activeTab === 'incidents' && (
          <div className="space-y-6">
            <div className="flex justify-between items-center">
              <h2 className="text-xl font-bold text-gray-900">Incident Management</h2>
              <div className="flex space-x-2">
                <button className="flex items-center px-4 py-2 bg-white border rounded-lg hover:bg-gray-50">
                  <Filter className="h-4 w-4 mr-2" />
                  Filter
                </button>
                <button className="flex items-center px-4 py-2 bg-white border rounded-lg hover:bg-gray-50">
                  <Search className="h-4 w-4 mr-2" />
                  Search
                </button>
              </div>
            </div>

            <div className="grid gap-6">
              {incidents.map((incident) => (
                <motion.div
                  key={incident.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="bg-white rounded-lg shadow p-6"
                >
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center mb-3">
                        <span className={`px-3 py-1 text-sm font-medium rounded-full ${getSeverityColor(incident.severity)}`}>
                          {incident.severity.toUpperCase()}
                        </span>
                        <span className="ml-3 px-3 py-1 text-sm bg-gray-100 text-gray-700 rounded-full">
                          {incident.type.toUpperCase()}
                        </span>
                        <span className="ml-3 text-sm text-gray-500">
                          {incident.timestamp.toLocaleString()}
                        </span>
                      </div>
                      <h3 className="text-lg font-semibold text-gray-900 mb-2">{incident.description}</h3>
                      <div className="flex items-center text-sm text-gray-600 mb-3">
                        <MapPin className="h-4 w-4 mr-1" />
                        {incident.location.address}
                      </div>
                      {incident.assignedUnit && (
                        <p className="text-sm text-blue-600">Assigned: {incident.assignedUnit}</p>
                      )}
                    </div>
                    <div className="ml-6 space-y-2">
                      {incident.status === 'pending' && (
                        <button
                          onClick={() => dispatchResponse(incident)}
                          className="w-full bg-red-600 text-white px-4 py-2 rounded-lg text-sm hover:bg-red-700"
                        >
                          <Navigation className="h-4 w-4 inline mr-2" />
                          Dispatch
                        </button>
                      )}
                      {incident.status === 'dispatched' && (
                        <button
                          onClick={() => resolveIncident(incident)}
                          className="w-full bg-green-600 text-white px-4 py-2 rounded-lg text-sm hover:bg-green-700"
                        >
                          <CheckCircle className="h-4 w-4 inline mr-2" />
                          Resolve
                        </button>
                      )}
                      <button className="w-full bg-gray-200 text-gray-800 px-4 py-2 rounded-lg text-sm hover:bg-gray-300">
                        View Details
                      </button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        )}

        {/* Live Monitoring Tab */}
        {activeTab === 'monitoring' && (
          <div className="space-y-6">
            <h2 className="text-xl font-bold text-gray-900">Live Tourist Monitoring</h2>
            
            <div className="grid gap-4">
              {tourists.map((tourist) => (
                <div key={tourist.id} className="bg-white rounded-lg shadow p-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4">
                      <div className="w-12 h-12 bg-gray-200 rounded-full flex items-center justify-center">
                        <Users className="h-6 w-6 text-gray-600" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-gray-900">{tourist.name}</h3>
                        <p className="text-sm text-gray-600">ID: {tourist.digitalId}</p>
                        <p className="text-xs text-gray-500">{tourist.location.address}</p>
                      </div>
                    </div>
                    
                    <div className="flex items-center space-x-4">
                      <div className="text-right">
                        <p className="text-sm font-medium">Safety Score</p>
                        <p className="text-lg font-bold text-blue-600">{tourist.safetyScore}</p>
                      </div>
                      
                      <span className={`px-3 py-1 text-sm font-medium rounded-full ${getStatusColor(tourist.status)}`}>
                        {tourist.status.toUpperCase()}
                      </span>
                      
                      <button
                        onClick={() => {
                          const newScore = prompt('Update safety score:', tourist.safetyScore.toString());
                          if (newScore) updateSafetyScore(tourist.id, parseInt(newScore));
                        }}
                        className="bg-blue-600 text-white px-3 py-1 rounded text-sm hover:bg-blue-700"
                      >
                        Update
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Digital IDs Tab */}
        {activeTab === 'ids' && (
          <div className="space-y-6">
            <div className="flex justify-between items-center">
              <h2 className="text-xl font-bold text-gray-900">Digital ID Management</h2>
              <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700">
                Issue New ID
              </button>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {tourists.slice(0, 9).map((tourist) => (
                <div key={tourist.id} className="bg-white rounded-lg shadow p-6">
                  <div className="flex items-center justify-between mb-4">
                    <Shield className="h-8 w-8 text-blue-600" />
                    <span className={`px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(tourist.status)}`}>
                      {tourist.status.toUpperCase()}
                    </span>
                  </div>
                  
                  <h3 className="font-semibold text-gray-900 mb-2">{tourist.name}</h3>
                  <p className="text-sm text-gray-600 mb-1">ID: {tourist.digitalId}</p>
                  <p className="text-sm text-gray-600 mb-4">Score: {tourist.safetyScore}</p>
                  
                  <div className="space-y-2">
                    <button className="w-full bg-gray-200 text-gray-800 py-2 rounded text-sm hover:bg-gray-300">
                      View Details
                    </button>
                    <button className="w-full bg-red-100 text-red-800 py-2 rounded text-sm hover:bg-red-200">
                      Revoke Access
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default AuthorityDashboard;
