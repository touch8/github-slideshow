# Slideshow maintenance

## Reporting

Report suspected exposure privately to the repository owner through an established private channel. If GitHub offers private reporting, use the Security tab. Include the affected revision, time, impact and redacted evidence. Keep credentials, personal data and private logs out of public issues.

The maintainer records an incident owner and timeline, limits affected access, preserves restricted evidence and revokes exposed credentials. Confirm recovery and document follow-up actions before closing the incident.

## Build and publication

Require the existing review on master. Use Node 24, Ruby 3.3 and the lockfiles. Run `bash script/setup` then `bash script/cibuild`. Confirm the generated slides, keyboard navigation, notes and printing before publishing. CI builds locally and checks internal links. It has no publication step.

Review weekly update requests and regenerate the presentation assets from the locked release. Keep dependency directories out of Git. Never put confidential material in slides. Keep Pages disabled until publication is authorized. If the course is retired, confirm that no active work depends on the repository before archiving.
