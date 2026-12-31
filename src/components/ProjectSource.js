import React from 'react';
import { Github } from 'lucide-react';

const base = 'https://github.com/janeezy/React-Portfolio';
const files = {
  pocket: 'tree/main/public/mobile/pocket',
  daybreak: 'tree/main/public/mobile/daybreak',
  'form-field': 'tree/main/public/mobile/form-field',
  design: 'blob/main/src/components/MobileShowcase.js',
  sales: 'tree/main/public/mobile/sales',
  support: 'tree/main/public/mobile/support',
  orbit: 'tree/main/public/apps/orbit',
  northstar: 'tree/main/public/apps/northstar',
  atlas: 'tree/main/public/apps/atlas',
  zesto: 'blob/main/public/demos/demos/zesto.html',
  lume: 'blob/main/public/demos/demos/lume.html',
  relay: 'blob/main/public/demos/demos/relay.html',
  trace: 'blob/main/public/demos/demos/trace.html',
  orders: 'blob/main/public/demos/demos/orders.html',
  inbox: 'blob/main/public/demos/demos/inbox.html',
  play: 'blob/main/public/demos/demos/play.html',
  video: 'tree/main/examples/relay-motion',
};

// Only link the public samples. The product waitlists have no public source.
export default function ProjectSource({ id, name, children = 'GitHub' }) {
  if (id && !files[id]) return null;
  const href = id ? base + '/' + files[id] : base + '#readme';
  return (
    <a className="jdSource" href={href} target="_blank" rel="noopener noreferrer"
      aria-label={name ? 'View ' + name + ' source on GitHub' : undefined}>
      <Github size={17} aria-hidden="true" />{children}
    </a>
  );
}
