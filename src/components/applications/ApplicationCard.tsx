import React from 'react';
import { Application } from '@/types';
import { formatDate, getStatusColor, capitalizeFirst } from '@/utils/helpers';
import Card from '@/components/common/Card';

interface ApplicationCardProps {
  application: Application;
  onApprove?: (applicationId: string) => void;
  onReject?: (applicationId: string) => void;
  isAdmin?: boolean;
}

const ApplicationCard: React.FC<ApplicationCardProps> = ({
  application,
  onApprove,
  onReject,
  isAdmin = false,
}) => {
    console.log('__petData',application);


  const petData =  application?.pet ?? null;
  // const userData = typeof application.userId === 'string' 
  //   ? null 
  //   : application.userId;

    
  return (
    <Card>
      <div className="flex flex-col md:flex-row gap-4 mb-4">
        {petData && petData.photos?.[0] && (
          <img
            src={petData.photos?.[0]}
            alt={petData.name}
            className="w-24 h-24 object-cover rounded-lg"
          />
        )}

        <div className="flex-grow">
          <div className="flex items-center justify-between mb-2">
            <h3 className="text-lg font-bold text-gray-900 dark:text-gray-100">
              {petData?.name || 'Pet'}
            </h3>
            <span className={`badge ${getStatusColor(application.status)}`}>
              {capitalizeFirst(application.status)}
            </span>
          </div>

          {petData && (
            <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">
              {petData.species} • {petData.breed}
            </p>
          )}

          {/* {isAdmin && userData && (
            <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">
              Applicant: <span className="font-semibold">{userData.name}</span> ({userData.email})
            </p>
          )} */}

          <p className="text-sm text-gray-600 dark:text-gray-400">
            Applied on {formatDate(application.createdAt)}
          </p>
        </div>
      </div>

      <div className="border-t border-gray-200 dark:border-gray-700 pt-4 mt-4">
        <p className="text-sm text-gray-700 dark:text-gray-300 mb-4">
          <span className="font-semibold">Message:</span> {application.message}
        </p>

        {isAdmin && application.status === 'pending' && (
          <div className="flex gap-2">
            <button
              onClick={() => onApprove?.(application._id)}
              className="flex-1 btn-primary text-sm"
            >
              Approve
            </button>
            <button
              onClick={() => onReject?.(application._id)}
              className="flex-1 btn-secondary text-sm"
            >
              Reject
            </button>
          </div>
        )}
      </div>
    </Card>
  );
};

export default ApplicationCard;
