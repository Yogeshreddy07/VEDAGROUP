# Privacy notice implementation review

Updated 30 December 2026.

The privacy route now contains a visitor-facing notice rather than the previous local-test placeholder. The cookie notice has been aligned with the application. This is an implementation-based policy update, not confirmation of the business's legal compliance.

## Verified in source

- Required form fields: name, email, phone, message and privacy acknowledgement. Organisation, market and service are optional.
- Local mode validates and discards enquiry details. Production does not permit local mode.
- Email mode sends enquiry details through Resend to configured business recipients; a separate acknowledgement may be sent to the enquirer.
- No application enquiry database or personal enquiry content logging.
- Production rate limiting requires a Redis REST provider; keys contain a SHA-256 network identifier and expire after 600 seconds.
- No optional tracking cookies, analytics scripts, marketing subscriptions or third-party media embeds in the application.

## Business facts still to confirm

The repository does not establish the full legal controller identity, postal address, dedicated privacy email, actual host, mailbox provider, active provider regions, processor retention periods, or applicable international-transfer safeguards. Do not treat the notice as legal sign-off or invent these facts.

The user has been asked for the legal entity details, privacy email and any agreed enquiry retention period. The notice currently uses the existing contact form and retention criteria rather than an invented fixed period. Add the confirmed controller details and a direct privacy contact when supplied. Confirm that this contact remains available if the form service is unavailable.

Before publishing, confirm the actual hosting/email/rate-limit providers and configurations, processor agreements and regions, transfer mechanism where applicable, technical-log retention, and an operational deletion/retention schedule for business mailboxes. Update the notice to match those verified arrangements. The policy text itself does not implement mailbox deletion or transfer safeguards.

## Sources

- [ICO: What privacy information should we provide?](https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/individual-rights/the-right-to-be-informed/what-privacy-information-should-we-provide/)
- [ICO: How to make a data protection complaint to an organisation](https://ico.org.uk/for-the-public/how-to-make-a-data-protection-complaint/)

ICO guidance was checked during this update and flags review following the Data (Use and Access) Act. The notice describes the implemented enquiry flow and distinguishes legitimate-interest processing from the form's privacy acknowledgement.
