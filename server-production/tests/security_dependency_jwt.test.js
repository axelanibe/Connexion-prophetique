import test from 'node:test';
import assert from 'node:assert/strict';
import Fastify from 'fastify';
import fastifyJwt from '@fastify/jwt';

test('compatibilité @fastify/jwt : signature, vérification et garde Fastify', async (t) => {
  const app = Fastify();
  t.after(() => app.close());

  await app.register(fastifyJwt, {
    secret: 'secret-de-compatibilite-32-caracteres-minimum',
    sign: { expiresIn: '2m' },
  });

  app.get('/protected', async (request) => {
    await request.jwtVerify();
    return { subject: request.user.sub, role: request.user.role };
  });

  const token = app.jwt.sign({ sub: 'member-test', role: 'admin_general' });
  const decoded = app.jwt.verify(token);
  assert.equal(decoded.sub, 'member-test');
  assert.equal(decoded.role, 'admin_general');

  const authorized = await app.inject({
    method: 'GET',
    url: '/protected',
    headers: { authorization: `Bearer ${token}` },
  });
  assert.equal(authorized.statusCode, 200);
  assert.deepEqual(authorized.json(), {
    subject: 'member-test',
    role: 'admin_general',
  });

  const rejected = await app.inject({
    method: 'GET',
    url: '/protected',
    headers: { authorization: 'Bearer token-invalide' },
  });
  assert.equal(rejected.statusCode, 401);
});
