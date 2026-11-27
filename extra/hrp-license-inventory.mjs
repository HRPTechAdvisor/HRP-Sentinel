import { readFileSync, mkdirSync, writeFileSync } from "node:fs";
const lock = JSON.parse(readFileSync("package-lock.json", "utf8"));
const packages = Object.entries(lock.packages).filter(([path]) => path).map(([path,p]) => {
    const license = p.license ?? null;
    const simple = typeof license === "string" && /^(MIT|MIT-0|ISC|Apache-2\.0|BSD-2-Clause|BSD-3-Clause|0BSD|CC0-1\.0)$/.test(license);
    return {path, name: p.name ?? path.split("node_modules/").at(-1), version:p.version ?? null, license, devOnly:p.dev === true, review: !simple };
});
const report = { source:"package-lock.json", scope:"Locked packages including dev and optional dependencies", limitation:"Metadata triage only. Inspect actual license texts, copyright notices, assets and deployment dependencies before release. Review does not imply prohibited commercial use.", total:packages.length, missing:packages.filter(p=>!p.license).length, needsReview:packages.filter(p=>p.review).length, packages };
mkdirSync("hrp-release-evidence",{recursive:true});
writeFileSync("hrp-release-evidence/license-inventory.json",JSON.stringify(report,null,2)+"\n");
console.log(JSON.stringify({total:report.total,missing:report.missing,needsReview:report.needsReview}));
