import React from 'react';
import { asset } from '../data/catalog';

const FILE = 'assets/images/factory';

export default function FactoryImage({ lazy = false }) {
  return (
    <img
      className="factory-image"
      src={asset(`${FILE}.webp`)}
      srcSet={`${asset(`${FILE}-1024.webp`)} 1024w, ${asset(`${FILE}.webp`)} 2048w`}
      sizes="(min-width: 1280px) 1200px, 100vw"
      alt="Alfa Hardware Industries building"
      width="2048"
      height="768"
      loading={lazy ? 'lazy' : undefined}
      decoding="async"
    />
  );
}
