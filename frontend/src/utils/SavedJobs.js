
const STORAGE_KEY = "careerquest_saved_jobs";

export function getSavedJobs() {
  const saved = localStorage.getItem(STORAGE_KEY);
  return saved ? JSON.parse(saved) : [];
}

export function saveJob(job) {
  const savedJobs = getSavedJobs();

  const alreadySaved = savedJobs.some(
    (item) => item.id === job.id
  );

  if (alreadySaved) {
    return savedJobs;
  }

  const updatedJobs = [...savedJobs, job];

  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify(updatedJobs)
  );

  return updatedJobs;
}

export function removeSavedJob(id) {
  const updatedJobs = getSavedJobs().filter(
    (job) => job.id !== id
  );

  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify(updatedJobs)
  );

  return updatedJobs;
}
