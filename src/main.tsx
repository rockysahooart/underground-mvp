// Must run before anything reads the URL: every load starts the Underground sequence.
import './startup/resetEntry';
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './styles/tokens.css';
import './styles/base.css';
import Startup from './startup/Startup';
import { storageAvailable } from './data/store';
import { toast } from './data/ui';
import { trackInputModality } from './data/appearance';

trackInputModality();

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Startup />
  </StrictMode>,
);

if (!storageAvailable()) toast('Storage is unavailable, so changes last only until you close this page.', { icon: 'warning', duration: 6000 });
