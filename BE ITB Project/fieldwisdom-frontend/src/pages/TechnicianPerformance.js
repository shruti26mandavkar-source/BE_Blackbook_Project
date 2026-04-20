import React from 'react';
import {
  ChartBarIcon,
  ArrowTrendingUpIcon as TrendingUpIcon,
  UserGroupIcon,
} from '@heroicons/react/24/outline';
import { Card, CardHeader, CardContent } from '../components/ui/Card';

const TechnicianPerformance = () => {
  return (
    <div className="p-6 space-y-6">
      <h1 className="text-2xl font-bold">Technician Performance Monitoring</h1>
      <Card>
        <CardHeader>
          <h2 className="text-xl font-semibold flex items-center">
            <ChartBarIcon className="h-6 w-6 mr-2 text-blue-500" />
            Track Performance & Skill Gaps
          </h2>
        </CardHeader>
        <CardContent>
          <p>Monitor the performance of technicians and identify skill gaps for improvement.</p>
        </CardContent>
      </Card>
      <Card>
        <CardHeader>
          <h2 className="text-xl font-semibold flex items-center">
            <TrendingUpIcon className="h-6 w-6 mr-2 text-green-500" />
            View Fix Success Rates
          </h2>
        </CardHeader>
        <CardContent>
          <p>Analyze the success rates of fixes performed by technicians.</p>
        </CardContent>
      </Card>
      <Card>
        <CardHeader>
          <h2 className="text-xl font-semibold flex items-center">
            <UserGroupIcon className="h-6 w-6 mr-2 text-purple-500" />
            Recommend Improvement Areas
          </h2>
        </CardHeader>
        <CardContent>
          <p>Provide actionable recommendations to technicians for their professional growth.</p>
        </CardContent>
      </Card>
    </div>
  );
};

export default TechnicianPerformance;