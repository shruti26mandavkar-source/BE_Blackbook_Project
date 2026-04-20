/* eslint-disable prettier/prettier */
import React, { useState } from 'react';
import { Card, CardHeader, CardContent } from '../components/ui/Card';
import Button from '../components/ui/Button';
import {
  CogIcon,
  WrenchScrewdriverIcon,
  CpuChipIcon,
  BoltIcon,
  HomeModernIcon,
  TruckIcon,
  CheckCircleIcon,
  XCircleIcon,
} from '@heroicons/react/24/outline';

const DomainPreferences = () => {
  const [selectedDomains, setSelectedDomains] = useState(['plumbing', 'electrical']);
  const [selectedSkills, setSelectedSkills] = useState(['Pipe Repair', 'Wiring', 'AC Repair']);

  const domains = [
    {
      id: 'plumbing',
      name: 'Plumbing',
      description: 'Water systems, pipes, and drainage',
      icon: WrenchScrewdriverIcon,
      color: 'text-blue-600',
    },
    {
      id: 'electrical',
      name: 'Electrical',
      description: 'Wiring, panels, and electrical systems',
      icon: BoltIcon,
      color: 'text-yellow-600',
    },
    {
      id: 'hvac',
      name: 'HVAC',
      description: 'Heating, ventilation, and air conditioning',
      icon: CpuChipIcon,
      color: 'text-green-600',
    },
    {
      id: 'appliances',
      name: 'Appliances',
      description: 'Home and commercial appliance repair',
      icon: HomeModernIcon,
      color: 'text-purple-600',
    },
    {
      id: 'automotive',
      name: 'Automotive',
      description: 'Vehicle maintenance and repair',
      icon: TruckIcon,
      color: 'text-red-600',
    },
  ];

  const skillCategories = {
    plumbing: ['Pipe Repair', 'Leak Detection', 'Water Heater Installation', 'Drain Cleaning', 'Fixture Installation'],
    electrical: ['Wiring', 'Panel Upgrade', 'Smart Home Integration', 'Circuit Breaker Repair', 'Outlet Installation'],
    hvac: ['AC Repair', 'Heating Systems', 'Ventilation', 'Thermostat Installation', 'Duct Cleaning'],
    appliances: ['Refrigerator Repair', 'Washer/Dryer Repair', 'Dishwasher Repair', 'Oven Repair', 'Microwave Repair'],
    automotive: ['Engine Repair', 'Brake Service', 'Transmission Repair', 'Electrical Systems', 'Tire Service'],
  };

  const toggleDomain = (domainId) => {
    setSelectedDomains((prev) =>
      prev.includes(domainId) ? prev.filter((id) => id !== domainId) : [...prev, domainId]
    );
  };

  const toggleSkill = (skill) => {
    setSelectedSkills((prev) => (prev.includes(skill) ? prev.filter((s) => s !== skill) : [...prev, skill]));
  };

  const savePreferences = () => {
    // In a real app, this would save to backend
    alert('Preferences saved successfully!');
  };

  return (
    <div className="space-y-8 bg-white bg-opacity-40 backdrop-blur-md p-6 rounded-lg">
      {/* Header */}
      <div className="bg-hero rounded-2xl p-8 glass animate-fade-in">
        <div className="max-w-4xl">
          <h1 className="text-4xl font-bold text-fg-default mb-4 animate-slide-up">Domain Preferences & Skills</h1>
          <p className="text-lg text-fg-muted mb-6">
            Customize your expertise areas and skill categories to receive relevant tasks and training opportunities.
          </p>
        </div>
      </div>

      {/* Domain Selection */}
      <Card className="card-advanced animate-fade-in">
        <CardHeader>
          <h3 className="text-xl font-semibold text-fg-default flex items-center">
            <CogIcon className="h-6 w-6 mr-3 text-accent-fg" />
            Domain Preferences
          </h3>
          <p className="text-sm text-fg-muted mt-2">
            Select the technical domains you specialize in or want to work with.
          </p>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {domains.map((domain) => {
              const isSelected = selectedDomains.includes(domain.id);
              return (
                <div
                  key={domain.id}
                  onClick={() => toggleDomain(domain.id)}
                  className={`p-4 rounded-lg border-2 cursor-pointer transition-all duration-300 ${
                    isSelected
                      ? 'border-accent-emphasis bg-accent-emphasis/10'
                      : 'border-canvas-inset hover:border-accent-fg'
                  }`}
                >
                  <div className="flex items-center justify-between mb-3">
                    <domain.icon className={`h-8 w-8 ${domain.color}`} />
                    {isSelected ? (
                      <CheckCircleIcon className="h-6 w-6 text-green-600" />
                    ) : (
                      <XCircleIcon className="h-6 w-6 text-gray-400" />
                    )}
                  </div>
                  <h4 className="font-semibold text-fg-default mb-2">{domain.name}</h4>
                  <p className="text-sm text-fg-muted">{domain.description}</p>
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>

      {/* Skill Categories */}
      <Card className="card-advanced animate-fade-in" style={{ animationDelay: '0.2s' }}>
        <CardHeader>
          <h3 className="text-xl font-semibold text-fg-default flex items-center">
            <WrenchScrewdriverIcon className="h-6 w-6 mr-3 text-accent-fg" />
            Skill Categories
          </h3>
          <p className="text-sm text-fg-muted mt-2">
            Choose specific skills within your selected domains to refine your expertise profile.
          </p>
        </CardHeader>
        <CardContent>
          <div className="space-y-6">
            {selectedDomains.map((domainId) => {
              const domain = domains.find((d) => d.id === domainId);
              return (
                <div key={domainId} className="border-b border-canvas-inset pb-6 last:border-b-0">
                  <h4 className="font-semibold text-fg-default mb-4 flex items-center">
                    <domain.icon className={`h-5 w-5 mr-2 ${domain.color}`} />
                    {domain.name} Skills
                  </h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                    {skillCategories[domainId].map((skill) => {
                      const isSelected = selectedSkills.includes(skill);
                      return (
                        <button
                          key={skill}
                          onClick={() => toggleSkill(skill)}
                          className={`p-3 rounded-lg text-left transition-all duration-300 ${
                            isSelected
                              ? 'bg-accent-emphasis text-white'
                              : 'bg-canvas-inset hover:bg-canvas-inset/80 text-fg-default'
                          }`}
                        >
                          <div className="flex items-center justify-between">
                            <span className="text-sm font-medium">{skill}</span>
                            {isSelected && <CheckCircleIcon className="h-4 w-4" />}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>

      {/* Save Button */}
      <div className="flex justify-center">
        <Button onClick={savePreferences} className="btn-elegant px-8 py-3">
          Save Preferences
        </Button>
      </div>
    </div>
  );
};

export default DomainPreferences;
