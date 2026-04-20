import React from 'react';
import {
  DocumentTextIcon,
  ArrowUpTrayIcon as UploadIcon,
  TagIcon,
} from '@heroicons/react/24/outline';
import { Card, CardHeader, CardContent } from '../components/ui/Card';

const KnowledgeCapture = () => {
  return (
    <div className="p-6 space-y-6">
      <h1 className="text-2xl font-bold">Knowledge Capture</h1>
      <Card>
        <CardHeader>
          <h2 className="text-xl font-semibold flex items-center">
            <DocumentTextIcon className="h-6 w-6 mr-2 text-blue-500" />
            Add Troubleshooting Solutions
          </h2>
        </CardHeader>
        <CardContent>
          <p>Preserve expert knowledge by adding detailed troubleshooting solutions.</p>
        </CardContent>
      </Card>
      <Card>
        <CardHeader>
          <h2 className="text-xl font-semibold flex items-center">
            <UploadIcon className="h-6 w-6 mr-2 text-green-500" />
            Upload Repair Steps, Manuals & Safety Tips
          </h2>
        </CardHeader>
        <CardContent>
          <p>Upload and organize repair steps, manuals, and safety tips for easy access.</p>
        </CardContent>
      </Card>
      <Card>
        <CardHeader>
          <h2 className="text-xl font-semibold flex items-center">
            <TagIcon className="h-6 w-6 mr-2 text-yellow-500" />
            Tag Equipment & Fault Categories
          </h2>
        </CardHeader>
        <CardContent>
          <p>Tag solutions with relevant equipment and fault categories for better organization.</p>
        </CardContent>
      </Card>
    </div>
  );
};

export default KnowledgeCapture;