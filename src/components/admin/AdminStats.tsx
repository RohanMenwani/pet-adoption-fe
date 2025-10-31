import React from 'react';
import { Users, PawPrint, CheckCircle, FileText } from 'lucide-react';
import Card from '@/components/common/Card';

interface AdminStatsProps {
  totalPets: number;
  availablePets: number;
  adoptedPets: number;
  pendingApplications: number;
}

const AdminStats: React.FC<AdminStatsProps> = ({
  totalPets,
  availablePets,
  adoptedPets,
  pendingApplications,
}) => {
  const stats = [
    {
      title: 'Total Pets',
      value: totalPets,
      icon: <PawPrint size={24} />,
      color: 'text-blue-600',
      bgColor: 'bg-blue-100 dark:bg-blue-900',
    },
    {
      title: 'Available for Adoption',
      value: availablePets,
      icon: <CheckCircle size={24} />,
      color: 'text-green-600',
      bgColor: 'bg-green-100 dark:bg-green-900',
    },
    {
      title: 'Adopted',
      value: adoptedPets,
      icon: <Users size={24} />,
      color: 'text-purple-600',
      bgColor: 'bg-purple-100 dark:bg-purple-900',
    },
    {
      title: 'Pending Applications',
      value: pendingApplications,
      icon: <FileText size={24} />,
      color: 'text-orange-600',
      bgColor: 'bg-orange-100 dark:bg-orange-900',
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
      {stats.map((stat, index) => (
        <Card key={index}>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 dark:text-gray-400 text-sm font-medium">
                {stat.title}
              </p>
              <p className="text-3xl font-bold text-gray-900 dark:text-gray-100 mt-2">
                {stat.value}
              </p>
            </div>
            <div className={`${stat.bgColor} p-3 rounded-lg ${stat.color}`}>
              {stat.icon}
            </div>
          </div>
        </Card>
      ))}
    </div>
  );
};

export default AdminStats;
