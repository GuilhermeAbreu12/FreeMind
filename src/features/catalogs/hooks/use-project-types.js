import { useEffect, useState } from 'react';
import { getProjectTypes } from '../services/project-type-service';

export function useProjectTypes() {
    const [projectTypes, setProjectTypes] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        async function loadProjectTypes() {
            try {
                const data = await getProjectTypes();
                setProjectTypes(data);
            } catch (error) {
                setError(error);
            } finally {
                setLoading(false);
            }
        }

        loadProjectTypes();
    }, []);

    return {
        projectTypes,
        loading,
        error
    };
}
