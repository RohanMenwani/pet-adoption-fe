import React from 'react';
import { Edit2, Trash2, Plus } from 'lucide-react';
import { Pet } from '@/types';
import Card from '@/components/common/Card';
import Button from '@/components/common/Button';
import { formatDate, capitalizeFirst, getStatusColor } from '@/utils/helpers';

interface PetManagementProps {
  pets: Pet[];
  loading: boolean;
  onAdd: () => void;
  onEdit: (pet: Pet) => void;
  onDelete: (petId: string) => void;
}

const PetManagement: React.FC<PetManagementProps> = ({
  pets,
  loading,
  onAdd,
  onEdit,
  onDelete,
}) => {
  if (loading) {
    return <div className="animate-pulse h-96 bg-gray-200 dark:bg-gray-700 rounded-lg" />;
  }

  return (
    <Card>
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-xl font-bold text-gray-900 dark:text-gray-100">
          Manage Pets
        </h3>
        <Button onClick={onAdd} variant="primary" size="sm">
          <Plus size={16} className="mr-2" />
          Add New Pet
        </Button>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="border-b border-gray-200 dark:border-gray-700">
            <tr>
              <th className="text-left py-3 px-4 font-semibold text-gray-900 dark:text-gray-100">
                Name
              </th>
              <th className="text-left py-3 px-4 font-semibold text-gray-900 dark:text-gray-100">
                Species
              </th>
              <th className="text-left py-3 px-4 font-semibold text-gray-900 dark:text-gray-100">
                Status
              </th>
              <th className="text-left py-3 px-4 font-semibold text-gray-900 dark:text-gray-100">
                Added
              </th>
              <th className="text-right py-3 px-4 font-semibold text-gray-900 dark:text-gray-100">
                Actions
              </th>
            </tr>
          </thead>
          <tbody>
            {pets.map((pet) => (
              <tr
                key={pet._id}
                className="border-b border-gray-100 dark:border-gray-800 hover:bg-gray-50 dark:hover:bg-gray-700"
              >
                <td className="py-3 px-4">
                  <div className="font-medium text-gray-900 dark:text-gray-100">
                    {pet.name}
                  </div>
                  <div className="text-xs text-gray-500">{pet.breed}</div>
                </td>
                <td className="py-3 px-4 text-gray-600 dark:text-gray-400">
                  {pet.species}
                </td>
                <td className="py-3 px-4">
                  <span className={`badge ${getStatusColor(pet.status)}`}>
                    {capitalizeFirst(pet.status)}
                  </span>
                </td>
                <td className="py-3 px-4 text-gray-600 dark:text-gray-400">
                  {formatDate(pet.createdAt)}
                </td>
                <td className="py-3 px-4 text-right">
                  <button
                    onClick={() => onEdit(pet)}
                    className="text-primary-600 hover:text-primary-700 mr-2"
                  >
                    <Edit2 size={16} />
                  </button>
                  <button
                    onClick={() => {
                      if (confirm('Are you sure you want to delete this pet?')) {
                        onDelete(pet._id);
                      }
                    }}
                    className="text-red-600 hover:text-red-700"
                  >
                    <Trash2 size={16} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Card>
  );
};

export default PetManagement;
