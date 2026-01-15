import { useState, useEffect } from 'react';
import type { Job } from '../types';

export const useJobs = () => {
    const [jobs, setJobs] = useState<Job[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const fetchJobs = async () => {
            try {
                const response = await fetch('http://localhost:8000/api/jobs');
                if (!response.ok) {
                    throw new Error('Network response was not ok');
                }
                const data = await response.json();

                const parsedJobs = data.map((job: any) => ({
                    id: String(job.id),
                    region: job.region || '',
                    jobType: job.job_type || '', // snake_case from DB
                    title: job.title || '',
                    facilityName: job.facility_name || '',
                    experience: job.experience || '',
                    link: job.link || '',
                    detailFacilityName: job.detail_facility_name || '',
                    detailAddress: job.detail_address || '',
                    detailPhone: job.detail_phone || '',
                    bodyContent: job.body_content || '',
                    email: job.email || '',
                    timestamp: job.created_at,
                }));

                setJobs(parsedJobs);
                setLoading(false);
            } catch (err: any) {
                setError(err.message || 'Failed to fetch jobs');
                setLoading(false);
            }
        };

        fetchJobs();
    }, []);

    return { jobs, loading, error };
};
