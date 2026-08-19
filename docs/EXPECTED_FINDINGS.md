# Expected Findings

Generated 2026-08-19 from `npm audit` (npm ecosystem) and `pip-audit` (PyPI ecosystem).

These are the advisories that back the versions pinned in this repo. AppVA uses **Grype**, which sources GHSA + NVD, so the exact counts it reports will be close but not identical — Grype de-duplicates differently and its database is versioned independently. Treat this file as "what should be there," not as an exact expected output.

**Re-generate before recording.** Advisory counts only go up.

---

## npm

19 vulnerable packages (13 direct, 6 pulled in transitively via `package-lock.json`).

| Package | Pinned | Worst severity | Advisories | Origin | Fix available |
|---|---|---|---|---|---|
| `tar` | `<=7.5.20` | **critical** | 18 | direct | 7.5.22 |
| `handlebars` | `<=4.7.8` | **critical** | 10 | direct | 4.7.9 |
| `minimist` | `1.0.0 - 1.2.5` | **critical** | 2 | direct | 1.2.8 |
| `axios` | `<=0.32.0` | **high** | 25 | direct | 0.21.4 |
| `lodash` | `<=4.17.23` | **high** | 6 | direct | 4.18.1 |
| `js-yaml` | `<=3.15.0` | **high** | 5 | direct | 3.15.1 |
| `minimatch` | `<=3.1.3` | **high** | 4 | direct | 3.1.5 |
| `jsonwebtoken` | `<=8.5.1` | **high** | 3 | direct | 9.0.3 |
| `path-to-regexp` | `<=0.1.12` | **high** | 3 | transitive | 4.22.2 |
| `qs` | `<=6.14.1` | **high** | 3 | transitive | 4.22.2 |
| `ws` | `7.0.0 - 7.5.10` | **high** | 3 | direct | 7.5.13 |
| `body-parser` | `<=1.20.5` | **high** | 2 | transitive | 4.22.2 |
| `moment` | `<=2.29.3` | **high** | 2 | direct | 2.30.1 |
| `node-fetch` | `<=2.6.6` | **high** | 2 | direct | 2.7.0 |
| `semver` | `7.0.0 - 7.5.1` | **high** | 1 | direct | 7.8.5 |
| `express` | `<=4.21.2 || 5.0.0-alpha.1 - 5.0.0` | **moderate** | 2 | direct | 4.22.2 |
| `cookie` | `<0.7.0` | **low** | 1 | transitive | 4.22.2 |
| `send` | `<0.19.0` | **low** | 1 | transitive | 4.22.2 |
| `serve-static` | `<=1.16.0` | **low** | 1 | transitive | yes |

## PyPI

12 of 14 pinned packages carry known advisories (118 total).

| Package | Pinned | Advisories | Example IDs | Latest fix version |
|---|---|---|---|---|
| `pillow` | `8.1.0` | 49 | PYSEC-2021-137, PYSEC-2021-138, PYSEC-2021-331, PYSEC-2021-41 | `9.3.0` |
| `cryptography` | `3.3.2` | 16 | PYSEC-2023-11, PYSEC-2023-254, PYSEC-2023-254, PYSEC-2023-11 | `49.0.0` |
| `urllib3` | `1.26.4` | 12 | PYSEC-2021-108, PYSEC-2021-108, PYSEC-2023-192, PYSEC-2023-192 | `2.7.0` |
| `werkzeug` | `1.0.1` | 11 | PYSEC-2022-203, PYSEC-2023-57, PYSEC-2023-58, PYSEC-2023-58 | `3.1.6` |
| `setuptools` | `65.5.0` | 7 | PYSEC-2022-43012, PYSEC-2022-43012, PYSEC-2025-49, PYSEC-2025-49 | `83.0.0` |
| `jinja2` | `2.11.2` | 5 | PYSEC-2021-66, PYSEC-2026-1473, PYSEC-2026-1471, PYSEC-2026-1474 | `3.1.6` |
| `requests` | `2.25.0` | 5 | PYSEC-2023-74, PYSEC-2023-74, PYSEC-2026-1873, PYSEC-2026-1872 | `2.33.0` |
| `idna` | `2.10` | 4 | PYSEC-2024-60, PYSEC-2024-60, PYSEC-2026-215, PYSEC-2026-215 | `3.7` |
| `certifi` | `2020.12.5` | 3 | PYSEC-2022-42986, PYSEC-2023-135, PYSEC-2023-135 | `2023.7.22` |
| `flask` | `1.1.2` | 2 | PYSEC-2023-62, PYSEC-2026-2151 | `3.1.3` |
| `pyyaml` | `5.3.1` | 2 | PYSEC-2021-142, PYSEC-2021-142 | `5.4` |
| `gunicorn` | `20.0.4` | 2 | PYSEC-2026-1434, PYSEC-2026-1433 | `22.0.0` |

