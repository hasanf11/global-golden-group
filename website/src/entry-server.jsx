import React from 'react';
import { renderToString } from 'react-dom/server';
import Site from './App.jsx';
import * as data from './data.js';

export function render(page) {
  return renderToString(
    <React.StrictMode>
      <Site page={page} />
    </React.StrictMode>
  );
}

export { data };
