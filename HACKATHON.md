# Stellar Hacks: Full Orbit

> **Source:** The official DoraHacks page, read in the browser on 2026-12-22. It has four
> tabs: [Details](https://dorahacks.io/hackathon/stellar-hacks-full-orbit/detail),
> [Resources](https://dorahacks.io/hackathon/stellar-hacks-full-orbit/resources),
> [Ideas](https://dorahacks.io/hackathon/stellar-hacks-full-orbit/ideas) and
> [Rules](https://dorahacks.io/hackathon/stellar-hacks-full-orbit/rules) (last updated
> Dec 9, 2026). The Builds and Hackers tabs were checked too (sections 13–15).
> This file summarizes the official pages, which take precedence over it.

---

## 1. At a glance

| Field | Value |
|---|---|
| Name | Stellar Hacks: Full Orbit, "The 2026 Year in Review Hackathon" |
| Sponsor | Stellar Development Foundation (SDF), which funds the prizes |
| Organizer | The Stellar Hacks team, running the event for SDF (judging, verification, payouts) |
| Platform | DoraHacks (hosts the event only; not a sponsor) |
| Format | Virtual |
| Theme | **Open.** No required theme or tech. The last Stellar Hacks of 2026 |
| Network | Stellar **testnet or mainnet** |
| Prize pool | **$10,000 (USD value), paid in XLM**, to the top 10 projects |
| Tags | Blockchain, Soroban, Rust, DeFi, Payments, Stablecoins, AI Agents, ZK |
| Platform technology | Stellar, Soroban |
| Repo required | GitHub, GitLab or Bitbucket link |
| Registered so far (Dec 22) | 1,640 hackers, 728 builds |
| Cost | Free. No purchase necessary |

---

## 2. Timeline

DoraHacks shows times in UTC+8. UTC equivalents:

| Milestone | UTC | UTC+8 (as shown on DoraHacks) |
|---|---|---|
| Pre-registration | Dec 10, 2026, 16:00 | 2026/12/11 00:00 |
| Submissions open | Dec 14, 2026, 16:00 | 2026/12/15 00:00 |
| **Deadline** | **Dec 29, 2026, 20:00** | 2026/12/30 04:00 |
| Winners announced | Not stated | — |
| Prize payout | Usually within a few days of verification, normally within 30 days | — |

- **The DoraHacks countdown is the official clock.** Late submissions are not accepted.
- **Only work done during the submission period is scored.** Judges assess the repo as it
  stood at the deadline.

---

## 3. The "'26 Mixtape": what shipped on Stellar in 2026

The organizers frame the event around a year of upgrades and invite builders to use them.
Headline numbers: RWA on Stellar grew from about $785M to more than $5B, and monthly payment
volume went from $1.8B (January) to $18.5B (October).

- **Six protocol upgrades:** X-Ray (P25), Yardstick (P26), Zipper (P27), Adapter (P28), P29 and
  Bell (P30). They brought ZK-friendly crypto, delegated auth for smart accounts, faster
  ledgers and post-quantum signature verification.
- **RWA at scale:** tokenized funds and treasuries passed $5B. New launches include SAFO,
  SWEEP and JQQQ.
- **New stablecoins:** USDT0, USDe, MGUSD and YLDS joined USDC, EURC and PYUSD.
- **Cross-chain:** Axelar, Circle CCTP and LayerZero went live.
- **Agent payments:** x402 and MPP are live on mainnet, and the Stellar CLI gained agent commands.
- **Privacy:** an audited Confidential Tokens library, the Stellar Private Payments preview, and
  Noir and RISC Zero proof verifiers.
- **Oracles:** RedStone, Pyth and Chainlink joined Reflector.
- **DeFi:** Curve, Sushi, AXIS, Zenex and Templar launched, and Blend shipped v2.1.
- **Tooling:** Smart Account Kit, OpenZeppelin Contracts v0.8, Stellar Registry, Scaffold
  Stellar, and AI tools (Stellar Skills, the Raven MCP server).
- **Wallets:** Freighter became **Varial**, and MetaMask made Stellar a default network.

**What to build:** anything on Stellar, such as a payments app, DeFi tool, agent, game or dev
tooling, or something that combines two items from the list above.

---

## 4. Submission requirements

To be eligible, a BUIDL submitted on DoraHacks before the deadline needs:

1. **An open-source repo.** A public GitHub, GitLab or Bitbucket repo with the full source and a
   clear README covering *what it does, who it is for, and how to run it*. **Say plainly what is
   unfinished or mocked.** The organizers prefer an honest work-in-progress to a polished
   mystery.
2. **Something that runs on Stellar.** Testnet or mainnet. Include **contract IDs or a few
   transaction hashes** so judges can verify it.
3. **Clear run instructions.** Judges will **clone and run** the project. Put the setup steps,
   environment variables (no secrets) and **the one command that starts the demo** in a
   "How to run" section of the README **or in an `AGENTS.md` file**. A live link also works.

- **A demo video is optional.**
- The work must be original, or use third-party code and assets you are licensed to use.
  It must not contain malware, expose secrets or private keys, or be built to break the law
  or harm users.
- **Each project can win only one prize.**
- Submitting means you accept the Official Rules. On a team, every member accepts them.

### Checklist
- [ ] Registered on DoraHacks
- [ ] Public repo with full source code
- [ ] README: what it does, who it is for, how to run it, and what is unfinished or mocked
- [ ] "How to run" section (or AGENTS.md): setup, env vars (no secrets), one command to start the demo
- [ ] Contract IDs and/or tx hashes on testnet or mainnet
- [ ] Live link (optional) and demo video (optional)
- [ ] All scored work done between Dec 14 and Dec 29
- [ ] BUIDL submitted before **Dec 29, 20:00 UTC**

---

## 5. Judging (out of 100)

| Criterion | Points | Question judges ask |
|---|---|---|
| **Working product** | **30** | Does it build, run and do what the README says? |
| **Innovation** | **25** | Is this new for Stellar, or a real twist on a known idea? |
| **Market fit** | **25** | Who is it for, and would they actually use it? |
| **Code quality** | **20** | Would another developer trust it and build on it? |

- Judges chosen by the Organizer **clone, build and run** each submission and **check the
  on-chain references**.
- What actually runs counts for more than what is claimed. **Anything judges can't confirm
  counts as not done.**
- **Ties go to the higher Working product score.**
- **Gaming the judging disqualifies the project.** Examples: hidden or misleading content meant
  to sway evaluation, fake or borrowed on-chain
  evidence, or multiple accounts.
- Judges' decisions are final. Judge names are not published.
- Originality is judged against what already exists (see the "already built" list in section 7).

---

## 6. Prizes ($10,000 USD value, paid in XLM)

| Place | Prize |
|---|---|
| 🥇 1st | $3,000 |
| 🥈 2nd | $2,000 |
| 🥉 3rd | $1,250 |
| 4th | $1,000 |
| 5th | $750 |
| 6th–10th | $400 each |

**Payout terms (Rules §6):**
- The USD value is converted to XLM at a public market rate (such as CoinGecko's) **on the day
  the prize is sent**.
- Prizes are **per project, not per person.** The whole prize goes to one payee, and the team
  splits it among themselves. SDF and the Organizer don't settle team disputes.
- Prizes are paid **only to a Stellar account the verified payee controls.** For an exchange
  deposit address, include the **correct memo**. There may be a small test payment first.
  A prize lost because of a wrong address or memo is not re-sent.
- Prizes can't be transferred. SDF may substitute one of equal or greater value.
- If fewer than 10 eligible submissions meet the requirements, the remaining prizes are not awarded.
- XLM is volatile, and its value isn't guaranteed.

---

## 7. Ideas tab (prompts, not requirements)

### 🟢 Mild (focused, very buildable)
- **Price guard:** a contract that reads 2–3 oracles (Reflector, RedStone, Chainlink), takes
  the median, and rejects stale or divergent prices.
- **Deposit from any chain:** a Circle CCTP flow so users arrive with USDC from another chain
  in one step.
- **No seed phrase, no fees:** passkey sign-up with a smart account and sponsored transactions,
  added to an app people already use.
- **Paid API in your choice of dollar:** an x402 endpoint that settles in EURC or USDT0 instead of USDC.
- **Name it and prove it:** publish a contract to Stellar Registry with a reproducible build
  and a "verified source" badge.

### 🟡 Medium
- **Agent wallet with real limits:** a smart account that lets an agent pay over x402 or MPP,
  within a daily budget and only to approved merchants.
- **Checkout for the CLI:** a Stellar CLI plugin that pays x402 and MPP endpoints.
- **Put tokenized assets to work:** borrow against RWAs or exit them cleanly using Blend,
  Templar, Curve or AXIS.
- **Agent payments dashboard:** index x402 and MPP payments on Stellar, which public trackers
  don't cover yet.
- **Yield router:** move balances between vaults and pools (DeFindex, Blend, Spectra) on live
  rates, with risk labels.

### 🟠 Spicy
- **Quantum-safe account:** a smart account that verifies ML-DSA signatures (P30).
- **Confidential token wallet:** browser-side proofs, balance tracking, and an auditor view key.
- **One update, whole fleet:** a contract factory that upgrades every instance at once with
  P28's shared executables.
- **A million deposit addresses on one contract:** muxed contract addresses (P30).

### 🔴 Wild
- **A market Stellar doesn't have yet:** a prediction market, options venue or
  collateral-backed stablecoin, with oracle guards.
- **Pay per token:** streaming micropayments for AI inference over MPP payment channels.
- **Cross-chain treasury agent:** moves funds over CCTP, LayerZero and Axelar under a spending
  policy set by a human.

### ⚠️ Already built (a lot)
These appeared many times in 2026 hackathons. They can still win, but they are compared against
existing work: **shielded pools and mixers, x402 paywalls, agent registries and marketplaces,
ZK KYC gates, proof-of-reserves demos, Battleship and poker clones.**

> The organizers stress that a sharp, working "mild" project beats an unfinished moonshot.

---

## 8. Eligibility (Rules §3)

You can enter solo or in a team (no team size limit is stated) if, **both when you enter and
when the prize is paid**:
- You are **18 or older** and of legal age where you live.
- You are not a citizen or resident of, or located in, **Cuba, Iran, North Korea, Syria, any
  Russian-controlled region of Ukraine** (including Crimea, the "DPR" and the "LPR"), or any
  other place under comprehensive US sanctions.
- You are not on (or owned or controlled by someone on) the US SDN list or any US, UN, EU or UK
  sanctions or restricted-party list.
- Receiving or holding crypto is legal where you live, without a license you lack.
- You are **not** an SDF employee, a member of the Stellar Hacks team, a judge, or an immediate
  family or household member of one.
- Taking part doesn't break an agreement with your employer or anyone else.

The Organizer may ask for proof of eligibility at any time.

---

## 9. Winner verification (Rules §7)

1. **Notice** comes through DoraHacks or your registration contact details. Being contacted
   doesn't guarantee a prize.
2. **Payee:** each winning project names one member. Solo entrants are their own payee.
3. **Identity check via Didit:** government photo ID, a live selfie match, and screening against
   sanctions, PEP and watchlists. It may include device and location checks.
4. **Team eligibility:** the payee confirms every member meets §3. Any member may be asked to verify.
5. **Payment and tax:** a Stellar address the payee controls, plus **W-9 (US) or W-8BEN (non-US)**
   and any confirmations requested.
6. **Deadline: steps 3–5 within 14 days of notice**, or the prize is forfeited. It may then go
   to the next-highest eligible project.

No prize is paid if payment would break sanctions or other law. The Organizer may not be able
to explain why a check failed.

---

## 10. Other rules (summary)

- **Taxes (§8):** winners pay their own taxes. Prizes may be reported or withheld where the law
  requires, at their USD value on the day sent.
- **IP and publicity (§9):** you keep ownership and choose your own licence. SDF and the
  Organizer get a non-exclusive, worldwide, royalty-free license to show, describe and link to
  your submission (name, description, screenshots, video, code excerpts) for promotion.
  Submissions are public and not confidential. Winners' names, handles and projects may be announced.
- **Conduct (§10):** the DoraHacks Code of Conduct applies. Projects can be disqualified for
  harassment, plagiarism, misrepresentation, fraud or harmful conduct.
- **Privacy (§11):** DoraHacks handles registration data. SDF and the Organizer use your info to
  run, judge and pay out the event. Didit processes identity data, which may be shared with SDF
  for compliance.
- **Changes (§12):** SDF and the Organizer may change, suspend, extend or cancel the event.
  Changes apply once posted.
- **Liability (§13):** a broad release of SDF, the Organizer, DoraHacks and the judges. You
  build and deploy at your own risk, **including anything you put on mainnet**. Provided "as is".
- **Governing terms (§14):** these Rules plus the SDF Terms of Service. The Rules win if they conflict.
- **Questions (§15):** the Stellar Hacks Telegram group, or a message to the team via DoraHacks.

---

## 11. Resources tab

### Versions to build against
**Mainnet and testnet run Protocol 30 "Bell".** Use:
- **Stellar CLI 30.0.1**
- **Soroban Rust SDK 30.0.0**
- **JavaScript SDK 17.4.0** (Node **22.12+**)
- Current versions: https://developers.stellar.org/docs/networks/software-versions

### Protocol upgrades (2026)
- P25 "X-Ray" (Jan): BN254 and Poseidon host functions for on-chain ZK verification. https://stellar.org/blog/developers/stellar-x-ray-protocol-25-upgrade-guide
- P26 "Yardstick" (May): contracts can create trustlines and accounts, precise TTL control, more BN254 math. https://stellar.org/blog/foundation-news/stellar-yardstick-protocol-26-upgrade-guide
- P27 "Zipper" (Jul): delegated auth for smart accounts. https://stellar.org/blog/foundation-news/stellar-zipper-protocol-27-upgrade-guide · example: https://developers.stellar.org/docs/build/smart-contracts/example-contracts/delegate-auth
- P28 "Adapter" (Sep): faster ledgers, one-update fleet upgrades, sparse maps. https://stellar.org/blog/developers/adapter-protocol-28-upgrade-guide
- P30 "Bell" (Nov): muxed contract addresses, ML-DSA post-quantum signature verification, millisecond timestamps. https://stellar.org/blog/developers/bell-protocol-30-upgrade-guide
- All upgrades: https://stellar.org/protocol-upgrades · Network limits: https://lab.stellar.org/network-limits

### Smart accounts and passkeys
- Smart wallets guide: https://developers.stellar.org/docs/build/guides/contract-accounts/smart-wallets
- Smart Account Kit (a TypeScript client for OZ smart accounts, with passkeys, multisig and spending limits): https://github.com/stellar/smart-account-kit
- OpenZeppelin Relayer (sponsored fees via Channels): https://developers.stellar.org/docs/tools/openzeppelin-relayer
- Passkey Guestbook tutorial (the fastest seedless demo): https://developers.stellar.org/docs/build/apps/guestbook
- ⚠️ The smart-account kits have not had a public audit. Stay on testnet or use small amounts.

### Agent payments
- x402: https://developers.stellar.org/docs/build/agentic-payments/x402 · Facilitator: https://developers.stellar.org/docs/build/agentic-payments/x402/built-on-stellar
- MPP, Machine Payments Protocol (one-off charges and streaming via payment channels): https://developers.stellar.org/docs/build/agentic-payments/mpp
- Stellar CLI for Agents: https://developers.stellar.org/docs/tools/cli/agent-cli
- Pay for APIs with x402 from the CLI: https://developers.stellar.org/docs/tools/cli/agent-cli/guides/pay-for-apis-x402
- CLI plugins list: https://developers.stellar.org/docs/tools/cli/plugins-list

### Stablecoins and cross-chain
- USDT0: https://developers.stellar.org/launch/usdt0 · via LayerZero (**mainnet only**): https://developers.stellar.org/docs/tokens/usdt0-layerzero
- Circle CCTP (**works on testnet**): https://developers.stellar.org/docs/tokens/cross-chain-transfers · addresses: https://developers.circle.com/cctp/references/stellar-contracts
- LayerZero (testnet endpoint available): https://docs.layerzero.network/v2/developers/stellar/overview
- Axelar: https://docs.axelar.dev/dev/send-tokens/stellar/intro/
- Asset issuance stack (regulated tokens, vaults, compliance): https://developers.stellar.org/docs/tokens/asset-issuance-stack
- ⚠️ Some assets are allowlisted or have clawback enabled. Check the flags, and verify the issuer as well as the code.

### Oracles
- Providers (Reflector, RedStone, Chainlink, Pyth), with mainnet and testnet addresses: https://developers.stellar.org/docs/data/oracles/oracle-providers
- ⚠️ Never trust a single feed for anything that moves money. Check freshness and liquidity.

### Privacy and ZK
- ZK: https://developers.stellar.org/docs/build/apps/zk · Privacy: https://developers.stellar.org/docs/build/apps/privacy
- Confidential Tokens (OZ): https://docs.openzeppelin.com/stellar-contracts/tokens/confidential/confidential
- Stellar Private Payments (preview): https://stellar.org/blog/developers/developer-preview-stellar-private-payments
- RISC Zero verifier: https://stellar.org/blog/developers/risc-zero-verifier
- Noir / UltraHonk verifier: https://github.com/NethermindEth/rs-soroban-ultrahonk
- Groth16 verifier example: https://github.com/stellar/soroban-examples/tree/main/groth16_verifier
- ⚠️ Most privacy apps are testnet previews. The Noir verifier doesn't hide inputs yet, so use
  Groth16 for hidden inputs. Rebuild any ZK contract made with SDK 25.0.0–25.2.x on a current SDK.

### DeFi to plug into
- Blend (lending): https://docs.blend.capital/mainnet-deployments
- Soroswap: https://soroswap.finance · DeFindex: https://defindex.io · Aquarius: https://aqua.network
- Curve: https://news.curve.finance/curve-is-live-on-stellar
- AXIS (order book): https://axis.markets/docs/developers/overview/
- Zenex (perps): https://zenex-docs.pages.dev/deployments/contract-addresses
- Templar Precept (institutional lending): https://www.templarfi.org/blog/precept
- XOXNO (lending and swap aggregator): https://xoxno.com/docs/stellar-lending/overview
- DeFi security best practices: https://stellar.org/blog/ecosystem/stellar-defi-security-standards-and-best-practices

### Developer tooling
- Stellar CLI: https://developers.stellar.org/docs/tools/cli
- Scaffold Stellar (contracts, frontend and typed clients): https://developers.stellar.org/docs/tools/scaffold-stellar
- OpenZeppelin Contracts for Stellar: https://developers.stellar.org/docs/tools/openzeppelin-contracts
- Stellar Registry (on-chain contract names and versions): https://developers.stellar.org/meetings/2026/11/12
- RPC queryEvents (beta): https://developers.stellar.org/docs/data/apis/rpc/api-reference/methods/queryEvents · Providers: https://developers.stellar.org/docs/data/apis/rpc/providers
- Fuzzing and property testing: https://developers.stellar.org/docs/build/guides/testing/fuzzing

### AI development assistance
- Stellar Raven MCP (docs plus live ecosystem data): https://raven.stellar.org · MCP endpoint: https://raven.stellar.org/mcp · Playground: https://raven.stellar.org/playground · Source: https://github.com/stellar-experimental/stellar-raven
- Building with AI: https://developers.stellar.org/docs/build/building-with-ai
- Stellar Skills: https://skills.stellar.org/ · Repo: https://github.com/stellar/stellar-dev-skill
- llms.txt: https://developers.stellar.org/llms.txt

### Wallets
- Stellar Wallets Kit (React, Vue, Angular, vanilla JS): https://stellarwalletskit.dev · https://github.com/Creit-Tech/Stellar-Wallets-Kit
- Varial (formerly Freighter): https://stellar.org/blog/foundation-news/freighter-is-now-varial
- Six ways to connect a wallet: https://developers.stellar.org/meetings/2026/08/20

### 2026 in numbers
- Q1: https://stellar.org/blog/foundation-news/q1-2026-execution-at-network-scale
- Q2: https://stellar.org/blog/foundation-news/q2-2026-what-stellar-was-built-for-has-arrived
- Q3: https://stellar.org/blog/foundation-news/q3-2026-the-rail-put-to-work

### Core tools
- Docs: https://developers.stellar.org/
- Stellar Lab (inspect transactions, fund testnet accounts, explore contracts): https://lab.stellar.org
- SDKs: https://developers.stellar.org/docs/tools/sdks

### Community and support
- **Stellar Hacks Telegram:** https://t.me/+xbR70co9lYU1YmQx (team and past participants)
- **Stellar Dev Discord:** https://discord.gg/stellardev
- Ecosystem resources: https://github.com/stellar/ecosystem-resources/
- Stellar Hackathon FAQ: https://github.com/briwylde08/stellar-hackathon-faq
- Stellar Ecosystem DB (check for existing work first): https://github.com/lumenloop/stellar-ecosystem-db
- ⚠️ Beware of DM scams. The team will never DM you first asking for keys, seed phrases or payment.

---

## 12. Not published on the page
- Judge and mentor names
- Judging period and the date winners are announced
- Team size limits (none stated)
- Workshops or office-hour schedule

---

## 13. Builds tab: existing projects

**The Builds list on DoraHacks is private.** The page shows "Submissions are set private by the
hackathon organizer", so only the count (**728 builds**) is visible. To see what is being built,
I searched GitHub on 2026-12-22 for public repos created since Dec 1, 2026 that mention
"Full Orbit". That turned up **182 public entries**, roughly a quarter of the 728 submissions.
The full list is in Appendix A.

### Saturation by theme (182 public repos)

| Theme | Repos | Share | Crowding |
|---|---|---|---|
| AI-agent spend guards, budgets, policy vaults ("OrbitGuard", "Leash", "SpendGuard"…) | 40 | 22% | 🔴 Extremely crowded |
| Escrow (milestone, freelance, AI-task, bounty, claimable balance) | 30 | 16% | 🔴 Extremely crowded |
| Agent x402 / MPP pay-per-call gateways and metering | 21 | 12% | 🔴 Crowded (on the organizers' "already built" list) |
| Invoices, payment links, QR, checkout, tips | 21 | 12% | 🔴 Crowded |
| Bill splitting / revenue splits ("OrbitSplit" ×6+) | 13+ | 7% | 🔴 Crowded |
| RWA, tokenized assets, DeFi, lending, oracles | 11 | 6% | 🟡 Moderate |
| Savings circles (arisan, ajo, tontine, ROSCA) | 6+ (plus 3 counted as escrow) | 5% | 🟠 Busy |
| Remittance, cross-border, local payments | 4 | 2% | 🟢 Room |
| Payroll / streaming payments | 3 | 2% | 🟢 Room |
| Passkeys, smart accounts, wallets (non-agent) | 3 | 2% | 🟢 Room |
| ZK / privacy / post-quantum | ~5 across categories | 3% | 🟢 Room |
| Other / unique (games, Soroban security scanners, undo-window payments, dev tooling…) | 29 | 16% | — |

**Observations**
- **About half of the public builds are agent payments, escrow or invoices.** Agent wallets with
  spending limits (the "Medium" idea) are by far the most-built idea, and many even share the
  name "OrbitGuard". It will be hard to stand out on innovation there.
- Indonesian and SE-Asian local-finance builds are common: arisan, warung QR, patungan
  bill-splits, Nusantara remittance, UMKM invoices.
- **Soroban security scanners** appear several times (Soroban Shield, Soroban Sentinel, Flint),
  so that niche is getting crowded too.
- Many repos run only on testnet, use Horizon verification and claimable balances, and have
  "Orbit" in the name.

---

## 14. Hackers tab: who is participating

Registrations total **1,640 hackers** (from the DoraHacks hackers list, collected 2026-12-22).
Figures are aggregates only. No individual profiles are recorded here.

- 833 listed skills, 632 wrote interests, and 1,082 linked a GitHub account.

**Top self-reported skills:** Solidity 362 · Rust 294 · TypeScript 244 · Python 221 ·
JavaScript 175 · React 160 · Frontend 115 · Next.js ~127 · Node.js ~109 · AI agents 80 ·
Web3 69 · UI/UX 61 · Smart contracts 59 · Backend 54 · **Soroban 51** · **Stellar 47** ·
Java 41 · Go 38 · PostgreSQL 32 · Solana 31 · Foundry 29 · Cairo 25 · Move 19 · Clarity 12.

> Solidity is the most common skill and only about 6% list Soroban, so **most entrants are
> EVM developers new to Stellar.** Deep Soroban/Rust work and use of the 2026 protocol features
> (P27 delegated auth, P28 shared executables, P30 muxed contract addresses and ML-DSA) are a
> real way to stand out.

**Interest themes (630 non-empty interest statements, keyword match):**

| Theme | Hackers |
|---|---|
| AI / ML / LLM | 241 |
| AI agents / agentic | 169 |
| Developer tooling / infra | 164 |
| DeFi | 118 |
| Payments / remittance | 93 |
| RWA / tokenization | 56 |
| Security / auditing | 54 |
| Oracles / data / analytics | 48 |
| ZK / privacy | 36 |
| Gaming | 35 |
| Stablecoins | 29 |
| Wallets / smart accounts / passkeys | 28 |
| Social impact / financial inclusion | 28 |
| Cross-chain / interop | 16 |
| x402 / MPP | 14 |
| DAO / governance | 9 |
| NFT | 5 |

---

## 15. Ideas tab vs. what's already built (gap analysis)

How each official idea from section 7 compares with the 182 public builds:

| Idea (tier) | Public builds seen | Status |
|---|---|---|
| 🟡 Agent wallet with real limits | ~40 | 🔴 Saturated |
| (already built) x402 paywalls / pay-per-call | ~20 | 🔴 Saturated |
| 🟡 Agent payments dashboard (index x402/MPP) | ~3 (x402 tracker, agents-payment-tracker, one bundled dashboard) | 🟠 Taken, but beatable on data depth |
| 🟢 Price guard (multi-oracle median) | ~3 (orbitguard-x402 3-oracle, Trato FX guard, guard-orbit) | 🟡 Some |
| 🟢 No seed phrase, no fees (passkey + sponsored) | ~5 (jagomoko, passkey-sponsored-pay, Fampay, X tip jar, war-of-captains) | 🟡 Some |
| 🟠 One contract, a million deposit addresses (muxed) | ~4 (orbit-receipts, inlet, laci, doorbell) | 🟡 Some |
| 🟠 Quantum-safe account (ML-DSA) | ~4 (quantum-vault, earn-orbitguard, vericall, doorbell) | 🟡 Some, mostly bolted onto agent guards |
| 🔴 Pay per token (MPP streaming for inference) | ~3 (metertab, leash-orbit-mou, aren) | 🟡 Some |
| 🟡 Put tokenized assets to work (borrow against / exit RWA) | ~2 (navline: Blend vs T-bill shares; spillway: instant exits) | 🟢 Open |
| 🟡 Yield router (DeFindex/Blend/Spectra) | ~2 (laci, tillfront: idle-balance yield) | 🟢 Open, no true router seen |
| 🟢 Deposit from any chain (CCTP) | ~1 (rillo) | 🟢 Open |
| 🟡 Checkout for the CLI (Stellar CLI plugin, x402/MPP) | ~1 (agent spend-guard CLI, not a real plugin) | 🟢 Open |
| 🟠 Confidential token wallet (OZ Confidential Tokens + auditor key) | ~1 (ledgerline payroll) | 🟢 Open |
| 🟠 One update, whole fleet (P28 shared executables) | 1 (fleet) | 🟢 Open |
| 🟢 Paid API settled in EURC / USDT0 | 0 seen | 🟢 Wide open |
| 🟢 Name it and prove it (Stellar Registry + verified source) | 0 seen | 🟢 Wide open |
| 🔴 Prediction market / options venue / collateral stablecoin | ~2 adjacent (HedgeUSD synthetic dollar, PegShield depeg cover); no prediction market or options | 🟢 Mostly open |
| 🔴 Cross-chain treasury agent (CCTP + LayerZero + Axelar) | 0 seen | 🟢 Wide open |

**Takeaways for picking a project**
- **Avoid** agent spend-limit wallets, generic x402 gateways, escrow, bill-split and invoice
  links unless the twist is truly new. Innovation (25 pts) is judged against what already exists.
- **Least contested official ideas:** Stellar Registry verified-source badges, EURC/USDT0 x402
  settlement, a cross-chain deposit (CCTP) or cross-chain treasury agent, a real yield router,
  RWA borrow/exit, a confidential-token wallet, fleet upgrades and a Stellar CLI x402/MPP plugin.
- The organizers say a sharp, working "mild" project beats an unfinished moonshot.
  Working product is worth 30 points and also breaks ties.

---

## 16. Our project: Provenance

Decided Dec 23: **Provenance**, an on-chain multi-verifier registry of SEP-58 reproducible-build
attestations for Soroban contracts, with a CLI, badge and look-up page. Plan:
[PLAN.md](PLAN.md). Repo docs: [README.md](README.md).

---

## Appendix A: public Full Orbit repos found on GitHub (2026-12-22)

These come from a GitHub search (repos created from 2026-12-01 that mention "Full Orbit", with
"Stellar", "Soroban" or "Orbit" in the description). They aren't confirmed as DoraHacks submissions,
since the official Builds list is private. Themes are assigned by keyword, so a few repos
could fit more than one.

#### AI-agent spend guards / budgets / policy vaults (40)

| Repo | Pitch |
|---|---|
| [orbitagent](https://github.com/vibhanshu-s/orbitagent) | AI invoice agent with policy-guarded Stellar payments |
| [orbit-tollbooth](https://github.com/shin9-source/orbit-tollbooth) | Policy-guarded x402 agent payments on Stellar testnet |
| [orbitguard-stellar](https://github.com/cuucuan/orbitguard-stellar) | OrbitGuard - AI-agent payment policy guard for Stellar |
| [stellar-agent-spend-guard](https://github.com/axu8647/stellar-agent-spend-guard) | Policy-checked payment CLI for AI agents on Stellar |
| [stellar-full-orbit](https://github.com/lhgsjm/stellar-full-orbit) | AgentMeter: AI-Agent Quota & Micropayment Vault on Stellar Soroban |
| [orbitpay-agent-treasury](https://github.com/muse-gs32/orbitpay-agent-treasury) | Policy-gated AI agent payments anchored on Stellar testnet |
| [orbitguard-x402](https://github.com/duongynhi000006-tech/orbitguard-x402) | OrbitGuard-x402: Bounded Soroban Agent Wallet & 3-Oracle Guard |
| [capproof](https://github.com/nguyenhuong74/capproof) | CapProof — adversarial spending-limit verification for agent wallets on Stellar testnet |
| [stellar-quantum-vault](https://github.com/brdchy/stellar-quantum-vault) | Quantum-Safe Agent Session Vault (ML-DSA-65 / Soroban v30) |
| [orbitguard-stellar](https://github.com/MBOLANG30/orbitguard-stellar) | Policy-guarded AI agent payments on Stellar: budgets, allowlists, verified receipts |
| [agent-wallet](https://github.com/agusher21/agent-wallet) | AI agent wallet on Stellar testnet with on-chain spending limits |
| [stellar-agent-pay](https://github.com/putriwindiasty22/stellar-agent-pay) | Agent wallet with on-chain spending limits + x402 payments + payments dashboard |
| [orbitguard-stellar](https://github.com/AZERINVEST/orbitguard-stellar) | OrbitGuard — Soroban Delegated Policy Vault for Autonomous AI Agents on Stellar Testnet |
| [orbit-pay](https://github.com/TheHydratedPelicanCoder/orbit-pay) | OrbitPay — Stellar MPP (HTTP 402) AI Agent Micropayments & Soroban Spending-Cap Vault |
| [keygate-for-agents](https://github.com/NexaForgeLabs/keygate-for-agents) | Capability-guarded x402 agent payments on Stellar — owner-granted caps, allowlist, expiry, revocation |
| [stellar-transact-guardrail](https://github.com/IDWR2016/stellar-transact-guardrail) | Autonomous agent that trades its own Stellar treasury under published on-chain guardrails |
| [stellar-task-till](https://github.com/hoasung01/stellar-task-till) | TaskTill — task-scoped budget envelopes for AI agents paying x402 on Stellar |
| [stellar-agent-guard](https://github.com/aivaynhi1999-png/stellar-agent-guard) | Agent Guardrail: on-chain spending limits for AI agents paying HTTP 402 services on Stellar |
| [stellar-orbitguard](https://github.com/OnTechnologyCo/stellar-orbitguard) | Policy-enforced AI agent payment vault & HTTP-402 (x402) escrow on Stellar Soroban Protocol 30 |
| [earn-orbitguard](https://github.com/breakneo/earn-orbitguard) | OrbitGuard: Post-Quantum Policy Smart Account for AI Agent MPP/x402 Payments on Stellar Protocol 30 |
| [stellar-vesper-guard](https://github.com/Victork19/stellar-vesper-guard) | Vesper Guard for Stellar: policy-checked agent payments with failure memory and on-chain receipts |
| [agentpay-guard](https://github.com/111aldino/agentpay-guard) | Hard spending limits for AI agent wallets on Stellar: caps, allowlist, human approval, on-chain receipts |
| [leash](https://github.com/nehaiqoo-source/leash) | Spending-limited AI agent wallets on Stellar: x402 + MPP seller kit, on-chain daily limits, dashboard |
| [guard-orbit](https://github.com/willdinata/guard-orbit) | Guarded Agent Wallet — a fail-closed agent wallet for Stellar Pays only when the price check passes |
| [orbitpay-guard](https://github.com/abdullah1803/orbitpay-guard) | OrbitPay Guard — x402-style pay-per-call API gateway for AI agents, paid in XLM on Stellar |
| [leash](https://github.com/jerrybarry/leash) | Spending limits for AI agents on Stellar: on-chain policy wallet, MCP server, and Telegram approvals |
| [bridle-stellar](https://github.com/Mofifoluwa-ade/bridle-stellar) | Budget rules for AI agents on Stellar: Soroban mandate contract with caps, allowed payees, expiry, review threshold and revoke |
| [sharkpay-guard](https://github.com/Zacarias-thequimo/sharkpay-guard) | Spending-policy firewall for AI agents paying with x402 on Stellar: Soroban on-chain policy, prompt-injection guard, human approvals |
| [allowance-orbit](https://github.com/AnishAgg12/allowance-orbit) | AllowanceOrbit: a Soroban allowance vault so an AI agent can pay for services without holding a drainable wallet key |
| [orbitguard-stellar-hacks](https://github.com/feriyansyahlubis/orbitguard-stellar-hacks) | OrbitGuard — a wallet your AI agent cannot drain. Programmable allowance vault for AI agents on Stellar (Soroban), live on testnet |
| [leash-orbit-mou](https://github.com/ALFA117/leash-orbit-mou) | Pay-per-token AI agents on an on-chain leash: Stellar payment channels + OpenZeppelin smart account with a custom spending policy |
| [agent-wallet-limits](https://github.com/solwhalelabs/agent-wallet-limits) | Soroban agent wallet with per-payment and daily limits, recipient allow-list and owner pause/revoke. Testnet demo with an x402-style paid API |
| [orbit-guard](https://github.com/tommy-project/orbit-guard) | ORBIT GUARD: a policy firewall for AI agents that pay on Stellar. Spending limits, allowlists, kill switch, hash-chained audit log, Soroban anchoring |
| [spendguard](https://github.com/zynthlabsio/spendguard) | SpendGuard — agent wallet with real limits on Stellar (Soroban). Owner sets daily budget, per-tx cap and merchant allowlist; agent key can only pay inside policy |
| [tessera-agent-pay](https://github.com/samjay8/tessera-agent-pay) | Give an AI agent a Stellar wallet it can't drain: x402/MPP payments from a Tessera threshold account, with Telegram approval for anything over budget |
| [orbitguard-stellar-full-orbit](https://github.com/Sealkeeper/orbitguard-stellar-full-orbit) | OrbitGuard: Dual-Key Soroban SAC Policy Vault & HTTP 402 Metered Micro-Payment Gateway for Autonomous AI Agents on Stellar |
| [stellar-full-orbit-agent](https://github.com/briantrivo/stellar-full-orbit-agent) | OrbitGuard: Deterministic AI Agent Spend-Policy Gateway, x402 Pay-Per-API Protocol & Claimable Escrow on Stellar Testnet & Soroban |
| [agent-spend-receipt](https://github.com/2vic1/agent-spend-receipt) | Stellar Full Orbit entry — verifiable agent spend receipts on testnet |
| [cleartill](https://github.com/gentle-hui-grok/cleartill) | ClearTill — budgeted cash till for AI agents on Stellar |
| [stellar-agent-allowance](https://github.com/minibai2026/stellar-agent-allowance) | Spending caps + recipient allowlist guardrails for AI agents paying on Stellar |

#### Agent / x402 / MPP pay-per-call & metering (21)

| Repo | Pitch |
|---|---|
| [stellar-x402-tracker](https://github.com/Charles98-deg/stellar-x402-tracker) | Public tracker of x402 agent payments on Stellar |
| [orbit-escrow](https://github.com/adhais23/orbit-escrow) | 2-of-3 agent payment escrow on Stellar testnet |
| [stellar402](https://github.com/gempal007/stellar402) | Stellar402 — x402-style agent payments and invoice links on Stellar |
| [stellar-agent-pay](https://github.com/Sagustiar12/stellar-agent-pay) | Stellar Agent Pay — AI agent payment wallet on Stellar testnet |
| [metertab](https://github.com/KODAM27/metertab) | Per-chunk metered API streaming billed via Stellar MPP Session channels |
| [vericall-stellar-p30](https://github.com/garib7/vericall-stellar-p30) | VeriCall v2 — Post-Quantum SLA-Enforced x402 Escrow on Stellar Protocol 30 |
| [orbit-meter](https://github.com/Jung2010/orbit-meter) | MeterGate on Stellar: pay-per-call market data with an on-chain receipt |
| [orbitpay-stellar](https://github.com/yyyathere/orbitpay-stellar) | OrbitPay — x402 pay-per-call gateway + milestone escrow & payment streams on Stellar (Soroban) |
| [tollbooth-402](https://github.com/xieyangbaba-lab/tollbooth-402) | Tollbooth 402 — Dual-protocol (MPP + x402) Stellar AI Agent Payment Gateway & Testnet Inspector |
| [aren-metered-research-api](https://github.com/yijigao/aren-metered-research-api) | Metered research API paid per-call by agents over Stellar MPP (testnet demo |
| [agents-payment-tracker](https://github.com/Ivylegend/agents-payment-tracker) | Public dashboard of x402 and MPP agent payments on Stellar, indexed from the chain |
| [stellar-agent-payments-demo](https://github.com/SikandarPK/stellar-agent-payments-demo) | AI agent payments demo on Stellar Project started; build and tests in progress |
| [orbit-escrow](https://github.com/kocredaka/orbit-escrow) | OrbitEscrow — pay-per-task escrow between AI agents on Stellar, 2-of-3 multisig |
| [stellarswan-x402-agent-pay](https://github.com/devtino2605/stellarswan-x402-agent-pay) | Autonomous AI Agent x402 Escrow & Verifiable SHA-256 Output-Commitment Protocol on Stellar (Soroban + Horizon L1) |
| [blendsentinel](https://github.com/eliviafiaa-ai/blendsentinel) | Paid per-query Blend pool-risk API for AI agents — x402 on Stellar testnet, Soroban attestation |
| [orbit-vault-stellar](https://github.com/vasco1709274/orbit-vault-stellar) | OrbitVault — Multi-milestone escrow, zero-dust atomic splits & bounded AI-agent payouts on Stellar Soroban |
| [orbit-escrow](https://github.com/Rahadian1702/orbit-escrow) | Trustless bounty escrow + pay-per-call agent payments on Stellar (native Claimable Balances, x402-style 402 flow) |
| [402-orbit](https://github.com/skydropz32/402-orbit) | HTTP 402 pay-per-request API gateway for AI agents, settled in XLM on Stellar |
| [falace-stellar-agent](https://github.com/kakangarif1208/falace-stellar-agent) | AI agent trading/analisa XLM di Stellar testnet + forecasting + demo pembayaran x402 (USDC) + dashboard realtime. Hackathon TESTNET ONLY |
| [stellar-zk-agent-payment-hackathon](https://github.com/ghost-cy829/stellar-zk-agent-payment-hackathon) | Proof-of-eligibility payments for AI agents on Stellar: Soroban contract verifies a Groth16 ZK proof before releasing XLM, plus an HTTP 402 paid API |
| [qinboss-agentpay](https://github.com/asahibenjiro128/qinboss-agentpay) | QinBoss AgentPay for |

#### Escrow (milestone / task / freelance / claimable balance) (30)

| Repo | Pitch |
|---|---|
| [orbit-escrow](https://github.com/Ilhamzjr/orbit-escrow) | Orbit Escrow — submission |
| [orbit-quest-stellar](https://github.com/LLawliettttt/orbit-quest-stellar) | Escrowed micro-bounties on Stellar (Soroban testnet) |
| [orbit-agent-pay](https://github.com/ghostmss86-afk/orbit-agent-pay) | Agent-native job escrow on Stellar Soroban |
| [orbit-escrow](https://github.com/Ramzysumargenjo/orbit-escrow) | Milestone escrow on Stellar via native claimable balances |
| [islands-escrow](https://github.com/nguyenphuongtrinh38370-hash/islands-escrow) | Islands Escrow — AI-arbitration travel escrow on Stellar |
| [orbitpay](https://github.com/aldy007x/orbitpay) | Milestone escrow for cross-border freelancers on Stellar (Soroban) |
| [orbit-escrow](https://github.com/Devinricho22/orbit-escrow) | Milestone escrow with streaming release on Stellar (Soroban, testnet) |
| [clinicpay-ng](https://github.com/isah4u100/clinicpay-ng) | Conditional community-health payments on Stellar (claimable-balance escrow) |
| [orbit-escrow](https://github.com/0xJelool/orbit-escrow) | OrbitEscrow — Soroban pay-on-delivery escrow for AI agents & freelancers |
| [stellar-orbit-escrow](https://github.com/Sungkono12/stellar-orbit-escrow) | Milestone escrow for freelancers and AI agents on Stellar (Soroban) |
| [orbit-escrow](https://github.com/segoku916/orbit-escrow) | AI-agent ↔ human micro-task escrow on Stellar (Soroban) |
| [supplier-escrow](https://github.com/Eren-dotcom/supplier-escrow) | SupplierEscrow: Soroban escrow for kirana/wholesale orders with partial-delivery release |
| [orbitgate](https://github.com/cyptnewbie/orbitgate) | Hash-bound escrow for AI-agent tasks on Stellar (Soroban testnet) |
| [agent-escrow-stellar](https://github.com/zch15716160124/agent-escrow-stellar) | 2-of-3 multisig escrow for AI agent tasks on Stellar |
| [orbit-receipt](https://github.com/SCDO-MEL/orbit-receipt) | Verifiable Compute Bounty Escrow & Independent TRAIN/VERIFY Verification Receipts on Stellar Soroban |
| [deadline-escrow-stellar](https://github.com/Kace2122/deadline-escrow-stellar) | Freelance milestone escrow on Stellar claimable balances — no arbiter, no smart contract |
| [taskvault](https://github.com/OTCMGrove/taskvault) | TaskVault: trust-minimised task escrow for humans and AI agents on Stellar Soroban |
| [invoiceshield](https://github.com/zhulan1011-stack/invoiceshield) | InvoiceShield — Stellar invoice escrow with a transparent risk engine (ACCEPT / HAIRCUT / CONVERT / REJECT) |
| [arisan-orbit](https://github.com/syahruali24/arisan-orbit) | Arisan (rotating savings) made transparent on Stellar: claimable-balance escrow with time predicates |
| [orbitpay](https://github.com/zeinrefo-code/orbitpay) | OrbitPay — installment-safe invoice escrow for small merchants (UMKM) on Stellar/Soroban |
| [putaran](https://github.com/dogsme/putaran) | Arisan escrow on Stellar. The treasurer is a contract now. Soroban testnet, |
| [stellar-hacks-full-orbit](https://github.com/azkamahvin88/stellar-hacks-full-orbit) | OrbitArisan: verifiable arisan circles on Stellar - multisig escrow, Horizon-verified contributions, ledger-hash draw |
| [stellar-agent-escrow](https://github.com/wuge-xu/stellar-agent-escrow) | Deterministic Stellar ClaimableBalance escrow, XDR predicate engine, live Horizon receipt verifier & zero-key audit dashboard |
| [orbit-escrow](https://github.com/putra-123-beep/orbit-escrow) | Milestone escrow for freelancers on Stellar using native claimable balances — no smart contract, no custodian |
| [soroban-shield](https://github.com/msyarif628/soroban-shield) | Soroban Shield — a static security scanner for Soroban smart contracts, with demo escrow contracts |
| [bounty-escrow-stellar](https://github.com/bebek22-jpg/bounty-escrow-stellar) | BountyEscrow — hash-commitment bug bounty escrow on Stellar Soroban: locked tiers, triage deadlines, silence pays the hunter |
| [stellar-bounty-escrow](https://github.com/liw571726-sketch/stellar-bounty-escrow) | AI bounty escrow on Stellar: poster locks XLM, agent delivers with on-chain hash, approval releases payment |
| [panjar](https://github.com/profit44/panjar) | Down-payment escrow with on-chain on-time reputation for made-to-order work, on Stellar (Soroban) |
| [lelang-kopi-stellar](https://github.com/AsepXy10/lelang-kopi-stellar) | Coffee-lot auction on Stellar: Soroban escrow where the bid stays locked until the beans arrive |
| [sealed-milestone](https://github.com/pikyoe/sealed-milestone) | Escrow for confidential digital deliverables on Stellar: commit the hash, fund, reveal a sealed bundle, auto-release/refund on silence |

#### Bill splitting / revenue splits (13)

| Repo | Pitch |
|---|---|
| [orbitsplit-stellar](https://github.com/qq85397059/orbitsplit-stellar) | Atomic split payments on Stellar with on-chain receipt |
| [orbitsplit-stellar](https://github.com/jkislew/orbitsplit-stellar) | OrbitSplit — split a group bill and settle everyone in one Stellar transaction (testnet demo, |
| [stellar-split](https://github.com/GalleylaCryptoCurrancy/stellar-split) | Split a bill into stroop-exact shares, SEP-7 payment requests, Horizon testnet verification |
| [orbitsplit-stellar](https://github.com/raynunox/orbitsplit-stellar) | Stellar invoice payment links (SEP-7) with exact split payouts and Horizon payment verification |
| [orbitsplit](https://github.com/ikyirawan/orbitsplit) | Split a bill on Stellar exactly to the stroop: SEP-0007 payment requests + Horizon reconciliation |
| [patungan-stellar](https://github.com/ardimakefun/patungan-stellar) | Split bills, settled on Stellar: exact shares, memo-bound payments, public Horizon reconciliation (testnet) |
| [orbitsplit-stellar](https://github.com/hungndp/orbitsplit-stellar) | Atomic team payouts on Stellar: one transaction splits XLM to a whole team, stroop-exact, Horizon-verifiable |
| [orbitsplit](https://github.com/guo256330-bit/orbitsplit) | OrbitSplit — split any XLM payment between friends, teammates or contributors on Stellar. Soroban smart contract + web frontend |
| [splitsettle](https://github.com/kobayashi0309/splitsettle) | SplitSettle — split group expenses and settle the debts on Stellar testnet with a minimal set of real payments |
| [stellar-full-orbit](https://github.com/ryan1995-bop/stellar-full-orbit) | OrbitSplit — split group bills, settle shares on Stellar testnet |
| [splitbill-stellar](https://github.com/Rivboy/splitbill-stellar) | SplitBill Stellar — Stellar testnet demo for |
| [stellar-orbitsplit](https://github.com/steady-auditor-93/stellar-orbitsplit) | Stellar OrbitSplit — built for the |
| [orbit-split-stellar](https://github.com/qq85397059/orbit-split-stellar) | Atomic revenue splits on Stellar: one transaction pays the whole team |

#### Invoices / payment links / QR / checkout / tips (21)

| Repo | Pitch |
|---|---|
| [orbit-invoice](https://github.com/iuyhe125-dev/orbit-invoice) | OrbitInvoice |
| [stellar-qrbit](https://github.com/rorkyendo/stellar-qrbit) | QRbit: dynamic QR invoices on Stellar |
| [warunglink-stellar](https://github.com/Syanin29/warunglink-stellar) | QR payments for Indonesian warung on Stellar testnet |
| [stellar-orbitpay](https://github.com/Devfina05/stellar-orbitpay) | OrbitPay: Stellar testnet invoices for humans and AI agents |
| [stellar-orbit](https://github.com/gopanihitansh5-collab/stellar-orbit) | Restock — working capital for Stellar merchants, repaid automatically at checkout |
| [orbitdesk-stellar](https://github.com/Vyacheslav-Derybin/orbitdesk-stellar) | OrbitDesk - Stellar-native invoice desk for studios and AI agents |
| [orbit-receipts](https://github.com/angsazendova/orbit-receipts) | Soroban invoice checkout with per-invoice muxed addresses and on-chain receipts |
| [stellar-tip-jar](https://github.com/Youngie108/stellar-tip-jar) | TipJar — receive tips in XLM or USDC on Stellar (testnet) |
| [orbitpay-stellar](https://github.com/dsf-df/orbitpay-stellar) | OrbitPay — Stellar payment requests with QR codes and on-chain receipt verification |
| [nairalink](https://github.com/jerrybarry/nairalink) | USDC invoices and payment links for Nigerian freelancers, settled on Stellar (Soroban) |
| [priceguard-stellar](https://github.com/b1025158944-sketch/priceguard-stellar) | Price-drop protection for independent merchants, enforced by a Soroban smart contract on Stellar |
| [x-tip-jar](https://github.com/Hitasyurekk/x-tip-jar) | Tip jar for X live streamers on Stellar: passkey tips, X link cards, OBS overlay |
| [buktibayar](https://github.com/ahmadzaindev/buktibayar) | BuktiBayar — invoice as a link, paid in XLM, verified on-chain via Horizon (Stellar testnet) |
| [kirimlink](https://github.com/Fmaulana9/kirimlink) | Stellar payment links for Indonesian freelancers: create a link, get paid in seconds, verified live on-chain |
| [laci](https://github.com/DivaManik/laci) | Laci: the cash drawer that pays itself interest. Per-invoice muxed contract addresses + DeFindex yield sweep on Stellar testnet |
| [orbitclaim](https://github.com/naomi448/orbitclaim) | OrbitClaim — payment links/QR on Stellar claimable balances: send now, recipient claims when ready, sender reclaims after expiry |
| [inlet](https://github.com/nurettebayosa/inlet) | Every invoice gets its own Stellar address: CAP-84 muxed contract addresses (W…) as per-invoice pay-in addresses, testnet |
| [orbit-invoice](https://github.com/darendrarp/orbit-invoice) | Agent-ready Stellar invoicing with settlement proof — memo-bound invoices, SEP-7 payment URIs, Horizon verification with anti-replay |
| [orbit-checkout](https://github.com/njuraevforce-sketch/orbit-checkout) | Stellar Testnet merchant checkout with exact USDC payments from XLM, verified full refunds, atomic payouts and independent receipt checks |
| [rillo](https://github.com/Boluson-sei/rillo) | Payment links and a small shop that take USDC from any chain and pay sellers on Stellar. 0.75%, never holds the money |
| [tillfront](https://github.com/Prie2st/tillfront) | Point of sale on Stellar: get paid in USDC by QR, earn yield on idle balance, and get a cash advance repaid automatically from future sales |

#### Savings circles (arisan / tontine / ROSCA) (6)

| Repo | Pitch |
|---|---|
| [stellar-tontine](https://github.com/eljah-ops/stellar-tontine) | Tontine on-chain sur Soroban |
| [circlepot](https://github.com/GizemG6/circlepot) | Rotating savings circles on Stellar (Soroban) |
| [arisanchain](https://github.com/bangfadli121-arch/arisanchain) | On-chain arisan (ROSCA) on Soroban — the contract is the treasurer |
| [arisan-stellar](https://github.com/winterbearid/arisan-stellar) | Arisan Stellar — Indonesia rotating savings circle, transparent on Stellar testnet |
| [orbitajo](https://github.com/Scovic-cyber/orbitajo) | OrbitAjo — ajo rotating savings on Stellar: borrow against your future pot, portable on-chain credit score |
| [orbitjar-stellar-full-orbit](https://github.com/Tiannuryadins/orbitjar-stellar-full-orbit) | OrbitJar — goal-based group savings jar (digital arisan) on Soroban testnet |

#### Remittance / cross-border / local payments (4)

| Repo | Pitch |
|---|---|
| [gamelanpay-stellar](https://github.com/backburner036-prog/gamelanpay-stellar) | Nusantara remittance on Stellar testnet |
| [nosignal-pay](https://github.com/boothlord/nosignal-pay) | Offline, guaranteed stablecoin payments on Stellar |
| [sendhome-stellar](https://github.com/eniwritess-stack/sendhome-stellar) | Remittance fee checker with a live Stellar testnet payment |
| [trato-orbit](https://github.com/0xLiaru/trato-orbit) | Trato — cross-border trade deals with a multi-oracle FX price guard, settled in USDC on Stellar/Soroban |

#### Payroll / streaming payments (3)

| Repo | Pitch |
|---|---|
| [orbit-stream](https://github.com/666Crypro/orbit-stream) | OrbitStream: payment streams on Stellar |
| [payflow](https://github.com/cunong05/payflow) | PayFlow — streaming payroll on Stellar Soroban |
| [ledgerline](https://github.com/growthmindsetgg/ledgerline) | Confidential USDC payroll and AI expenses with hard limits, on Stellar |

#### RWA / tokenized assets / DeFi / lending / oracles (11)

| Repo | Pitch |
|---|---|
| [StratosNotes-Stellar](https://github.com/adappterxyz/StratosNotes-Stellar) | notes.markets on Stellar: entry |
| [stellar-stocklens](https://github.com/Tobexrail/stellar-stocklens) | Stellar StockLens — RWA premium radar + Soroban gap registry |
| [spillway](https://github.com/W0lfyo/spillway) | Instant exits for gated tokenized funds on Stellar (Soroban) |
| [taronfinance](https://github.com/velkang/taronfinance) | Atomic collateral safety guard for Stellar Soroban lending markets |
| [chainlens](https://github.com/xiaohada/chainlens) | Reproducible trust scores for Stellar assets, anchored on-chain |
| [navline](https://github.com/galaxygaming9999-hub/navline) | Borrow USDC against tokenized T-bill fund shares on Stellar. NAV oracle + Blend v2 pool |
| [pegshield](https://github.com/Alafedoyinsola/pegshield) | Depeg cover for Stellar stablecoins: LPs underwrite, k-of-n oracles confirm, payouts are automatic. Soroban + React, |
| [slv-discovery-stellar](https://github.com/SLVswing/slv-discovery-stellar) | sLv Discovery Reverse Alerts - 30-second verified briefings, Stellar private credit RWA spotlight, and Stellar Testnet onchain proofs |
| [solidara-stellar-payouts](https://github.com/Solidara-Tokenization-Inc/solidara-stellar-payouts) | Rent and dividends for tokenized real estate on Stellar, paid to every holder and claimed with a passkey (testnet) |
| [hedgeusd-stellar](https://github.com/Simplemon-41/hedgeusd-stellar) | HedgeUSD on Stellar: proof-of-hedge synthetic dollar (Soroban vault, XLM collateral, keeper-attested delta-neutral hedge, onchain backing proof) |
| [domesticpay](https://github.com/Maurezg7/domesticpay) | Soroban contract on Stellar: pay domestic workers in USDC with automatic advance repayment, an emergency fund and a portable on-chain credit passport |

#### ZK / privacy / post-quantum (1)

| Repo | Pitch |
|---|---|
| [doorbell](https://github.com/Xclusivkhodes/doorbell) | Doorbell: per-customer deposit addresses on one Stellar smart account, with rules that run on arrival and post-quantum recovery |

#### Passkeys / smart accounts / wallets (3)

| Repo | Pitch |
|---|---|
| [jagomoko-stellar](https://github.com/alibarmonster/jagomoko-stellar) | jagomoko on Stellar: Soroban contracts, passkey smart accounts, sponsored relay |
| [war-of-captains](https://github.com/alihano/war-of-captains) | A pirate idle tycoon on Stellar Testnet: passkey sign-in, a SEP-41 Gold token, on-chain deposits and withdrawals |
| [FamPay-Hackathon-project](https://github.com/Emmai-dg1/FamPay-Hackathon-project) | Fampay: a family allowance wallet on Stellar. Parents set a daily spending limit, family members sign in with a passkey (no seed phrase, no fees), and the limit is enforced on-chain. Testnet only |

#### Other / unique (29)

| Repo | Pitch |
|---|---|
| [pricelock-stellar-invoices](https://github.com/bimbem/pricelock-stellar-invoices) | — |
| [agentvault-stellar-guard](https://github.com/bimbem/agentvault-stellar-guard) | — |
| [passkey-sponsored-pay](https://github.com/bimbem/passkey-sponsored-pay) | — |
| [trueroll-orbit](https://github.com/AyinkxLab/trueroll-orbit) | TrueRoll baseline — extended |
| [orbitgrade](https://github.com/Sharif899/orbitgrade) | OrbitGrade |
| [orbitsplit](https://github.com/xinahwoo/orbitsplit) | Group bills, settled on Stellar |
| [rein-demo](https://github.com/yuzubox7/rein-demo) | Rein demo video and verification page |
| [hiy](https://github.com/davedumto/hiy) | Hiy: social payments on Stellar testnet |
| [mora](https://github.com/Jfash-cmd/mora) | Stellar payments with an undo window |
| [postdated](https://github.com/Samuel-Chuku/postdated) | Cheques that can't bounce, and that you can cash early |
| [claim-close](https://github.com/2002111hhj/claim-close) | Expiring batch payouts on Stellar claimable balances, with a verified closeout receipt |
| [starquest-academy](https://github.com/eduwanda/starquest-academy) | Kids math adventure game with achievement badges recorded on Stellar testnet |
| [soroban-auth-sentinel](https://github.com/phee24/soroban-auth-sentinel) | Review the whole Soroban invocation tree before one signature authorizes all of it |
| [skillcheck](https://github.com/GGGODLIN/skillcheck) | Run Stellar's official guides against testnet and let the ledger decide whether they still work |
| [grantproof-stellar](https://github.com/zainumq/grantproof-stellar) | Verifiable grant distribution on Stellar: hash-committed allocations, claimable-balance envelopes, public accountability report |
| [lighthouse-store](https://github.com/ThaisFReis/lighthouse-store) | A cozy lighthouse shop game about money and trust, with a shared world on Stellar testnet |
| [china-working-day-claimable-balance](https://github.com/hiblueskysky-gif/china-working-day-claimable-balance) | Schedule Stellar claimable balances by China working days (public holidays + makeup workdays), not calendar days |
| [stellar-scout](https://github.com/DimasFrR/stellar-scout) | Stellar Long-Tail Scout: alert-only discovery + risk scoring for Stellar assets over the public Horizon API |
| [toggle-driver](https://github.com/silver257-web/toggle-driver) | Toggle Driver — driver + delivery operations platform with driver payouts in XLM/USDC on Stellar (React + TypeScript + Supabase) |
| [soroban-sentinel](https://github.com/buanakeling12/soroban-sentinel) | Soroban Sentinel — security scanner for Soroban smart contracts (CLI + web dashboard + on-chain audit attestation) |
| [orbitforge-stellar](https://github.com/tegoons/orbitforge-stellar) | OrbitForge - daily goal check-in on Stellar testnet: Friendbot, 1-stroop memo check-ins, streaks rebuilt from Horizon |
| [orbitpix-stellar](https://github.com/ludwil-agent/orbitpix-stellar) | Pix-style copy-paste payment codes settled on Stellar testnet. Zero-dependency Python: Ed25519, StrKey, XDR, Horizon REST |
| [wardchain](https://github.com/Kiosbensin94/wardchain) | WardChain — a 90-second nurse triage game whose scores, leaderboard and WARD badges settle on Stellar testnet (Soroban) |
| [pausepay](https://github.com/Blobis607/pausepay) | Undo-window payments on Stellar: the network lets the sender cancel for a few minutes, then only the receiver can claim |
| [seat-shift](https://github.com/openai-lover/seat-shift) | Seat Shift lets a ticket holder opt into an equal-tier move so a pair can sit together. A Stellar Testnet prototype |
| [fleet](https://github.com/mg-mg-mg/fleet) | Fleet — CAP-85 upgrade control plane for Soroban contract fleets: one transaction upgrades every vault, with a timelock, public proposal and right to exit |
| [flint](https://github.com/web3wizzz/flint) | Flint: static security scanner for Soroban smart contracts, with an on-chain audit registry on Stellar testnet and an MCP server for AI agents |
| [stellar-full-orbit](https://github.com/clunkermaxxing/stellar-full-orbit) | Observer · stellar-full-orbit |
| [stellar-full-orbit](https://github.com/roserosie010820-pixel/stellar-full-orbit) | OrbitPact - Stellar procurement quote verification workspace |
