import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Heart } from 'lucide-react';
import { Pet } from '@/types';
import { ROUTES } from '@/utils/constants';
import { getStatusColor, capitalizeFirst } from '@/utils/helpers';
import Card from '@/components/common/Card';

interface PetCardProps {
  pet: Pet;
}

const DEFAULT_PET_IMAGE = 'https://images.unsplash.com/photo-1633722715463-d30f4f325e24?w=400&h=300&fit=crop';
const PetCard: React.FC<PetCardProps> = ({ pet }) => {
  return (
    <Link href={ROUTES.PET_DETAILS(pet._id)}>
      <Card className="card-hover cursor-pointer">
        <div className="relative mb-4 h-48 overflow-hidden rounded-lg bg-gray-200 w-full dark:bg-gray-700">
          <Image
            src={pet?.photos?.[0] || DEFAULT_PET_IMAGE}
            alt={pet.name}
            fill
            className="object-cover"
            // sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
          <div className={`absolute top-2 right-2 badge ${getStatusColor(pet.status)}`}>
            {capitalizeFirst(pet.status)}
          </div>
        </div>

        <h3 className="text-xl font-bold text-gray-900 dark:text-gray-100 mb-2">
          {pet.name}
        </h3>

        <div className="space-y-1 text-sm text-gray-600 dark:text-gray-400 mb-4">
          <p><span className="font-semibold">{pet.species}</span> • {pet.breed}</p>
          <p>{capitalizeFirst(pet.gender)} • {capitalizeFirst(pet.size)} • {pet.age} years</p>
          <p className="text-gray-500">{pet.color}</p>
        </div>

        <div className="flex items-center justify-between pt-4 border-t border-gray-200 dark:border-gray-700">
          <div className="flex space-x-2">
            {pet.vaccinated && (
              <span className="text-xs bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200 px-2 py-1 rounded">
                Vaccinated
              </span>
            )}
            {pet.neutered && (
              <span className="text-xs bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200 px-2 py-1 rounded">
                Neutered
              </span>
            )}
          </div>
          <Heart size={20} className="text-gray-400 hover:text-red-500" />
        </div>
      </Card>
    </Link>
  );
};

export default PetCard;