# Prototype evidence and launch gates

## Local verification completed

1. Two fresh Apple client processes created distinct credentials and validated replies from a local HTTPS enrollment harness. Tests rejected wrong region/server/device, expired replies and invalid address substitutions.
2. Two WireGuard clients reached an isolated test service concurrently. Removing one peer did not disconnect the other; expired leases were removed and revoked keys remained absent.
3. A three-slot pool under 32 concurrent test requests allocated only three distinct addresses. Replayed and malformed enrollment requests were rejected.

The test infrastructure used temporary credentials, loopback services and documentation addresses. These are local proof-of-concept checks, not a claim of country availability, public Internet exit performance or production readiness.

## Proposed production data flow

- Each eligible installation generates and keeps its own device key locally. Only enrollment information and its public key are sent to an authorized enrollment service.
- The service verifies the request, applies capacity and abuse controls, and issues short, revocable connection settings for a dedicated approved gateway.
- The WireGuard gateway forwards permitted traffic according to the provider's acceptable-use terms. Aggregate counters support capacity and throughput limits; private browsing histories are not intended to be logged.
- Unsupported, full, expired or unavailable locations fail closed rather than silently switching regions.

## Before going live

- Obtain written permission for a donated public exit and a hard zero-charge cutoff; agree on abuse escalation, service termination, privacy and permitted use.
- Integrate production installation authentication, durable revocation, replay protection and documented retention; validate the actual gateway's forwarding, DNS, isolation, IPv4/IPv6 and throughput.
- Test on unrelated physical devices, including Wi-Fi/cellular transitions, loss and recovery, DNS leak prevention, and revocation. An authenticated handshake alone does not prove internet connectivity or leak protection.
- Finalize operator contact/abuse processes, privacy notices and store review requirements. Do not make the service public until all gates are satisfied.
