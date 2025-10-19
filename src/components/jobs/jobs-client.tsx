"use client";

import { useState } from 'react';
import { JobRun } from '@/lib/types';
import { JobsTable } from './jobs-table';
import { JobAnalysis } from './job-analysis';

interface JobsClientProps {
  jobs: JobRun[];
}

export function JobsClient({ jobs }: JobsClientProps) {
  const [selectedJob, setSelectedJob] = useState<JobRun | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleAnalyzeClick = (job: JobRun) => {
    setSelectedJob(job);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedJob(null);
  };

  return (
    <>
      <JobsTable jobs={jobs} onAnalyzeClick={handleAnalyzeClick} />
      <JobAnalysis job={selectedJob} isOpen={isModalOpen} onClose={handleCloseModal} />
    </>
  );
}
