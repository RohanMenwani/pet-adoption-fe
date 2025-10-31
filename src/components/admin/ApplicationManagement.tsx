import React, { useState } from 'react';
import { Application } from '@/types';
import Card from '@/components/common/Card';
import Button from '@/components/common/Button';
import ApplicationCard from '@/components/applications/ApplicationCard';
import { APPLICATION_STATUS } from '@/utils/constants';

interface ApplicationManagementProps {
  applications: Application[];
  loading: boolean;
  onApprove: (applicationId: string) => void;
  onReject: (applicationId: string) => void;
}

const ApplicationManagement: React.FC<ApplicationManagementProps> = ({
  applications,
  loading,
  onApprove,
  onReject,
}) => {
  const [filter, setFilter] = useState<'all' | 'pending' | 'approved' | 'rejected'>('all');

  const filtered = applications.filter((app) => {
    if (filter === 'all') return true;
    return app.status === filter;
  });

  return (
    <Card>
      <div className="mb-6">
        <h3 className="text-xl font-bold text-gray-900 dark:text-gray-100 mb-4">
          Manage Applications
        </h3>

        <div className="flex gap-2 flex-wrap">
          {['all', 'pending', 'approved', 'rejected'].map((status) => (
            <button
              key={status}
              onClick={() => setFilter(status as any)}
              className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                filter === status
                  ? 'bg-primary-600 text-white'
                  : 'bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700'
              }`}
            >
              {status.charAt(0).toUpperCase() + status.slice(1)}
              {' '}
              ({filtered.length})
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-4">
        {loading ? (
          <div className="animate-pulse space-y-4">
            {Array(3).fill(0).map((_, i) => (
              <div key={i} className="h-32 bg-gray-200 dark:bg-gray-700 rounded-lg" />
            ))}
          </div>
        ) : filtered.length === 0 ? (
          <div className="text-center py-8">
            <p className="text-gray-500 dark:text-gray-400">
              No applications with this status
            </p>
          </div>
        ) : (
          filtered.map((application) => (
            <ApplicationCard
              key={application._id}
              application={application}
              isAdmin={true}
              onApprove={onApprove}
              onReject={onReject}
            />
          ))
        )}
      </div>
    </Card>
  );
};

export default ApplicationManagement;
