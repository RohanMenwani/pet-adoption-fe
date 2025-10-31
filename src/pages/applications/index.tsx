import React, { useEffect } from 'react';
import Head from 'next/head';
import Layout from '@/components/layout/Layout';
import ApplicationList from '@/components/applications/ApplicationList';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { useProtectedRoute } from '@/hooks/useProtectedRoute';
import { fetchUserApplications } from '@/store/slices/applicationSlice';

const ApplicationsPage: React.FC = () => {
  const { loading } = useProtectedRoute('user');
  const dispatch = useAppDispatch();
  const { userApplications, loading: appLoading } = useAppSelector((state) => state.applications);

  useEffect(() => {
    if (!loading) {
      dispatch(fetchUserApplications());
    }
  }, [loading, dispatch]);

  return (
    <Layout>
      <Head>
        <title>My Applications - PetAdopt</title>
      </Head>

      <div className="container-custom py-12">
        <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-2">
          My Applications
        </h1>
        <p className="text-gray-600 dark:text-gray-400 mb-8">
          Track your adoption applications and their status
        </p>

        <ApplicationList
          applications={userApplications}
          loading={appLoading}
          isAdmin={false}
        />
      </div>
    </Layout>
  );
};

export default ApplicationsPage;
