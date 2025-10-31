import React, { useState, useEffect } from 'react';
import Head from 'next/head';
import Layout from '@/components/layout/Layout';
import PetList from '@/components/pets/PetList';
import PetFilters from '@/components/pets/PetFilters';
import Pagination from '@/components/common/Pagination';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { fetchPets } from '@/store/slices/petSlice';
import { PetFilters as IPetFilters } from '@/types';

const PetsPage: React.FC = () => {
  const dispatch = useAppDispatch();
  const { list: pets, total, page, limit, loading } = useAppSelector((state) => state.pets);
  const dataPets = useAppSelector((state) => state.pets);

  const [filters, setFilters] = useState<IPetFilters>({});
console.log('__dataPets',dataPets);

  const totalPages = Math.ceil(total / limit);

  useEffect(() => {
    console.log('__dispatch calling');
    
    dispatch(fetchPets({ page, limit, filters }));
  }, [page, filters, dispatch, limit]);

  const handlePageChange = (newPage: number) => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    dispatch(fetchPets({ page: newPage, limit, filters }));
  };

  const handleFilter = (newFilters: IPetFilters) => {
    setFilters(newFilters);
    handlePageChange(1);
  };
  console.log('__pets in index',);
  

  return (
    <Layout>
      <Head>
        <title>Browse Pets - PetAdopt</title>
      </Head>

      <div className="container-custom py-12">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-2">
            Available Pets
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            Find your perfect companion among our available pets
          </p>
        </div>

        <PetFilters onFilter={handleFilter} />

        <PetList pets={pets} loading={loading} />

        {totalPages > 1 && (
          <Pagination
            currentPage={page}
            totalPages={totalPages}
            onPageChange={handlePageChange}
          />
        )}
      </div>
    </Layout>
  );
};

export default PetsPage;
