import React, { useState } from 'react';
import { Search, Filter } from 'lucide-react';
import { PetFilters as IPetFilters } from '@/types';
import Input from '@/components/common/Input';
import Button from '@/components/common/Button';
import { SPECIES_OPTIONS, SIZE_OPTIONS, GENDER_OPTIONS } from '@/utils/constants';

interface PetFiltersProps {
  onFilter: (filters: IPetFilters) => void;
}

const PetFilters: React.FC<PetFiltersProps> = ({ onFilter }) => {
  const [filters, setFilters] = useState<IPetFilters>({});
  const [showAdvanced, setShowAdvanced] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFilters({
      ...filters,
      [name]: value || undefined,
    });
  };

  const handleSearch = () => {
    onFilter(filters);
  };

  const handleClear = () => {
    setFilters({});
    onFilter({});
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg p-6 mb-8 transition-theme">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 flex items-center">
          <Search size={20} className="mr-2" />
          Search & Filter
        </h3>
        <button
          onClick={() => setShowAdvanced(!showAdvanced)}
          className="text-primary-600 hover:text-primary-700 flex items-center"
        >
          <Filter size={16} className="mr-1" />
          {showAdvanced ? 'Hide' : 'Show'} Filters
        </button>
      </div>

      {/* Search Box */}
      <div className="mb-4">
        <input
          type="text"
          name="search"
          placeholder="Search by name or breed..."
          value={filters.search || ''}
          onChange={handleChange}
          className="input-field w-full"
        />
      </div>

      {/* Advanced Filters */}
      {showAdvanced && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-4">
          <select
            name="species"
            value={filters.species || ''}
            onChange={handleChange}
            className="input-field"
          >
            <option value="">All Species</option>
            {SPECIES_OPTIONS.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>

          <input
            type="text"
            name="breed"
            placeholder="Breed..."
            value={filters.breed || ''}
            onChange={handleChange}
            className="input-field"
          />

          <input
            type="number"
            name="age"
            placeholder="Age..."
            value={filters.age || ''}
            onChange={handleChange}
            className="input-field"
          />

          <select
            name="gender"
            value={filters.gender || ''}
            onChange={handleChange}
            className="input-field"
          >
            <option value="">All Genders</option>
            {GENDER_OPTIONS.map((g) => (
              <option key={g} value={g}>
                {g.charAt(0).toUpperCase() + g.slice(1)}
              </option>
            ))}
          </select>

          <select
            name="size"
            value={filters.size || ''}
            onChange={handleChange}
            className="input-field"
          >
            <option value="">All Sizes</option>
            {SIZE_OPTIONS.map((s) => (
              <option key={s} value={s}>
                {s.charAt(0).toUpperCase() + s.slice(1)}
              </option>
            ))}
          </select>
        </div>
      )}

      {/* Buttons */}
      <div className="flex gap-2">
        <Button onClick={handleSearch} variant="primary">
          Apply Filters
        </Button>
        <Button onClick={handleClear} variant="secondary">
          Clear Filters
        </Button>
      </div>
    </div>
  );
};

export default PetFilters;
