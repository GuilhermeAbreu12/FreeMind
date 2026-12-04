import { useEffect, useState } from "react";
import { getProjects } from "../services/project-service";

export function useProjects(userId) {
    const [projects, setProjects] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        async function loadProjects() {
            if (!userId) {
                setProjects([]);
                setLoading(false);
                return;
            }

            try {
                setLoading(true);
                setError(null);

                const data = await getProjects(userId);
                setProjects(data);
            } catch (error) {
                setError(error);
            } finally {
                setLoading(false);
            }
        }

        loadProjects();
    }, [userId]);

    return {
        projects,
        loading,
        error
    };
}