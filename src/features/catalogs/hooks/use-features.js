import { useEffect, useState } from 'react';
import { getFeatures } from '../services/features-price-service';

export function useFeatures() {
    const [features, setFeatures] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        async function loadFeatures() {
            try {
                const data = await getFeatures();
                setFeatures(data);
            } catch (error) {
                setError(error);
            } finally {
                setLoading(false);
            }
        }

        loadFeatures();
    }, []);

    return {
        features,
        loading,
        error
    };
}