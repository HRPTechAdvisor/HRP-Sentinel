import {test} from 'node:test';
import assert from 'node:assert/strict';
import {report} from '../public/hrp-reports/sla.mjs';
const start='2026-01-01T00:00:00Z',end='2026-01-01T01:00:00Z',mid='2026-01-01T00:30:00Z';
test('full coverage',()=>{const r=report({start,end,intervals:[{start,end,status:'up'}]});assert.equal(r.slaStatus,'met');assert.equal(r.coveragePercent,100)});
test('missing evidence is not uptime',()=>{const r=report({start,end,intervals:[{start,end:mid,status:'up'}]});assert.equal(r.observedAvailabilityPercent,100);assert.equal(r.slaStatus,'indeterminate');assert.equal(r.unknownMs,1800000)});
test('observed downtime',()=>{const r=report({start,end,intervals:[{start,end:mid,status:'up'},{start:mid,end,status:'down'}]});assert.equal(r.slaStatus,'missed');assert.equal(r.observedIncidentCount,1)});
test('reject overlaps',()=>assert.throws(()=>report({start,end,intervals:[{start,end,status:'up'},{start,end:mid,status:'down'}]}),/Overlapping/));
test('no evidence',()=>assert.equal(report({start,end,intervals:[]}).observedAvailabilityPercent,null));
