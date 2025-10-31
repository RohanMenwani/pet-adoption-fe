import React, { useEffect } from 'react';
import Head from 'next/head';
import Layout from '@/components/layout/Layout';
import ApplicationManagement from '@/components/admin/ApplicationManagement';
import { useProtectedRoute } from '@/hooks/useProtectedRoute';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { fetchAllApplications, updateApplicationStatus } from '@/store/slices/applicationSlice';

const AdminApplicationsPage: React.FC = () => {
  const { loading } = useProtectedRoute('admin');
  const dispatch = useAppDispatch();
  const { adminApplications, loading: appLoading } = useAppSelector((state) => state.applications);

  useEffect(() => {
    if (!loading) {
      dispatch(fetchAllApplications());
    }
  }, [loading, dispatch]);

  const handleApprove = (applicationId: string) => {
    dispatch(updateApplicationStatus({
      applicationId,
      status: 'approved',
    }));
  };

  const handleReject = (applicationId: string) => {
    dispatch(updateApplicationStatus({
      applicationId,
      status: 'rejected',
    }));
  };

  if (loading) return <Layout><div>Loading...</div></Layout>;

  return (
    <Layout>
      <Head>
        <title>Manage Applications - Admin</title>
      </Head>

      <div className="container-custom py-12">
        <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-8">
          Application Management
        </h1>

        <ApplicationManagement
          applications={adminApplications}
          loading={appLoading}
          onApprove={handleApprove}
          onReject={handleReject}
        />
      </div>
    </Layout>
  );
};

export default AdminApplicationsPage;
