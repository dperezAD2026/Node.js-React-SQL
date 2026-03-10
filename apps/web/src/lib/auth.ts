import { PublicClientApplication } from '@azure/msal-browser';

const clientId = import.meta.env.VITE_AZURE_CLIENT_ID;
const tenantId = import.meta.env.VITE_AZURE_TENANT_ID;
const redirectUri = import.meta.env.VITE_AZURE_REDIRECT_URI;

export const isAuthConfigured =
  Boolean(clientId) &&
  Boolean(tenantId) &&
  Boolean(redirectUri) &&
  clientId !== '00000000-0000-0000-0000-000000000000';

const config = {
  auth: {
    clientId: clientId ?? '',
    authority: `https://login.microsoftonline.com/${tenantId ?? 'common'}`,
    redirectUri: redirectUri ?? window.location.origin
  },
  cache: {
    cacheLocation: 'sessionStorage' as const
  }
};

export const msalInstance = isAuthConfigured ? new PublicClientApplication(config) : null;

export const loginRequest = {
  scopes: ['openid', 'profile', 'email']
};
