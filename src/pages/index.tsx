"use client"
import React from 'react';
import Head from 'next/head';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import Layout from '@/components/layout/Layout';
import Button from '@/components/common/Button';
import { useAuth } from '@/hooks/useAuth';
import { ROUTES } from '@/utils/constants';

const Home: React.FC = () => {
  const { isAuthenticated } = useAuth();

  return (
    <Layout>
      <Head>
        <title>PetAdopt - Find Your Perfect Pet</title>
      </Head>

      {/* Hero Section */}
      <section className="bg-gradient-to-r from-primary-50 to-blue-50 dark:from-gray-900 dark:to-gray-800 py-20">
        <div className="container-custom">
          <div className="max-w-2xl">
            <h1 className="text-5xl font-bold text-gray-900 dark:text-white mb-4">
              Find Your Perfect Pet
            </h1>
            <p className="text-xl text-gray-600 dark:text-gray-300 mb-8">
              Give a loving pet a second chance at happiness. Browse adoptable pets and start your journey today.
            </p>
            <div className="flex gap-4">
              <Link href={ROUTES.PETS}>
                <Button variant="primary" className='flex items-center' size="lg">
                  Browse Pets
                  <ArrowRight size={20} className="ml-2" />
                </Button>
              </Link>
              {!isAuthenticated && (
                <Link href={ROUTES.REGISTER}>
                  <Button variant="secondary" size="lg">
                    Get Started
                  </Button>
                </Link>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16">
        <div className="container-custom">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-12 text-center">
            Why Choose PetAdopt?
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: 'Browse Safely',
                description: 'View detailed information and health history of every pet',
              },
              {
                title: 'Easy Application',
                description: 'Simple adoption application process that takes just minutes',
              },
              {
                title: 'Find the Perfect Match',
                description: 'Filter by species, breed, age, and more to find your ideal companion',
              },
            ].map((feature, i) => (
              <div key={i} className="bg-white dark:bg-gray-800 p-8 rounded-lg shadow-sm">
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
                  {feature.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-400">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-primary-600 text-white py-12">
        <div className="container-custom text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to Adopt?</h2>
          <p className="text-lg mb-8 opacity-90">
            Start browsing available pets and find your perfect companion today.
          </p>
          <Link href={ROUTES.PETS}>
            <Button variant="secondary" size="lg" className="bg-white hover:bg-gray-100 text-primary-600">
              View All Pets
            </Button>
          </Link>
        </div>
      </section>
    </Layout>
  );
};

export default Home;