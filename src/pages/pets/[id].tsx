"use client"
import React, { useState, useEffect } from 'react';
import Head from 'next/head';
import { useRouter } from 'next/router';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import Layout from '@/components/layout/Layout';
import Card from '@/components/common/Card';
import Button from '@/components/common/Button';
import Loader from '@/components/common/Loader';
import AdoptionModal from '@/components/pets/AdoptionModal';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { useAuth } from '@/hooks/useAuth';
import { fetchPetById, clearSelectedPet } from '@/store/slices/petSlice';
import { submitApplication } from '@/store/slices/applicationSlice';
import { ApplicationFormData } from '@/types';
import { ROUTES } from '@/utils/constants';
import { formatDate, capitalizeFirst, getStatusColor } from '@/utils/helpers';

const DEFAULT_PET_IMAGE = 'https://images.unsplash.com/photo-1633722715463-d30f4f325e24?w=600&h=400&fit=crop';
const PetDetailsPage: React.FC = () => {
  const router = useRouter();
  const { id } = router.query;
  const dispatch = useAppDispatch();
  const { selectedPet, loading } = useAppSelector((state) => state.pets);
  const { isAuthenticated } = useAuth();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [submitting, setSubmitting] = useState(false);


  useEffect(() => {
    if (id) {
      dispatch(fetchPetById(id as string));
    }

    return () => {
      dispatch(clearSelectedPet());
    };
  }, [id, dispatch]);

  const handleApply = async (data: ApplicationFormData) => {
    setSubmitting(true);
    try {
      await dispatch(submitApplication(data));
      setIsModalOpen(false);
    } finally {
      setSubmitting(false);
    }
  };

  if (loading || !selectedPet) {
    return (
      <Layout>
        <Loader fullPage />
      </Layout>
    );
  }

  return (
    <Layout>
      <Head>
        <title>{selectedPet.name} - PetAdopt</title>
      </Head>

      <div className="container-custom py-12">
        <Link href={ROUTES.PETS} className="flex items-center text-primary-600 hover:text-primary-700 mb-6">
          <ArrowLeft size={20} className="mr-2" />
          Back to Pets
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2">
            <div className="relative h-96 mb-6 overflow-hidden rounded-lg">
              <Image
                src={selectedPet.photos?.[1] || DEFAULT_PET_IMAGE}
                alt={selectedPet.name}
                fill
                className="object-cover"
                priority
              />
              <div className={`absolute top-4 right-4 badge ${getStatusColor(selectedPet.status)}`}>
                {capitalizeFirst(selectedPet.status)}
              </div>
            </div>

            <Card className="mb-6">
              <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
                {selectedPet.name}
              </h1>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                <div>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Species</p>
                  <p className="font-semibold text-gray-900 dark:text-white">
                    {selectedPet.species}
                  </p>
                </div>
                <div>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Breed</p>
                  <p className="font-semibold text-gray-900 dark:text-white">
                    {selectedPet.breed}
                  </p>
                </div>
                <div>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Age</p>
                  <p className="font-semibold text-gray-900 dark:text-white">
                    {selectedPet.age} years
                  </p>
                </div>
                <div>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Gender</p>
                  <p className="font-semibold text-gray-900 dark:text-white">
                    {capitalizeFirst(selectedPet.gender)}
                  </p>
                </div>
              </div>

              <div className="border-t border-gray-200 dark:border-gray-700 pt-6">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                  About
                </h3>
                <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                  {selectedPet.description}
                </p>
              </div>
            </Card>

            {selectedPet.medicalHistory && (
              <Card>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                  Medical Information
                </h3>
                <p className="text-gray-700 dark:text-gray-300 mb-4">
                  {selectedPet.medicalHistory}
                </p>

                <div className="flex gap-4">
                  {selectedPet.vaccinated && (
                    <span className="px-3 py-2 bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200 rounded-full text-sm">
                      ✓ Vaccinated
                    </span>
                  )}
                  {selectedPet.neutered && (
                    <span className="px-3 py-2 bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200 rounded-full text-sm">
                      ✓ Neutered/Spayed
                    </span>
                  )}
                </div>
              </Card>
            )}
          </div>

          {/* Sidebar */}
          <div>
            <Card className="sticky top-20">
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
                Interested in Adopting?
              </h3>

              {selectedPet.status === 'available' ? (
                <>
                  {isAuthenticated ? (
                    <Button
                      onClick={() => setIsModalOpen(true)}
                      variant="primary"
                      className="w-full"
                    >
                      Apply for Adoption
                    </Button>
                  ) : (
                    <>
                      <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
                        Please login to apply for this pet.
                      </p>
                      <Link href={ROUTES.LOGIN}>
                        <Button variant="primary" className="w-full">
                          Login to Apply
                        </Button>
                      </Link>
                    </>
                  )}
                </>
              ) : (
                <div className="p-4 bg-yellow-100 dark:bg-yellow-900 text-yellow-800 dark:text-yellow-200 rounded-lg">
                  <p className="font-semibold mb-1">This pet is not available</p>
                  <p className="text-sm">
                    {selectedPet.status === 'adopted'
                      ? 'This pet has been adopted.'
                      : 'This pet is pending adoption.'}
                  </p>
                </div>
              )}

              <div className="mt-6 pt-6 border-t border-gray-200 dark:border-gray-700">
                <p className="text-xs text-gray-500 dark:text-gray-400">
                  Added on {formatDate(selectedPet.createdAt)}
                </p>
              </div>
            </Card>
          </div>
        </div>
      </div>

      <AdoptionModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSubmit={handleApply}
        petId={selectedPet._id}
        loading={submitting}
      />
    </Layout>
  );
};

export default PetDetailsPage;
