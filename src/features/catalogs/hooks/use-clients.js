import { useState, useEffect, useCallback } from 'react';
import { getClients } from '../services/client-service';

export function useClients(userId) {
    const [clients, setClients] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const refreshClients = useCallback(async () => {
        if (!userId) {
            setClients([]);
            setLoading(false);
            return;
        }

        try {
            setLoading(true);
            setError(null);

            const data = await getClients(userId);

            setClients(data);
        } catch (err) {
            console.error('Erro ao buscar clientes:', err);
            setError(err);
        } finally {
            setLoading(false);
        }
    }, [userId]);

    useEffect(() => {
        let active = true;

        async function fetchClients() {
            if (!userId) {
                setClients([]);
                setLoading(false);
                return;
            }

            try {
                setLoading(true);
                setError(null);

                const data = await getClients(userId);

                if (active) {
                    setClients(data);
                }
            } catch (err) {
                console.error('Erro ao buscar clientes:', err);

                if (active) {
                    setError(err);
                }
            } finally {
                if (active) {
                    setLoading(false);
                }
            }
        }

        fetchClients();

        return () => {
            active = false;
        };
    }, [userId]);

    return {
        clients,
        loading,
        error,
        refreshClients
    };
}