import React from 'react';
import { Pet } from '@/types';
import PetCard from './PetCard';
import EmptyState from '@/components/common/EmptyState';

interface PetListProps {
  pets: Pet[];
  loading: boolean;
}

const PetList: React.FC<PetListProps> = ({ pets, loading }) => {
  console.log('__pets',pets);
  
  if (loading) {
    return (
      <div className="pet-grid">
        {Array(12).fill(0).map((_, i) => (
          <div key={i} className="h-80 bg-gray-200 dark:bg-gray-700 rounded-lg animate-pulse" />
        ))}
      </div>
    );
  }

  if (pets?.length === 0) {
    return (
      <EmptyState
        title="No Pets Found"
        description="Try adjusting your filters or search criteria"
      />
    );
  }

  return (
    <div className="pet-grid">
      {pets?.map((pet) => (
        <PetCard key={pet._id} pet={pet} />
      ))}
    </div>
  );
};

export default PetList;
