# phoenixd

phoenixd is API-only — there is no web UI. You drive it from the **Server API** interface or with the bundled `phoenix-cli`, authenticating with an API password you set from StartOS.

## Documentation

- [Start9 Bitcoin Guides](https://docs.start9.com/bitcoin-guides/) — connecting wallets to a Lightning node on StartOS.
- [phoenixd server docs](https://phoenix.acinq.co/server) ([API source](https://github.com/ACINQ/phoenixd/blob/master/src/commonMain/kotlin/fr/acinq/phoenixd/Api.kt)) — the upstream operator guide and the HTTP API reference: configuration, `phoenix-cli` usage, every endpoint, and how channels and fees work.

## What you get on StartOS

- A **Server API** interface on port 9740 — phoenixd's HTTP API, used for sending and receiving Lightning payments, managing channels with ACINQ's LSP, and registering webhooks.
- Wallet data — seed, channel state, and database — persisted in the `main` volume. Back it up.

## Getting set up

1. Start the service.
2. Run **Set API Password**. StartOS raises this as a task, because it is the only way anyone learns a password for the API — nothing can read one back to you afterwards. Save it to your password manager.
3. The seed phrase is written to `seed.dat` inside the data volume and is **not** shown in the StartOS UI. If you want it on paper, retrieve it through the service's terminal: `cat /phoenix/.phoenix/seed.dat`. Lose this seed and you lose access to any on-chain balance not covered by channel state.

## Actions

### Set API Password

Sets the password that every API call and `phoenix-cli` invocation needs, and shows it once. Run it again at any time to rotate. Anything already using the old password — Alby Hub, your own scripts — has to be given the new one.

### Set Chain Source

Chooses where phoenixd watches the blockchain from. Whoever runs that server sees the on-chain addresses this wallet deposits to and withdraws from, so this is a real privacy choice.

- **ACINQ's public servers** — the default. ACINQ picks one for you.
- **Electrs on this server** / **Fulcrum on this server** — your own indexer. Install and sync it first; phoenixd will then require it to be running.
- **Another Electrum server** — a `host:port` you type in. It has to serve TLS with a certificate this server trusts; phoenixd has no plaintext or self-signed option.

### Set Liquidity Policy

Caps what phoenixd spends buying inbound liquidity from ACINQ.

- **Automatic Liquidity** — how much room phoenixd buys when a payment does not fit your current channel. Turning it off makes phoenixd reject those payments instead.
- **Max Mining Fee** — the most it will spend on mining fees for one on-chain operation.
- **Max Fee Credit** — how much ACINQ may hold on your behalf for payments too small to pay for a channel. That credit is **non-refundable**, and payments are rejected once the ceiling is reached.

Left alone, these are phoenixd's own defaults, which do spend without asking.

## Using phoenixd

### Server API

Copy the **Server API** URL into a non-browser client. The HTTP API and WebSocket use HTTP Basic authentication with **an empty username** and your API password. In these examples, `SERVER_API` is the copied URL (keep its scheme and omit any trailing slash) and `API_PASSWORD` is your API password. To fetch node info:

```sh
curl --user ":$API_PASSWORD" "$SERVER_API/getinfo"
```

To create an invoice, send a `POST` with form parameters:

```sh
curl --user ":$API_PASSWORD" -d amountSat=1000 -d description=test "$SERVER_API/createinvoice"
```

To be told about payments as they arrive, connect to the `/websocket` endpoint, or add a `webhookUrl` parameter to `/createinvoice` and phoenixd will `POST` to that address when the invoice is paid.

### phoenix-cli

The image ships with `phoenix-cli`, which speaks to the same HTTP API. Open the service's terminal from the **Dashboard** and run, for example:

```
phoenix-cli getinfo
phoenix-cli createinvoice --amountSat=1000 --description="test"
```

Each command below calls the API endpoint of the same name unless the table gives another, and the endpoint takes the same parameters without the dashes. Amounts are in satoshis, and fee rates in satoshis per virtual byte.

| To do this | Command | Parameters |
| --- | --- | --- |
| See the node, its channels and block height | `getinfo` | |
| See your balance and fee credit | `getbalance` | |
| Request a payment | `createinvoice` | Exactly one of `--description` or `--descriptionHash`; optional `--amountSat`, `--expirySeconds`, `--externalId`, `--webhookUrl` |
| Get a reusable Lightning offer | `getoffer` | |
| Get a Lightning address (needs an open channel) | `getlnaddress` | |
| Pay an invoice | `payinvoice` | `--invoice`; takes an explicit amount if the invoice has none |
| Pay an offer | `payoffer` | `--offer`; takes an explicit amount if the offer has none; optional `--message` |
| Pay a Lightning address | `paylnaddress` | `--address` and an explicit amount; optional `--message` |
| List received payments | `listincomingpayments` (`/payments/incoming`) | optional `--from`, `--to`, `--limit`, `--offset`, `--externalId`; `--all=true` adds unpaid invoices |
| List sent payments | `listoutgoingpayments` (`/payments/outgoing`) | optional `--from`, `--to`, `--limit`, `--offset`; `--all=true` adds failed payments |
| Estimate the cost of inbound liquidity | `estimateliquidityfees` | `--amountSat` |
| Withdraw to a Bitcoin address | `sendtoaddress` | `--address`, `--amountSat`, `--feerateSatByte` |
| Raise the fee of an unconfirmed channel transaction | `bumpfee` | `--feerateSatByte` |
| Close a channel to a Bitcoin address | `closechannel` | `--channelId`, `--address`, `--feerateSatByte` |

For `payinvoice`, `payoffer`, and `paylnaddress`, use `--amountSat` to set the amount or `--sendAll` to spend the available Lightning balance. Do not pass both. For the payment lists, `--from` and `--to` are Unix timestamps in milliseconds.

Run `phoenix-cli --help` for every command, or `phoenix-cli <command> --help` for one command's parameters.

Inside the container `phoenix-cli` reads the password from the configuration itself, so you do not need to pass it.

## Health checks

- **primary daemon** — the API is listening.
- **Node** — phoenixd has reached its Electrum server, with the current block height and how many channels are open. A brand-new wallet has none until a Lightning payment arrives and ACINQ opens one.
