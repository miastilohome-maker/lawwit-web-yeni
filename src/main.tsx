import { createRoot } from 'react-dom/client';
import App from './App.tsx';
import ErrorBoundary from './components/ErrorBoundary';
import { FirebaseProvider } from './contexts/AuthContext';
import modalStyles from './index.css?inline';

// The approved homepage runs in the real document, not an iframe.
// Tailwind is isolated to existing application modals so it cannot change the approved CSS.
const host = document.getElementById('root')!;
const shadow = host.attachShadow({ mode: 'open' });
const styles = document.createElement('style');
styles.textContent = modalStyles + '\n:host{font-family:"Plus Jakarta Sans","Segoe UI",Arial,sans-serif;color:#142239;line-height:1.5;}';
const mount = document.createElement('div');
mount.id = 'lawwit-application-modals';
shadow.append(styles, mount);

createRoot(mount).render(
  <ErrorBoundary>
    <FirebaseProvider>
      <App />
    </FirebaseProvider>
  </ErrorBoundary>
);
