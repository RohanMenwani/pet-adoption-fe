import React from 'react';
import { Application } from '@/types';
import ApplicationCard from './ApplicationCard';
import EmptyState from '@/components/common/EmptyState';

interface ApplicationListProps {
  applications: Application[];
  loading: boolean;
  isAdmin?: boolean;
  onApprove?: (applicationId: string) => void;
  onReject?: (applicationId: string) => void;
}

const ApplicationList: React.FC<ApplicationListProps> = ({
  applications,
  loading,
  isAdmin = false,
  onApprove,
  onReject,
}) => {
  if (loading) {
    return (
      <div className="space-y-4">
        {Array(3).fill(0).map((_, i) => (
          <div key={i} className="h-32 bg-gray-200 dark:bg-gray-700 rounded-lg animate-pulse" />
        ))}
      </div>
    );
  }

  if (applications.length === 0) {
    return (
      <EmptyState
        title="No Applications"
        description={isAdmin ? "No adoption applications yet" : "You haven't applied for any pets"}
      />
    );
  }

  return (
    <div className="space-y-4">
      {applications.map((application) => (
        <ApplicationCard
          key={application._id}
          application={application}
          isAdmin={isAdmin}
          onApprove={onApprove}
          onReject={onReject}
        />
      ))}
    </div>
  );
};

export default ApplicationList;
