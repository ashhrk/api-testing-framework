<div align="center">

<img src="https://capsule-render.vercel.app/api?type=waving&color=FF6C37&height=180&section=header&text=API%20Testing%20Framework&fontSize=38&fontColor=ffffff&fontAlignY=38&desc=Postman%20%7C%20Newman%20%7C%20HTML%20Reports%20%7C%20CI%2FCD&descAlignY=58&descColor=FFD5C2" />

</div>

<div align="center">

![Postman](https://img.shields.io/badge/Postman-FF6C37?style=for-the-badge&logo=postman&logoColor=white)
![Newman](https://img.shields.io/badge/Newman-FF6C37?style=for-the-badge&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)
![GitHub Actions](https://img.shields.io/badge/GitHub%20Actions-2088FF?style=for-the-badge&logo=githubactions&logoColor=white)

![Tests](https://img.shields.io/badge/Tests-11%20Scenarios-brightgreen?style=flat-square)
![APIs](https://img.shields.io/badge/APIs-Crypto%20%7C%20Admin-blueviolet?style=flat-square)
![Assertions](https://img.shields.io/badge/Assertions-35%2B-orange?style=flat-square)
![CI](https://img.shields.io/badge/CI-GitHub%20Actions-2088FF?style=flat-square)

</div>

---

## 📌 What Is This?

A **production-grade API testing framework** using Postman collections executed via Newman CLI, with rich HTML reporting and GitHub Actions CI/CD integration.

Covers two real-world API domains reflecting professional QA experience:
- **🪙 Crypto / Blockchain APIs** — CoinGecko market data, token pricing, blockchain stats
- **🔧 Admin / Backend APIs** — User management CRUD, authentication flows, error handling

> Built by **Ashish Kumar Harinkhede** — Senior QA Engineer with 8+ years across Web3, fintech, and enterprise applications.

---

## 🧪 Test Coverage

### 🪙 Crypto & Blockchain APIs
| Test Scenario | Method | Assertions |
|---|---|---|
| API Health Check / Ping | GET | Status 200, response time |
| Bitcoin Live Price (USD) | GET | Price > 0, data schema, variable chaining |
| Top 10 Coins by Market Cap | GET | Array schema, count = 10, BTC presence |
| Full Coin Detail (Bitcoin) | GET | Schema, symbol, market_data block |
| Invalid Coin ID | GET | 404 response, error message present |
| Global Market Statistics | GET | Total market cap, active coin count |

### 🔧 Admin & Backend APIs
| Test Scenario | Method | Assertions |
|---|---|---|
| Fetch All Users | GET | Array schema, required fields, response time |
| Fetch Single User | GET | ID match, all fields present, chained variable |
| Create New User | POST | 201 status, payload echo, ID assigned |
| Update User (Full) | PUT | 200 status, updated field reflected |
| Delete User | DELETE | 200 status, empty response body |
| Non-existent User (Negative) | GET | 404 handling, acceptable response time |

---

## 🚀 Quick Start

### Prerequisites
```bash
Node.js >= 18.x
npm >= 9.x
```

### Installation
```bash
git clone https://github.com/ashhrk/api-testing-framework.git
cd api-testing-framework
npm install
```

### Run Tests
```bash
# Full suite with HTML report
npm test

# Quick CLI run (Crypto APIs only)
npm run test:crypto

# CI mode (JSON output only)
npm run test:ci
```

### View Report
```bash
# Auto-open latest HTML report
npm run report:open

# Or open manually from:
open newman-reports/api-test-report-<timestamp>.html
```

---

## 📊 Sample Report Output

```
🚀 Starting API Test Suite — Crypto & Admin APIs
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

📊 Test Run Summary
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  Total Requests   : 11
  Passed           : 35
  Failed           : 0
  Total Assertions : 35
  Success Rate     : 100.0%

📁 Reports Generated:
  HTML  → newman-reports/api-test-report-2025-01-15.html
  JSON  → newman-reports/api-test-results-2025-01-15.json

✅ All tests passed successfully!
```

---

## 📂 Project Structure

```text
/api-testing-framework
 ├── /postman
 │     ├── crypto-api-collection.json   # Full Postman collection (11 requests, 35+ assertions)
 │     └── environment.json             # Environment variables (base URLs, dynamic vars)
 ├── /scripts
 │     └── run-tests.js                 # Newman runner with HTML + JSON reporting
 ├── /newman-reports                    # Auto-generated HTML & JSON reports (gitignored)
 ├── /.github/workflows
 │     └── api-tests.yml                # GitHub Actions CI pipeline
 ├── package.json                       # Dependencies & npm scripts
 ├── .gitignore
 └── README.md
```

---

## ⚙️ CI/CD Pipeline

Tests run automatically via **GitHub Actions** on:
- Every `push` to `main` or `develop`
- Every Pull Request to `main`
- **Daily at 08:00 UTC** (scheduled cron)
- Manual trigger via `workflow_dispatch`

Reports are uploaded as **build artifacts** and retained for 30 days per run.

---

## 🧠 Key Testing Concepts Demonstrated

```
✅ Positive & Negative test scenarios        ✅ Schema / data type validation
✅ Response time assertions                  ✅ Variable chaining across requests
✅ CRUD flow coverage (GET/POST/PUT/DELETE)  ✅ Environment-based configuration
✅ Error handling validation (404, 4xx)      ✅ HTML report generation
✅ CI/CD pipeline integration                ✅ Modular collection structure
```

---

## 👤 Author

**Ashish Kumar Harinkhede**
Senior QA Engineer — Web3 · API Testing · Automation · Security

[![GitHub](https://img.shields.io/badge/GitHub-ashhrk-181717?style=flat-square&logo=github)](https://github.com/ashhrk)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-Connect-0A66C2?style=flat-square&logo=linkedin)](https://linkedin.com/in/ashhrk)

---

<div align="center">

<img src="https://capsule-render.vercel.app/api?type=waving&color=FF6C37&height=80&section=footer" />

</div>
