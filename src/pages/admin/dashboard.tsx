import React, { useEffect } from 'react';
import Head from 'next/head';
import Link from 'next/link';
import Layout from '@/components/layout/Layout';
import AdminStats from '@/components/admin/AdminStats';
import Card from '@/components/common/Card';
import Button from '@/components/common/Button';
import { useProtectedRoute } from '@/hooks/useProtectedRoute';
import { useAppSelector } from '@/store/hooks';
import { ROUTES } from '@/utils/constants';

const AdminDashboard: React.FC = () => {
  const { loading } = useProtectedRoute('admin');
  const { list: pets } = useAppSelector((state) => state.pets);
  const { adminApplications } = useAppSelector((state) => state.applications);

  if (loading) return <Layout><div>Loading...</div></Layout>;

  const stats = {
    totalPets: pets.length,
    availablePets: pets.filter((p) => p.status === 'available').length,
    adoptedPets: pets.filter((p) => p.status === 'adopted').length,
    pendingApplications: adminApplications.filter((a) => a.status === 'pending').length,
  };

  return (
    <Layout>
      <Head>
        <title>Admin Dashboard - PetAdopt</title>
      </Head>

      <div className="container-custom py-12">
        <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-8">
          Admin Dashboard
        </h1>

        <AdminStats {...stats} />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card>
            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
              Manage Pets
            </h3>
            <p className="text-gray-600 dark:text-gray-400 mb-4">
              Add, edit, or delete pets from the system.
            </p>
            <Link href={ROUTES.ADMIN_PETS}>
              <Button variant="primary" className="w-full">
                Go to Pet Management
              </Button>
            </Link>
          </Card>

          <Card>
            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
              Review Applications
            </h3>
            <p className="text-gray-600 dark:text-gray-400 mb-4">
              Review and approve/reject adoption applications.
            </p>
            <Link href={ROUTES.ADMIN_APPLICATIONS}>
              <Button variant="primary" className="w-full">
                Go to Applications
              </Button>
            </Link>
          </Card>
        </div>
      </div>
    </Layout>
  );
};

export default AdminDashboard;
