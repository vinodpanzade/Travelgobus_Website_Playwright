# 🚌 TravelGo | End-to-End Automation Framework

<p align="center">
  <img src="https://img.shields.io/badge/Playwright-2EAD33?style=for-the-badge&logo=playwright&logoColor=white" />
  <img src="https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white" />
  <img src="https://img.shields.io/badge/Cucumber-23D96C?style=for-the-badge&logo=cucumber&logoColor=white" />
  <img src="https://img.shields.io/badge/Jenkins-D24939?style=for-the-badge&logo=jenkins&logoColor=white" />
</p>

### 🚀 About the Project

An end-to-end web automation project built with **Playwright + TypeScript + Cucumber**, following the **Page Object Model (POM)** architecture.

Focused on validating real-world bus booking workflows, route information, and dynamic fare calculations.

🔗 **Application:** [TravelGo Website](https://jstestingacademy.co.in/qa-apps/travelgo/index.html)

### 🎯 Automated Scenarios

| Module | Test Coverage |
|---|---|
| 🏠 Homepage | Route links and HTTP response validation |
| 🛣️ Popular Routes | Bus count, route cards and fare validation |
| 🎫 Bus Booking | Seat selection, passenger details and UPI booking workflow |

### 🛠️ Tech Stack

- **Automation:** Playwright
- **Language:** TypeScript
- **BDD:** Cucumber / Gherkin
- **Design Pattern:** Page Object Model
- **CI/CD:** Jenkins
- **Version Control:** Git & GitHub

### 🏗️ Project Structure

```text
TravelGo/
├── features/
│   └── step-definitions/
├── pages/
│   ├── Home_Page.ts
│   ├── Routes_Page.ts
│   └── Bus_booking_Page.ts
├── support/
├── Jenkinsfile
├── cucumber.js
└── package.json
```

### ⚡ Quick Start

```bash
# Clone repository
git clone https://github.com/vinodpanzade/Travelgobus_Website_Playwright.git

# Install dependencies
npm install

# Install browser
npx playwright install chromium

# Execute tests
npx cucumber-js
```

Run a specific feature:

```bash
npx cucumber-js features/Routes.feature
```

### 🔄 CI/CD Pipeline

Integrated with Jenkins for automated execution:

`GitHub → Jenkins → Checkout → Dependencies → Chromium → Cucumber Tests`

### 💡 Key Highlights

- Dynamic web element handling and validations.
- Reusable Page Object Model architecture.
- API response validation using Playwright.
- Dynamic bus count and fare comparisons.
- End-to-end booking workflow automation.
- Jenkins pipeline integration.

---

### 👨‍💻 Author

**Vinod Panzade** | QA Engineer

[![GitHub](https://img.shields.io/badge/GitHub-Visit_Profile-181717?style=for-the-badge&logo=github)](https://github.com/vinodpanzade)

<p align="center">
  <b>⚡ Turning manual journeys into automated experiences!</b>
</p>
