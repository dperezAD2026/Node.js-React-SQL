import type { FastifyReply, FastifyRequest } from 'fastify';
import jwt, { type JwtPayload } from 'jsonwebtoken';
import jwksClient from 'jwks-rsa';

import { env } from '../config/env.js';

const client = jwksClient({
  jwksUri: `https://login.microsoftonline.com/${env.AZURE_TENANT_ID}/discovery/v2.0/keys`
});

const getSigningKey = async (kid: string): Promise<string> => {
  const key = await client.getSigningKey(kid);
  return key.getPublicKey();
};

export const authMiddleware = async (request: FastifyRequest, reply: FastifyReply): Promise<void> => {
  if (env.AUTH_DISABLED) {
    return;
  }

  const authHeader = request.headers.authorization;
  if (!authHeader?.startsWith('Bearer ')) {
    await reply.code(401).send({ message: 'Token no enviado.' });
    return;
  }

  const token = authHeader.slice('Bearer '.length);

  const decodedHeader = jwt.decode(token, { complete: true });
  if (!decodedHeader || typeof decodedHeader === 'string' || !decodedHeader.header.kid) {
    await reply.code(401).send({ message: 'Token inválido.' });
    return;
  }

  const publicKey = await getSigningKey(decodedHeader.header.kid);

  const verified = jwt.verify(token, publicKey, {
    algorithms: ['RS256'],
    audience: env.AZURE_AUDIENCE,
    issuer: `https://login.microsoftonline.com/${env.AZURE_TENANT_ID}/v2.0`
  }) as JwtPayload;

  if (env.AUTH_REQUIRED_ROLE) {
    const roles = Array.isArray(verified.roles)
      ? verified.roles
      : typeof verified.roles === 'string'
        ? [verified.roles]
        : [];

    if (!roles.includes(env.AUTH_REQUIRED_ROLE)) {
      await reply.code(403).send({ message: 'No autorizado para este recurso.' });
      return;
    }
  }

  (request as FastifyRequest & { user: JwtPayload }).user = verified;
};
