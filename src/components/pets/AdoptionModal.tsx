import React, { useState } from 'react';
import Modal from '@/components/common/Modal';
import Button from '@/components/common/Button';
import Input from '@/components/common/Input';
import { ApplicationFormData } from '@/types';

interface AdoptionModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (data: ApplicationFormData) => Promise<void>;
  petId: string;
  loading?: boolean;
}

const AdoptionModal: React.FC<AdoptionModalProps> = ({
  isOpen,
  onClose,
  onSubmit,
  petId,
  loading = false,
}) => {
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!message.trim()) {
      setError('Please provide a message');
      return;
    }

    if (message.length < 10) {
      setError('Message must be at least 10 characters');
      return;
    }

    try {
      await onSubmit({
        petId,
        message: message.trim(),
      });
      setMessage('');
      onClose();
    } catch (err) {
      setError('Failed to submit application');
    }
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Apply for Adoption">
      <form onSubmit={handleSubmit}>
        <div className="mb-4">
          <label className="block text-sm font-medium text-gray-900 dark:text-gray-100 mb-2">
            Tell us about yourself *
          </label>
          <textarea
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Share why you want to adopt this pet and about your home environment..."
            className="input-field w-full h-32 resize-none"
            disabled={loading}
          />
          {error && <p className="text-red-500 text-sm mt-1">{error}</p>}
          <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
            Minimum 10 characters required
          </p>
        </div>

        <div className="flex gap-2">
          <Button
            type="submit"
            variant="primary"
            disabled={loading}
          >
            {loading ? 'Submitting...' : 'Submit Application'}
          </Button>
          <Button
            type="button"
            variant="secondary"
            onClick={onClose}
            disabled={loading}
          >
            Cancel
          </Button>
        </div>
      </form>
    </Modal>
  );
};

export default AdoptionModal;
