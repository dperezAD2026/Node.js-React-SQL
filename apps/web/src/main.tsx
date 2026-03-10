import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { MsalProvider } from '@azure/msal-react';
import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';

import App from './App';
import { isAuthConfigured, loginRequest, msalInstance } from './lib/auth';
import './styles/global.css';

const queryClient = new QueryClient();

const root = ReactDOM.createRoot(document.getElementById('root')!);

const renderApp = (useMsalProvider: boolean): void => {
  if (useMsalProvider && msalInstance) {
    root.render(
      <React.StrictMode>
        <MsalProvider instance={msalInstance}>
          <QueryClientProvider client={queryClient}>
            <BrowserRouter>
              <App />
            </BrowserRouter>
          </QueryClientProvider>
        </MsalProvider>
      </React.StrictMode>
    );
    return;
  }

  root.render(
    <React.StrictMode>
      <QueryClientProvider client={queryClient}>
        <BrowserRouter>
          <App />
        </BrowserRouter>
      </QueryClientProvider>
    </React.StrictMode>
  );
};

if (!isAuthConfigured || !msalInstance) {
  renderApp(false);
} else {
  const instance = msalInstance;

  instance
    .initialize()
    .then(async () => {
      const accounts = instance.getAllAccounts();
      if (accounts.length > 0) {
        instance.setActiveAccount(accounts[0]);
      } else {
        await instance.loginPopup(loginRequest);
        const nextAccounts = instance.getAllAccounts();
        if (nextAccounts.length > 0) {
          instance.setActiveAccount(nextAccounts[0]);
        }
      }

      renderApp(true);
    })
    .catch(() => {
      renderApp(false);
    });
}
