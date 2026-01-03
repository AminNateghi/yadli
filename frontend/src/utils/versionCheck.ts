import { compareVersions } from 'compare-versions';

const versionInterval = 60_000; // 1 minute
let currentVersion: string | null = null;

export const initVersionCheck = (onUpdateAvailable: () => void) => {
  const fetchVersion = async () => {
    try {
      const response = await fetch('/version.json?nocache=' + Date.now());
      const data = await response.json();
      const latestVersion = data.version;

      if (currentVersion === null) {
        currentVersion = latestVersion;
      } else if (compareVersions(latestVersion, currentVersion) > 0) {
        console.info('ℹ️ New version available:', latestVersion);
        currentVersion = latestVersion;
        onUpdateAvailable();
      }
    } catch (error) {
      console.error('Failed to fetch version:', error);
    }
  };

  fetchVersion(); // Initial check
  const intervalId = setInterval(fetchVersion, versionInterval);

  return () => clearInterval(intervalId);
};
