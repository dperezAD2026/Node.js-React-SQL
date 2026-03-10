import sql from 'mssql';

import { env } from '../config/env.js';

let pool: sql.ConnectionPool | null = null;

const parseServer = (value: string): { server: string; port: number } => {
  const normalized = value.replace(/^tcp:/i, '').trim();
  const [host, portStr] = normalized.split(',');
  const port = Number(portStr ?? '1433');
  return { server: host, port: Number.isNaN(port) ? 1433 : port };
};

export const getSqlPool = async (): Promise<sql.ConnectionPool> => {
  if (pool) {
    return pool;
  }

  const serverConfig = parseServer(env.SQL_SERVER);

  pool = await sql.connect({
    user: env.SQL_USER,
    password: env.SQL_PASSWORD,
    server: serverConfig.server,
    port: serverConfig.port,
    database: env.SQL_DATABASE,
    options: {
      encrypt: env.SQL_ENCRYPT,
      trustServerCertificate: env.SQL_TRUST_CERT
    }
  });

  return pool;
};

export { sql };
