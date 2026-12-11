// Tests purs des reçus de lecture, niveau 1, 10 déc. 2026 :
// aucun serveur, aucune base. Lancer depuis server-production :
//   node --test tests/messagerie_lecture_pur.test.js
// La route POST /messagerie/conversations/:id/lu pose le
// last_read_at de l'appelant, et le détail de la conversation
// l'expose pour les autres participants.
import test from 'node:test';
import assert from 'node:assert/strict';
import {
  SQL_MARQUER_LUE,
  SQL_PARTICIPANTS_CONVERSATION,
} from '../src/messagerie.js';

test('marquer lue : la requête vise la participation active', () => {
  assert.match(SQL_MARQUER_LUE, /UPDATE conversation_participants/);
  assert.match(SQL_MARQUER_LUE, /SET last_read_at = NOW\(\)/);
  assert.match(SQL_MARQUER_LUE, /conversation_id = \$1/);
  assert.match(SQL_MARQUER_LUE, /member_id = \$2/);
  assert.match(SQL_MARQUER_LUE, /is_active/);
  assert.match(SQL_MARQUER_LUE, /RETURNING last_read_at/);
});

test('détail : les participants portent leur dernière lecture', () => {
  assert.match(
    SQL_PARTICIPANTS_CONVERSATION,
    /cp\.last_read_at/,
  );
  assert.match(
    SQL_PARTICIPANTS_CONVERSATION,
    /FROM conversation_participants cp/,
  );
});
