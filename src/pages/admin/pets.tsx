import React, { useEffect, useState } from 'react';
import Head from 'next/head';
import Layout from '@/components/layout/Layout';
import PetManagement from '@/components/admin/PetManagement';
import Modal from '@/components/common/Modal';
import PetForm from '@/components/pets/PetForm';
import { useProtectedRoute } from '@/hooks/useProtectedRoute';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { fetchPets, createPet, updatePet, deletePet } from '@/store/slices/petSlice';
import { Pet, PetFormData } from '@/types';

const AdminPetsPage: React.FC = () => {
  const { loading } = useProtectedRoute('admin');
  const dispatch = useAppDispatch();
  const { list: pets, loading: petsLoading } = useAppSelector((state) => state.pets);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingPet, setEditingPet] = useState<Pet | null>(null);

  useEffect(() => {
    if (!loading) {
      dispatch(fetchPets({ page: 1, limit: 100 }));
    }
  }, [loading, dispatch]);

  const handleAddPet = () => {
    setEditingPet(null);
    setIsModalOpen(true);
  };

  const handleEditPet = (pet: Pet) => {
    setEditingPet(pet);
    setIsModalOpen(true);
  };

  const handleSubmit = async (data: PetFormData) => {
    if (editingPet) {
      await dispatch(updatePet({ id: editingPet._id, data }));
    } else {
      await dispatch(createPet(data));
    }
    setIsModalOpen(false);
  };

  const handleDeletePet = (petId: string) => {
    dispatch(deletePet(petId));
  };

  if (loading) return <Layout><div>Loading...</div></Layout>;

  return (
    <Layout>
      <Head>
        <title>Manage Pets - Admin</title>
      </Head>

      <div className="container-custom py-12">
        <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-8">
          Pet Management
        </h1>

        <PetManagement
          pets={pets}
          loading={petsLoading}
          onAdd={handleAddPet}
          onEdit={handleEditPet}
          onDelete={handleDeletePet}
        />
      </div>

      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={editingPet ? 'Edit Pet' : 'Add New Pet'}
      >
        <PetForm
          pet={editingPet || undefined}
          onSubmit={handleSubmit}
        />
      </Modal>
    </Layout>
  );
};

export default AdminPetsPage;
