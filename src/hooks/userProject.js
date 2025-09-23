import { useState, useEffect } from 'react';
import projectsData from '../data/projects.json';


const useProjects = () => {
    const [projects, setProjects] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);


    useEffect(() => {
        const fetchProjects = async () => {
            try{
                setLoading(true);
                await new Promise(resolve => setTimeout(resolve, 500));
                setProjects(projectsData.projects)
                setError(null);
            }
            catch(error){
                setError('Failed to load projects');
                setProjects([]);
            }
            finally {
                setLoading(false);
            }
        }

        fetchProjects();
    }, []);

    return {
    projects,
    loading,
    error
  };
};

export default useProjects;


