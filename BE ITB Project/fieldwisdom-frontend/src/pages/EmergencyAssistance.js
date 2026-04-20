import React from 'react';
import {
  BellAlertIcon,
  CameraIcon,
  ChatBubbleLeftRightIcon,
} from '@heroicons/react/24/outline';
import { Card, CardHeader, CardContent } from '../components/ui/Card';

const EmergencyAssistance = () => {
  return (
    <div className="p-6 space-y-6">
      <h1 className="text-2xl font-bold">Emergency Assistance Support</h1>
      <Card>
        <CardHeader>
          <h2 className="text-xl font-semibold flex items-center">
            <BellAlertIcon className="h-6 w-6 mr-2 text-red-500" />
            Receive Instant Alerts from Juniors
          </h2>
        </CardHeader>
        <CardContent>
          <p>Get notified immediately when junior technicians need urgent assistance.</p>
        </CardContent>
      </Card>
      <Card>
        <CardHeader>
          <h2 className="text-xl font-semibold flex items-center">
            <CameraIcon className="h-6 w-6 mr-2 text-blue-500" />
            View Issue Details & Images
          </h2>
        </CardHeader>
        <CardContent>
          <p>Access detailed descriptions and images of the issues reported.</p>
        </CardContent>
      </Card>
      <Card>
        <CardHeader>
          <h2 className="text-xl font-semibold flex items-center">
            <ChatBubbleLeftRightIcon className="h-6 w-6 mr-2 text-green-500" />
            Provide Real-Time Guidance
          </h2>
        </CardHeader>
        <CardContent>
          <p>Assist junior technicians in real-time to resolve critical problems.</p>
        </CardContent>
      </Card>
    </div>
  );
};

export default EmergencyAssistance;