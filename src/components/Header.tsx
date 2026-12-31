import React from 'react';
import Link from 'next/link';

import config from '../config';

export default function Header(): React.JSX.Element {
  return (
    <header className="header">
      <Link className="home-link" href="/">
        {config.fullName}
      </Link>
    </header>
  );
}
