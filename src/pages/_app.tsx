import 'font-awesome/css/font-awesome.min.css';
import '../../styles/globals.scss';
import '../../styles/typography.scss';
import '../../styles/dracula.css';
import '../../styles/portfolio.scss';

import React from 'react';
import type { AppProps } from 'next/app';

function MyApp({ Component, pageProps }: AppProps): React.JSX.Element {
  return <Component {...pageProps} />;
}

export default MyApp;
