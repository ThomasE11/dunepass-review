# DunePass — technical review

DunePass is an early-stage VPN client for iPhone and Mac; an Android prototype is under development. The goal is a straightforward, privacy-conscious experience: choose an available country, connect using WireGuard, and manage access without requiring the user to import a configuration or hold a hosting account.

**Live demonstration:** [DunePass route checker](https://dunepass.vercel.app/) (the source for this public diagnostic is in `Web/`). It checks the public IP and reported country of the current web request, and supports a before/after comparison. It is not a VPN gateway and does not provide connectivity.

## Current status (28 December 2026)

- A personal iPhone beta is distributed internally through TestFlight, and a native macOS build has been developed.
- Public-access enrollment, distinct device keys, short leases, capacity handling and per-device revocation have been tested locally with isolated fixtures.
- The public gateway directory is not yet operational. No public VPN hosting or public bandwidth has been secured. The Android release is not published.
- The public pilot is separate from the personal beta. It will need production device authentication, physical-device connectivity and privacy tests, and the provider's written authorization before public launch.

This repository is a public technical-review snapshot, with the route-checker implementation and proposed operating model. It is not the complete private mobile application source or a ready-to-deploy exit node. No private configuration, signing material, credentials, user information or local infrastructure records are included. Further redacted technical material can be made available for an infrastructure review on request.

## Proposed managed pilot

- One isolated donated gateway, ideally in a US location, with a public IP, WireGuard UDP, HTTPS enrollment and DNS; explicit permission for third-party VPN traffic is required.
- Initial ceiling of ten concurrent devices and 100 GB per month, or a smaller provider-approved allowance. Access will be capped and stopped at the included allowance; a provider-enforced hard cutoff is a launch prerequisite, not yet implemented on public infrastructure.
- The DunePass operator is responsible for maintaining the gateway, secure device enrollment, lease renewal, individual revocation, monitoring aggregate capacity and investigating abuse reports. Access can be suspended and the pilot shut down if necessary.
- The intended privacy model avoids collecting browsing histories or traffic contents. The route checker necessarily processes the IP of each request but does not retain comparisons server-side; comparisons are kept in the browser tab. Actual infrastructure logging, retention, privacy disclosures and acceptable-use requirements must be agreed with the provider before launch.
- The pilot is intended to be free and non-commercial, with no payment method, paid overage, setup fee, deposit or automatic conversion to a paid plan. Future commercial use, if any, requires separate agreement.

See [prototype verification and launch gates](PILOT.md) for the distinction between tested and proposed capabilities.
