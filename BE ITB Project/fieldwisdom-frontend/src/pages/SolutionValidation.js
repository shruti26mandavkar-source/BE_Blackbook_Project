import React from 'react';
import {
  CheckCircleIcon,
  PencilIcon,
  XCircleIcon,
} from '@heroicons/react/24/outline';
import { Card, CardHeader, CardContent } from '../components/ui/Card';

const SolutionValidation = () => {
  return (
    <div className="p-6 space-y-6">
      <h1 className="text-2xl font-bold">Solution Validation & Approval</h1>
      <Card>
        <CardHeader>
          <h2 className="text-xl font-semibold flex items-center">
            <CheckCircleIcon className="h-6 w-6 mr-2 text-green-500" />
            Review Solutions Submitted by Juniors
          </h2>
        </CardHeader>
        <CardContent>
          <p>Review and validate solutions submitted by junior technicians.</p>
        </CardContent>
      </Card>
      <Card>
        <CardHeader>
          <h2 className="text-xl font-semibold flex items-center">
            <PencilIcon className="h-6 w-6 mr-2 text-blue-500" />
            Approve, Edit, or Reject Fixes
          </h2>
        </CardHeader>
        <CardContent>
          <p>Ensure the accuracy of the knowledge base by approving, editing, or rejecting fixes.</p>
        </CardContent>
      </Card>
      <Card>
        <CardHeader>
          <h2 className="text-xl font-semibold flex items-center">
            <XCircleIcon className="h-6 w-6 mr-2 text-red-500" />
            Improve Accuracy of the Knowledge Base
          </h2>
        </CardHeader>
        <CardContent>
          <p>Maintain a reliable and verified knowledge base for all technicians.</p>
        </CardContent>
      </Card>
    </div>
  );
};

export default SolutionValidation;