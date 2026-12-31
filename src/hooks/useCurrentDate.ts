import { useEffect, useState } from 'react';

export default function useCurrentDate(): Date | null {
  // Keep the first render consistent with the static export.
  const [today, setToday] = useState<Date | null>(null);

  useEffect(() => {
    setToday(new Date());
  }, []);

  return today;
}
