# HRP Sentinel commercial readiness — development preview
Maintainer: HRPTechAdvisor / Sean J. Smith. Foundation: Uptime Kuma, copyright Louis Lam, MIT. Preserve LICENSE and applicable third-party notices in every distribution. The MIT license permits commercial use, sale, and modification; there is no minimum change percentage. Do not claim exclusive ownership of upstream code, or use upstream trademarks as your own.
 
## Added
Branded dashboard header, manifest, icon and independent local SLA report tool with explicit coverage, incident counting, bounds, JSON import/export and five tests. Run node --test test/hrp-sentinel-sla.test.mjs. No paid hosting or billing was configured. Existing compose.yaml uses the upstream image, not this fork; do not advertise that image as a custom build.
 
## Release gates (not passed)
- Current upstream base is a 3.0 beta. Establish a supported stable baseline before offering a production service.
- Verify full dependency license inventory, bundled fonts/images, attribution and trademark clearance for the product name. Produce notices and SBOM at a pinned release.
- Build and exercise the actual monitoring service, test login and access control, notifications, TLS, backups and restore. Audit vulnerabilities and patch.
- Start with one dedicated instance per customer. No shared multi-tenant service until isolation is independently validated. Restrict network egress and monitor targets; avoid exposing internal/private endpoints without explicit authorization.
- Local reporting accepts explicit JSON observations only, not live monitor history; validate data provenance and retention before making any contractual SLA claims.
- Set up customer terms, privacy and support policy, billing and refund processes before charging. No production readiness or guaranteed profitability claimed.

## Release evidence automation
The five local SLA tests passed in GitHub Actions run 46082348934. CodeQL run 46082348998 succeeded; this is not proof that the service is secure. The new release candidate workflow checks the branded frontend build, generates a lockfile dependency inventory and hashes, and records the npm audit result. The security audit is evidence, not an automatic pass. No installer, public server or paid release is produced. Eleven lockfile entries lack license metadata at the current baseline; others require actual license/notice review. A complete asset and dependency audit remains mandatory.
