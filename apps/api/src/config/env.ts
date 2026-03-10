import dotenv from 'dotenv';
import { z } from 'zod';

dotenv.config({ path: '../../.env' });

dotenv.config();

const envSchema = z.object({
  NODE_ENV: z.string().default('development'),
  PORT: z.coerce.number().default(4000),
  API_CORS_ORIGIN: z.string().default('http://localhost:5173'),
  AUTH_DISABLED: z.string().optional(),
  USE_MOCK_DATA: z.string().optional(),
  AUTH_REQUIRED_ROLE: z.string().optional(),
  AZURE_TENANT_ID: z.string().default('common'),
  AZURE_CLIENT_ID: z.string(),
  AZURE_AUDIENCE: z.string(),
  SQL_SERVER: z.string(),
  SQL_DATABASE: z.string(),
  SQL_USER: z.string(),
  SQL_PASSWORD: z.string(),
  SQL_ENCRYPT: z.string().default('true'),
  SQL_TRUST_CERT: z.string().default('false')
});

const parsed = envSchema.safeParse(process.env);

if (!parsed.success) {
  throw new Error(`Invalid env: ${parsed.error.message}`);
}

export const env = {
  ...parsed.data,
  AUTH_DISABLED: parsed.data.AUTH_DISABLED === 'true',
  USE_MOCK_DATA: parsed.data.USE_MOCK_DATA === 'true',
  AUTH_REQUIRED_ROLE: parsed.data.AUTH_REQUIRED_ROLE,
  SQL_ENCRYPT: parsed.data.SQL_ENCRYPT === 'true',
  SQL_TRUST_CERT: parsed.data.SQL_TRUST_CERT === 'true'
};
