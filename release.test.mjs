import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {release,render} from './release.mjs';
const sha='1ab23cd4'.repeat(5);
const data=release(sha,'12345');
test('the published page identifies its commit and workflow run',()=>{
  const html=render(readFileSync('page.html','utf8'),data);
  assert.ok(html.includes('/commit/'+sha+'"'));
  assert.ok(html.includes('/actions/runs/12345"'));
  assert.match(html,/>1ab23cd</);
  assert.doesNotMatch(html,/{{/);
});
test('rejects missing or malformed build metadata',()=>{
  assert.throws(()=>release('main','12'));
  assert.throws(()=>release(sha,undefined));
  assert.throws(()=>release(sha,'123" onclick="'));
});
test('fails closed if the template loses a required link',()=>{
  assert.throws(()=>render('{{short}} {{commit}}',data),/Missing workflow/);
  assert.throws(()=>render('{{short}} {{commit}} {{workflow}} {{extra}}',data),/Unresolved/);
});
