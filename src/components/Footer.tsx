import React from 'react';

import useCurrentDate from '../hooks/useCurrentDate';
import config from '../config';

export default function Footer({
  children,
}: React.PropsWithChildren): React.JSX.Element {
  const year = useCurrentDate()?.getFullYear() ?? config.since;

  const years =
    year === config.since ? String(year) : `${config.since}–${year}`;
  const copyright = `© ${years} ${config.fullName}`;

  return (
    <footer>
      {children ? copyright : <p>{copyright}</p>}
      {children}
    </footer>
  );
}
