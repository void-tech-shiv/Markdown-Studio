import {test} from 'node:test';import assert from 'node:assert/strict';import {wrapSelection,stats,safeDraft} from '../src/editorLogic.js';
test('format selected text',()=>assert.deepEqual(wrapSelection('hello world',0,5,'**'),{text:'**hello** world',start:2,end:7}));
test('insert placeholder when selection is empty',()=>assert.deepEqual(wrapSelection('',0,0,'*','*','italic'),{text:'*italic*',start:1,end:7}));
test('document counts and storage validation',()=>{assert.deepEqual(stats('hello world\nnext'),{words:3,characters:16,lines:2});assert.equal(stats('  ').words,0);assert.equal(safeDraft(null,'sample'),'sample');assert.equal(safeDraft('','sample'),'');assert.equal(safeDraft('a'.repeat(100001),'sample'),'sample');});
