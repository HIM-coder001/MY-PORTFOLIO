import { useState } from 'react';
import { siteConfig } from '../data/siteConfig.js';

function getInitials(name) {
  return name
    .split(' ')
    .filter(Boolean)
    .map((part) => part[0])
    .slice(0, 2)
    .join('')
    .toUpperCase();
}

export default function Avatar() {
  const [failed, setFailed] = useState(false);

  if (siteConfig.photoUrl && !failed) {
    return (
      <img
        src={siteConfig.photoUrl}
        alt={`${siteConfig.name} portrait`}
        onError={() => setFailed(true)}
        className="h-full w-full object-cover"
      />
    );
  }

  return (
    <span
      role="img"
      aria-label={siteConfig.name}
      className="flex h-full w-full items-center justify-center bg-gradient-to-br from-primary/45 via-bg-card to-bg text-3xl font-extrabold tracking-tight text-white sm:text-5xl"
    >
      {getInitials(siteConfig.name)}
    </span>
  );
}
