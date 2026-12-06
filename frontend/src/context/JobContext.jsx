
import {
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";

import {
  getJobs,
  createJob,
  updateJob,
  deleteJob,
} from "../services/jobService";

import { useAuth } from "./AuthContext";

const JobContext = createContext();

export function JobProvider({ children }) {
  const { token } = useAuth();

  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    // Don't request jobs when the user is logged out
    if (!token) {
      setJobs([]);
      setError(null);
      setLoading(false);
      return;
    }

    async function loadJobs() {
      setLoading(true);
      setError(null);

      try {
        const data = await getJobs();
        setJobs(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    loadJobs();
  }, [token]);

  async function addJob(job) {
    const savedJob = await createJob(job);
    setJobs((previousJobs) => [...previousJobs, savedJob]);
    return savedJob;
  }

  async function editJob(id, updatedJob) {
    const savedJob = await updateJob(id, updatedJob);

    setJobs((previousJobs) =>
      previousJobs.map((job) =>
        job.id === id ? savedJob : job
      )
    );

    return savedJob;
  }

  async function removeJob(id) {
    await deleteJob(id);

    setJobs((previousJobs) =>
      previousJobs.filter((job) => job.id !== id)
    );
  }

  return (
    <JobContext.Provider
      value={{
        jobs,
        loading,
        error,
        addJob,
        editJob,
        removeJob,
      }}
    >
      {children}
    </JobContext.Provider>
  );
}

export function useJobs() {
  return useContext(JobContext);
}
