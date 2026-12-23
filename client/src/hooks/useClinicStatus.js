import { useEffect, useState } from 'react';
import { clinicConfig } from '../config/clinic.js';
import { getClinicOpenStatus } from '../utils/clinicHours.js';

export function useClinicStatus(refreshIntervalMs = 60_000) {
  const [status, setStatus] = useState(() =>
    getClinicOpenStatus(clinicConfig.hours, new Date())
  );

  useEffect(() => {
    const updateStatus = () => {
      setStatus(getClinicOpenStatus(clinicConfig.hours, new Date()));
    };

    const intervalId = window.setInterval(updateStatus, refreshIntervalMs);
    const handleVisibilityChange = () => {
      if (document.visibilityState === 'visible') {
        updateStatus();
      }
    };

    document.addEventListener('visibilitychange', handleVisibilityChange);

    return () => {
      window.clearInterval(intervalId);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
    };
  }, [refreshIntervalMs]);

  return status;
}
