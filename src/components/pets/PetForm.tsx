import React, { useState } from 'react';
import { Pet, PetFormData } from '@/types';
import Button from '@/components/common/Button';
import Input from '@/components/common/Input';
import { SPECIES_OPTIONS, SIZE_OPTIONS, GENDER_OPTIONS } from '@/utils/constants';

interface PetFormProps {
  pet?: Pet;
  onSubmit: (data: PetFormData) => Promise<void>;
  loading?: boolean;
}

const PetForm: React.FC<PetFormProps> = ({ pet, onSubmit, loading = false }) => {
  const [formData, setFormData] = useState<PetFormData>(
    pet
      ? {
          name: pet.name,
          species: pet.species,
          breed: pet.breed,
          age: pet.age,
          gender: pet.gender,
          size: pet.size,
          color: pet.color,
          description: pet.description,
          imageUrl: pet.imageUrl,
          medicalHistory: pet.medicalHistory,
          vaccinated: pet.vaccinated,
          neutered: pet.neutered,
        }
      : {
          name: '',
          species: '',
          breed: '',
          age: 0,
          gender: 'male',
          size: 'medium',
          color: '',
          description: '',
          imageUrl: '',
          medicalHistory: '',
          vaccinated: false,
          neutered: false,
        }
  );

  const [errors, setErrors] = useState<Record<string, string>>({});

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.name) newErrors.name = 'Pet name is required';
    if (!formData.species) newErrors.species = 'Species is required';
    if (!formData.breed) newErrors.breed = 'Breed is required';
    if (formData.age < 0 || formData.age > 30) newErrors.age = 'Age must be between 0 and 30';
    if (!formData.color) newErrors.color = 'Color is required';
    if (formData.description.length < 10) newErrors.description = 'Description must be at least 10 characters';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value, type } = e.target;

    if (type === 'checkbox') {
      setFormData({
        ...formData,
        [name]: (e.target as HTMLInputElement).checked,
      });
    } else {
      setFormData({
        ...formData,
        [name]: name === 'age' ? parseInt(value) || 0 : value,
      });
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) return;

    try {
      await onSubmit(formData);
      setFormData({
        name: '',
        species: '',
        breed: '',
        age: 0,
        gender: 'male',
        size: 'medium',
        color: '',
        description: '',
        imageUrl: '',
        medicalHistory: '',
        vaccinated: false,
        neutered: false,
      });
    } catch (err) {
      // Error handling done in parent
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Input
          label="Pet Name"
          name="name"
          value={formData.name}
          onChange={handleChange}
          error={errors.name}
          required
          disabled={loading}
        />

        <div>
          <label className="block text-sm font-medium text-gray-900 dark:text-gray-100 mb-1">
            Species *
          </label>
          <select
            name="species"
            value={formData.species}
            onChange={handleChange}
            className="input-field"
            disabled={loading}
          >
            <option value="">Select Species</option>
            {SPECIES_OPTIONS.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
          {errors.species && <p className="text-red-500 text-sm mt-1">{errors.species}</p>}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Input
          label="Breed"
          name="breed"
          value={formData.breed}
          onChange={handleChange}
          error={errors.breed}
          required
          disabled={loading}
        />

        <Input
          label="Age (years)"
          name="age"
          type="number"
          value={formData.age.toString()}
          onChange={handleChange}
          error={errors.age}
          required
          disabled={loading}
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-900 dark:text-gray-100 mb-1">
            Gender *
          </label>
          <select
            name="gender"
            value={formData.gender}
            onChange={handleChange}
            className="input-field"
            disabled={loading}
          >
            {GENDER_OPTIONS.map((g) => (
              <option key={g} value={g}>
                {g.charAt(0).toUpperCase() + g.slice(1)}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-900 dark:text-gray-100 mb-1">
            Size *
          </label>
          <select
            name="size"
            value={formData.size}
            onChange={handleChange}
            className="input-field"
            disabled={loading}
          >
            {SIZE_OPTIONS.map((s) => (
              <option key={s} value={s}>
                {s.charAt(0).toUpperCase() + s.slice(1)}
              </option>
            ))}
          </select>
        </div>

        <Input
          label="Color"
          name="color"
          value={formData.color}
          onChange={handleChange}
          error={errors.color}
          required
          disabled={loading}
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-900 dark:text-gray-100 mb-1">
          Description *
        </label>
        <textarea
          name="description"
          value={formData.description}
          onChange={handleChange}
          placeholder="Describe the pet's personality, behavior, and characteristics..."
          className="input-field w-full h-24 resize-none"
          disabled={loading}
        />
        {errors.description && <p className="text-red-500 text-sm mt-1">{errors.description}</p>}
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-900 dark:text-gray-100 mb-1">
          Image URL
        </label>
        <Input
          name="imageUrl"
          value={formData.imageUrl}
          onChange={handleChange}
          placeholder="https://example.com/image.jpg"
          disabled={loading}
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-900 dark:text-gray-100 mb-1">
          Medical History
        </label>
        <textarea
          name="medicalHistory"
          value={formData.medicalHistory}
          onChange={handleChange}
          placeholder="Any medical history or special care requirements..."
          className="input-field w-full h-20 resize-none"
          disabled={loading}
        />
      </div>

      <div className="flex space-x-6">
        <label className="flex items-center">
          <input
            type="checkbox"
            name="vaccinated"
            checked={formData.vaccinated}
            onChange={handleChange}
            className="mr-2"
            disabled={loading}
          />
          <span className="text-sm text-gray-900 dark:text-gray-100">Vaccinated</span>
        </label>

        <label className="flex items-center">
          <input
            type="checkbox"
            name="neutered"
            checked={formData.neutered}
            onChange={handleChange}
            className="mr-2"
            disabled={loading}
          />
          <span className="text-sm text-gray-900 dark:text-gray-100">Neutered/Spayed</span>
        </label>
      </div>

      <div className="flex gap-2 pt-4">
        <Button type="submit" variant="primary" disabled={loading}>
          {loading ? 'Saving...' : pet ? 'Update Pet' : 'Add Pet'}
        </Button>
      </div>
    </form>
  );
};

export default PetForm;
