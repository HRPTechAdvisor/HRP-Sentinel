// Original HRP Sentinel reporting module. Explicitly observed intervals only.
function parseTimestamp(value) {
  if (typeof value !== 'string') return NaN;
  const m = /^(\d{4})-(\d{2})-(\d{2})T([01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d{1,3})?(?:Z|[+-](?:[01]\d|2[0-3]):[0-5]\d)$/.exec(value);
  if (!m) return NaN;
  const date = new Date(`${m[1]}-${m[2]}-${m[3]}T00:00:00Z`);
  if (!Number.isFinite(date.getTime()) || date.toISOString().slice(0,10) !== value.slice(0,10)) return NaN;
  return Date.parse(value);
}
export function report({start,end,intervals,target=99.9}) {
  const from=parseTimestamp(start), to=parseTimestamp(end);
  if (!Number.isFinite(from)||!Number.isFinite(to)||to<=from||!Number.isFinite(target)||target<0||target>100||!Array.isArray(intervals)) throw Error('Invalid reporting window, target or intervals');
  const rows=intervals.map(x=>({a:parseTimestamp(x.start),b:parseTimestamp(x.end),status:x.status}));
  if(rows.some(x=>!Number.isFinite(x.a)||!Number.isFinite(x.b)||x.b<=x.a||!['up','down','unknown'].includes(x.status)))throw Error('Invalid interval');
  const sorted=rows.map(x=>({...x,a:Math.max(x.a,from),b:Math.min(x.b,to)})).filter(x=>x.b>x.a).sort((a,b)=>a.a-b.a);
  let up=0,down=0,cursor=from,incidents=0,last='unknown';
  for(const x of sorted){if(x.a<cursor)throw Error('Overlapping observation intervals');if(x.a>cursor)last='unknown';const d=x.b-x.a;if(x.status==='up')up+=d;if(x.status==='down'){down+=d;if(last!=='down')incidents++;}cursor=x.b;last=x.status;}
  const total=to-from, observed=up+down, unknown=total-observed;
  const availability=observed?100*up/observed:null;
  const lower=100*up/total, upper=100*(up+unknown)/total;
  return {start,end,target,upMs:up,downMs:down,unknownMs:unknown,coveragePercent:100*observed/total,observedAvailabilityPercent:availability,availabilityLowerBound:lower,availabilityUpperBound:upper,observedIncidentCount:incidents,slaStatus:lower>=target?'met':upper<target?'missed':'indeterminate'};
}
