const test = require('node:test');
const assert = require('node:assert');
const { difference } = require('./');

test('the first name stays when one square cuts another', () => {
  const a = { type: 'Feature', properties: { name: 'a' }, geometry: { type: 'Polygon', coordinates: [[[0, 0], [4, 0], [4, 4], [0, 4], [0, 0]]] } };
  const b = { type: 'Feature', properties: { name: 'b' }, geometry: { type: 'Polygon', coordinates: [[[2, 2], [6, 2], [6, 6], [2, 6], [2, 2]]] } };
  const out = difference({ type: 'FeatureCollection', features: [a, b] });
  assert.equal(out.geometry.type, 'Polygon');
  assert.equal(out.properties.name, 'a');
  assert.deepEqual(out.geometry.coordinates[0][0], out.geometry.coordinates[0].at(-1));
});
