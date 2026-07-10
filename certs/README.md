# Corporate TLS-inspection CA certificates

Drop a corporate **root CA certificate** here if your network runs a
TLS-inspection proxy (Zscaler, Netskope, Palo Alto, an internal MITM appliance,
etc.). Behind such a proxy, `npm install` fails with
`SELF_SIGNED_CERT_IN_CHAIN` / `UNABLE_TO_GET_ISSUER_CERT_LOCALLY` because the
proxy re-signs TLS traffic with a private root CA that Node doesn't trust.

## How to use it

1. Export your corporate root CA as a PEM file and copy it into this directory.
   The filename is yours to choose — name it after your vendor, e.g.
   `zscaler-root.crt`, `netskope.crt`, `acme-corp-ca.crt`. Use a `.crt`/`.pem`
   extension and PEM (`-----BEGIN CERTIFICATE-----`) encoding.

2. Point the build at it by filename (not path):

   ```bash
   # Native build
   ./rebuild.sh --ca-cert zscaler-root.crt

   # Docker build + run
   CORP_CA_CERT=zscaler-root.crt docker compose up --build
   ```

That's it — the build trusts your CA for the duration of the `npm install`, and
nothing else changes.

## Notes

- A root CA certificate is a **public** certificate, not a secret, so it is safe
  to commit. It is still org-specific, so `certs/*.crt` and `certs/*.pem` are
  gitignored by default — drop `-f` / adjust `.gitignore` if you want to vendor
  it for your team.
- This trusts the CA **only** for TLS verification. It does not configure proxy
  routing — if your proxy also requires `HTTPS_PROXY`/`HTTP_PROXY`, set those in
  your shell (native build) or pass them as build args (Docker) as usual.
