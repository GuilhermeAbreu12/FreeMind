import { useEffect, useState } from 'react';
import { getMaintenancePlans } from '../services/maintenance-plans-service';

export function useMaintenancePlans() {
    const [maintenancePlans, setMaintenancePlans] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        async function loadMaintenancePlans() {
            try {
                const data = await getMaintenancePlans();
                setMaintenancePlans(data);
            } catch (error) {
                setError(error);
            } finally {
                setLoading(false);
            }
        }

        loadMaintenancePlans();
    }, []);

    return {
        maintenancePlans,
        loading,
        error
    };
}