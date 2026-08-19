# appva-demo-app — Parcelly

> ### ⚠️ Intentionally vulnerable. Do not deploy this.
>
> Every dependency in this repository is pinned to a **known-vulnerable release on
> purpose**. It exists for one reason: to give [AppVA](https://github.com/socfortress/appva-deploy)
> something real to scan. Do not run it on a network you care about, do not copy
> these pins into a real project, and do not use it as a starting template.

**Parcelly** is a toy order-and-shipment tracking service: a Node/Express API in
front of a small Python/Flask fulfilment worker. It is deliberately small enough
to read in five minutes and deliberately out of date enough to light up a
vulnerability report.

Built by [SOCFortress](https://www.socfortress.co) as the demo target for AppVA.

---

## Why two languages

AppVA generates an SBOM with [Syft](https://github.com/anchore/syft) and scans it
with [Grype](https://github.com/anchore/grype). Syft catalogues each ecosystem
separately, so a polyglot repo produces a more interesting report than a
single-manifest one:

| Ecosystem | Manifest | What AppVA does with it |
|---|---|---|
| npm | `package.json` + `package-lock.json` | Catalogues direct **and transitive** packages at exact versions |
| PyPI | `requirements.txt` | Catalogues pinned (`==`) packages |

Both of these manifest types are also supported by AppVA's **automated fix PR**
feature, so you can watch it open a real pull request against this repo.

### The lock file matters

`package-lock.json` is committed on purpose. Syft cannot resolve a version range
like `^4.17.15` from `package.json` alone — without a lock file (or an installed
`node_modules/`) you get packages in the SBOM with no usable version, and Grype
matches nothing. AppVA will actually warn you about this in the scan log. The
lock file here pins everything exactly, which is why the npm side of the report
is populated.

---

## Scanning it with AppVA

1. In AppVA, go to **Repositories → Add Repository**
2. URL: `https://github.com/socfortress/appva-demo-app`
3. Branch: `main`
4. Save, then click **Scan**

No GitHub token is needed — this repo is public.

Watch the live scan log: Syft catalogues both ecosystems, then Grype matches
each package against GHSA/NVD. Results land under **Results**, and the
**Remediation** tab groups them by package with the fix version Grype reports.

---

## Layout

```
appva-demo-app/
├── package.json           # 13 deliberately outdated npm dependencies
├── package-lock.json      # exact pins (direct + transitive) — required for npm findings
├── requirements.txt       # 14 deliberately outdated PyPI dependencies
├── server/                # Node / Express API
│   ├── index.js
│   ├── lib/               # auth (JWT), config (YAML), db (stub)
│   └── routes/            # orders, shipments
├── worker/                # Python / Flask fulfilment worker
│   ├── app.py
│   ├── tasks.py           # carrier HTTP calls, label rendering
│   └── settings.py
└── docs/
    └── EXPECTED_FINDINGS.md   # what a clean scan should surface
```

---

## What's wrong with it (on purpose)

Two separate categories, and it's worth calling out the difference on camera —
they're found by different parts of AppVA.

**Vulnerable dependencies** — found by Syft + Grype, this is the SBOM report:

| Ecosystem | Packages | Highlights |
|---|---|---|
| npm | 13 direct, ~19 vulnerable including transitives | `handlebars` RCE/prototype pollution, `minimist` prototype pollution, `tar` arbitrary file write, `lodash` command injection, `axios` SSRF |
| PyPI | 14 direct, 12 vulnerable | `Pillow` (large cluster), `cryptography`, `urllib3`, `Werkzeug`, `PyYAML` deserialization, `gunicorn` request smuggling |

See [`docs/EXPECTED_FINDINGS.md`](docs/EXPECTED_FINDINGS.md) for the package-by-package
table with fix versions.

**Insecure code patterns** — not in the SBOM; these are what AppVA's AI code
review is for. Each one is commented inline with a `⚠️` marker:

- `server/routes/orders.js` — SQL built by string concatenation
- `server/routes/shipments.js` — server-side fetch of a caller-supplied URL (SSRF)
- `server/lib/auth.js` — hardcoded fallback JWT secret, `jwt.verify` with no algorithm allowlist
- `server/lib/config.js` — `js-yaml` `load()` on the unsafe schema
- `worker/app.py` — `yaml.load` with `yaml.Loader`, MD5 used for credential fingerprinting, `debug=True`
- `worker/tasks.py` — `requests.get(..., verify=False)`

None of these are exploit code. They're the ordinary mistakes that show up in
real repositories, written plainly so they're legible in a screen recording.

---

## Running it (if you insist)

You don't need to run it to scan it — AppVA only reads the manifests. If you
want the service up anyway, do it in a throwaway container with no network
access:

```bash
npm install
node server/index.js          # :3000

pip install -r requirements.txt
python worker/app.py          # :8000
```

Again: **do not** expose either port.

---

## Fix PR demo

AppVA can open a pull request that bumps vulnerable packages to their
Grype-reported fix versions. This repo is set up to make that work:

- `package.json` uses exact versions, so the npm bump is a clean single-line edit
- `requirements.txt` uses `==` pins, which is what AppVA's pip editor requires

Known limitation you should mention on camera: **AppVA does not regenerate lock
files.** The fix PR will edit `package.json` but leave `package-lock.json` alone,
so the two drift until someone runs `npm install` on the branch. That's
documented behaviour, not a bug — say it out loud rather than letting a viewer
discover it.

If you're recording, either fork this repo or close the demo PRs afterwards so
the next take starts clean.

---

## Refreshing the demo

Advisory databases move. Before recording, re-check what a scan will actually
turn up:

```bash
npm audit                                  # npm side
pip install pip-audit && pip-audit -r requirements.txt --no-deps   # PyPI side
```

If a pinned version has picked up new advisories since `docs/EXPECTED_FINDINGS.md`
was written, regenerate that file rather than reading stale numbers on camera.

---

## License

MIT for the demo code. The dependency versions pinned here are, obviously, not
recommended for any purpose.
