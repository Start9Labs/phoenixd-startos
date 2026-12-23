# AGENTS.md

This is a StartOS service-package repository — it builds a `.s9pk` for StartOS.

Develop it inside a StartOS packaging workspace created by `start-cli s9pk init-workspace`,
which provides the packaging guide and agent context one level up. If you're reading this in a
bare clone with no workspace, the full guide is at <https://docs.start9.com/packaging>.

## This repo

- **`albyhub-startos` and `lnbits-startos` import `manifest` from `startos/manifest`, `apiHostId` from `startos/interfaces.ts` and `port` from `startos/utils.ts`, and read `http-password` out of `phoenix.conf` on the mounted volume.** Renaming any of them, or moving that key, is a cross-repo change.
- **Keep `phoenix.conf`'s shape as `z.object({...}).catchall(z.string())`.** phoenixd appends `http-password-limited-access` and `webhook-secret` to the same file; a shape that dropped unknown keys deletes them on the next write, and `z.looseObject` does not type-check as an env model.
- **Resolve an indexer's TLS bridge address (`ssl: true`), and keep the `trust-startos-ca` oneshot.** phoenixd cannot speak to the plaintext bridge port, and without this server's root CA in its trust store every on-server chain source fails its TLS handshake.
