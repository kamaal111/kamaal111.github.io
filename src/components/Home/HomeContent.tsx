import * as React from 'react';

import useCurrentDate from '../../hooks/useCurrentDate';
import config from '../../config';
import Footer from '../Footer';

const work = [
  {
    name: 'Mintomo',
    url: 'https://mintomo.app/',
    description:
      'Track your trading card collection and card prices on iPhone and Mac.',
    icon: 'M8 5h10v15H8z M5 17 2 4l10-2 M11 12l2-3 2 3-2 3z',
  },
  {
    name: 'namu',
    url: 'https://github.com/kamaal111/namu',
    description:
      'Create virtual machines and Git worktrees for parallel development.',
    icon: 'M12 21V7m0 9-7-7m7 7 7-7 M10 5a2 2 0 1 0 4 0 2 2 0 1 0-4 0 M2 7a2 2 0 1 0 4 0 2 2 0 1 0-4 0 M18 7a2 2 0 1 0 4 0 2 2 0 1 0-4 0',
  },
  {
    name: 'Kamaal Super Mind',
    url: 'https://github.com/kamaal111/kamaal-super-mind',
    description:
      'The skills I teach my coding agents, from testing Swift apps to shipping changes.',
    icon: 'M10 3Q10 13 2 13Q10 13 10 22Q10 13 18 13Q10 13 10 3Z M19 2v6m-3-3h6',
  },
  {
    name: 'KamaalSwift',
    url: 'https://github.com/kamaalio/KamaalSwift',
    description: 'Swift libraries I reuse across my Apple apps.',
    icon: 'M2 7l10-5 10 5-10 5z M2 12l10 5 10-5 M2 17l10 5 10-5',
  },
];

const tools = [
  {
    name: 'Kamaal Auth',
    url: 'https://github.com/Kamaalio/kamaal-auth',
    description:
      'Framework-independent authentication with server integrations and a Swift client.',
    icon: 'M6 10h12v11H6z M8 10V7a4 4 0 0 1 8 0v3 M12 14v3',
  },
  {
    name: 'hono-standard-openapi',
    url: 'https://github.com/kamaal111/hono-standard-openapi',
    description:
      'Define a Hono route once to validate requests and generate OpenAPI docs.',
    icon: 'M5 2h10l4 4v16H5z M14 2v5h5 M9 12h6 M9 16h4',
  },
  {
    name: 'api-versioning',
    url: 'https://github.com/kamaal111/api-versioning',
    description:
      'Serve multiple API versions from one handler while keeping older clients working.',
    icon: 'M3 12h6c5 0 2-7 7-7h5m-3-3 3 3-3 3 M9 12c5 0 2 7 7 7h5m-3-3 3 3-3 3',
  },
  {
    name: 'herdr++',
    url: 'https://github.com/kamaal111/herdrpp',
    description:
      'Search workspaces, worktrees and tabs in Herdr and see pull request status at a glance.',
    icon: 'M3 10a7 7 0 1 0 14 0 7 7 0 1 0-14 0 M15 15l6 6 M7 10l2 2 4-4',
  },
  {
    name: 'Codemods',
    url: 'https://github.com/kamaal111/codemods',
    description:
      'A command-line tool for migrating Jest tests to Vitest and Joi schemas to Zod.',
    icon: 'M7 7l-5 5 5 5 M17 7l5 5-5 5 M14 4l-4 16',
  },
];

function ProjectList({
  projects,
}: {
  projects: readonly (typeof work)[number][];
}): React.JSX.Element {
  return (
    <>
      {' '}
      {projects.map(({ name, url, description, icon }) => (
        <a
          className="project"
          key={url}
          href={url}
          target="_blank"
          rel="noopener noreferrer"
        >
          <svg aria-hidden="true" viewBox="0 0 24 24">
            <path d={icon} />
          </svg>
          <div>
            <strong>{name}</strong>
            {description}
          </div>
          <Arrow />
        </a>
      ))}
    </>
  );
}

function Arrow(): React.JSX.Element {
  return (
    <span aria-hidden="true" className="arrow">
      ↗
    </span>
  );
}

const careerStart = new Date('2019-11-01T00:00:00Z');

export default function HomeContent(): React.JSX.Element {
  const today = useCurrentDate();
  const experience =
    today &&
    today.getFullYear() -
      careerStart.getUTCFullYear() -
      Number(today.getMonth() < careerStart.getUTCMonth());

  return (
    <div className="portfolio">
      <header>
        <span lang="ko">안녕하세요 👋</span>
      </header>
      <main>
        <h1>
          I’m Kamaal Farah<span>.</span>
        </h1>
        <p>
          I’m a senior software engineer with{' '}
          {experience
            ? `${experience}+ years of experience`
            : 'experience since 2019'}{' '}
          building products end to end. At work, I maintain systems
          that span many microservices and build features across the stack,
          from backend services to the interfaces people use.
        </p>
        <p>
          I love building native apps for iPhone and Mac. I work with coding
          agents from the start, and when I catch myself explaining something
          twice, I turn it into a skill.
        </p>
        <nav aria-label="Profiles">
          {config.socials.map(({ name, url }) => (
            <a key={url} href={url}>
              {name} <Arrow />
            </a>
          ))}
        </nav>
        <h2>Things I’ve built</h2>
        <ProjectList projects={work} />
        <details>
          <summary>More developer tools ({tools.length})</summary>
          <ProjectList projects={tools} />
        </details>
      </main>
      <Footer>
        <a href="/privacyterms/">Privacy &amp; terms</a>
      </Footer>
    </div>
  );
}
