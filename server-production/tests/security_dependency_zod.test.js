import test from 'node:test';
import assert from 'node:assert/strict';
import { z } from 'zod';

const schemaInscription = z
  .object({
    email: z.string().trim().toLowerCase().email().optional(),
    telephone: z.string().trim().min(6).max(20).optional(),
    mot_de_passe: z.string().min(8).max(128),
    nom_complet: z.string().trim().min(2).max(120).transform((value) => value.toUpperCase()),
    fonction: z.enum(['pasteur', 'responsable', 'membre']).optional(),
    etablissement_id: z.string().uuid().optional(),
    nombre_places: z.number().int().positive().nullable().optional(),
  })
  .refine((value) => value.email || value.telephone, {
    message: 'Un e-mail ou un téléphone est requis.',
  });

test('compatibilité Zod 4 : parse, trim, transform, enum, optional et nullable', () => {
  const parsed = schemaInscription.parse({
    email: '  MEMBRE@EXAMPLE.CI ',
    mot_de_passe: 'MotDePasse123',
    nom_complet: '  Jean Kouassi ',
    fonction: 'membre',
    nombre_places: null,
  });
  assert.equal(parsed.email, 'membre@example.ci');
  assert.equal(parsed.nom_complet, 'JEAN KOUASSI');
  assert.equal(parsed.nombre_places, null);
  assert.equal(parsed.telephone, undefined);
});

test('compatibilité Zod 4 : UUID, contraintes et erreurs structurées', () => {
  const invalid = schemaInscription.safeParse({
    email: 'adresse-invalide',
    mot_de_passe: 'court',
    nom_complet: 'A',
    fonction: 'inconnue',
    etablissement_id: 'pas-un-uuid',
    nombre_places: 0,
  });
  assert.equal(invalid.success, false);
  assert.ok(invalid.error instanceof z.ZodError);
  assert.ok(Array.isArray(invalid.error.issues));
  assert.ok(invalid.error.issues.length >= 5);
});

test('compatibilité Zod 4 : refine exige au moins un moyen de contact', () => {
  const invalid = schemaInscription.safeParse({
    mot_de_passe: 'MotDePasse123',
    nom_complet: 'Jean Kouassi',
  });
  assert.equal(invalid.success, false);
  assert.ok(invalid.error.issues.some((issue) => issue.message.includes('e-mail ou un téléphone')));
});
