import { useEffect, useState } from 'react';
import { getTechnologies } from '../services/technology-service';

export function useTechnologies() {
    const [technologies, setTechnologies] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        async function loadTechnologies() {
            try {
                const data = await getTechnologies();
                setTechnologies(data);
            } catch (error) {
                setError(error);
            } finally {
                setLoading(false);
            }
        }

        loadTechnologies();
    }, []);

    return {
        technologies,
        loading,
        error
    };
}