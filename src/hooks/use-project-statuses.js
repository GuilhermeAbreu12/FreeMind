import { useEffect, useState } from 'react';
import { getProjectStatuses } from '../services/project-status-service';

export function useProjectStatuses() {
    const [projectStatuses, setProjectStatuses] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        async function loadProjectStatuses() {
            try {
                const data = await getProjectStatuses();
                setProjectStatuses(data);
            } catch (error) {
                setError(error);
            } finally {
                setLoading(false);
            }
        }

        loadProjectStatuses();
    }, []);

    return {
        projectStatuses,
        loading,
        error
    };
}