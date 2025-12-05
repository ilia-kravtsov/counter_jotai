import { createRoot } from 'react-dom/client';
import { Provider } from 'jotai';
import App from './components/App';

createRoot(document.getElementById('root')!).render(
  <Provider>
    <App />
  </Provider>
);
