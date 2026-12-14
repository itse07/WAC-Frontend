import { createRoot } from 'react-dom/client';
import { Provider } from 'react-redux';
import { App } from './app/App';
import { store } from './app/store';
import './styles/theme.css';
import './styles/ui.css';
import './styles/login.css';
import './styles/workspace.css';
import './styles/dashboard.css';
import './styles/records.css';
import './styles/forms.css';
import './styles/responsive.css';

// Existing invitations were shared as #registration/key before the React migration.
if (/^#[a-z]/.test(location.hash)) history.replaceState(null, '', '#/' + location.hash.slice(1));
createRoot(document.getElementById('root')).render(<Provider store={store}><App /></Provider>);
