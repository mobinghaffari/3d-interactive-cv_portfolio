
import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';

const rootElement = document.getElementById('root');
if (!rootElement) {
  throw new Error("Could not find root element to mount to");
}

// Dev-only shim: Some older React DevTools builds expect React.version to be set.
// React 19 may not expose it, which triggers a semver parse error in DevTools.
if (import.meta.env.DEV) {
  const reactAny = React as unknown as { version?: string };
  if (!reactAny.version) {
    reactAny.version = '19.0.0';
  }
}

const root = ReactDOM.createRoot(rootElement);
root.render(
  <App />
);
