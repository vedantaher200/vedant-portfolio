import { useEffect, useState } from 'react';
import { PROFILE } from '../data/profile';

export function useResumeAvailability(): boolean {
  const [pdfAvailable, setPdfAvailable] = useState(false);

  useEffect(() => {
    const controller = new AbortController();

    fetch(PROFILE.resumePdfPath, { method: 'HEAD', signal: controller.signal })
      .then((res) => {
        const contentType = res.headers.get('content-type') ?? '';
        setPdfAvailable(res.ok && contentType.toLowerCase().includes('pdf'));
      })
      .catch(() => {
        setPdfAvailable(false);
      });

    return () => controller.abort();
  }, []);

  return pdfAvailable;
}
