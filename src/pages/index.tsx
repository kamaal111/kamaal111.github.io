import React from 'react';
import Head from 'next/head';

import HomeContent from '../components/Home/HomeContent';
import config from '../config';

export default function Home(): React.JSX.Element {
  return (
    <>
      <Head>
        <title>{config.fullName} · Senior Software Engineer</title>
        <meta
          name="description"
          content="I build products end to end, native apps for iPhone and Mac, and tools for working with coding agents."
        />
      </Head>
      <HomeContent />
    </>
  );
}
