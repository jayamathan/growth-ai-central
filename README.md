
---

## 🎯 Strategic Persona Matrix & Jobs-To-Be-Done (JTBD)

| Persona | Primary Job-To-Be-Done (JTBD) | Pain Points Addressed | North Star Metric |
| :--- | :--- | :--- | :--- |
| **Content Creator / Copywriter** | Generate high-converting short-form video scripts, email sequences, and multi-channel copy from a single brief. | Repetitive manual formatting, writer's block, platform-specific formatting overhead. | **Time-to-Publish (< 3 mins)** |
| **Growth Marketing Manager** | Launch inventory-aware product promotions and score CRM leads based on full-funnel engagement. | Promoting out-of-stock SKUs, disconnected email/CRM tooling, cold lead outreach. | **Lead Velocity & Campaign Conversion Rate** |
| **SEO & GEO Specialist** | Maximize organic rankings and ensure brand citation presence inside AI answer engines (ChatGPT, Perplexity). | Traditional SEO tools lack LLM visibility metrics and AI answer readiness scoring. | **AI Engine Citation Share & Organic Traffic Lift** |
| **CMO / Marketing Director** | Compare attribution models (First-Click, Last-Click, AI-Weighted) to eliminate ad spend waste and optimize blended ROAS. | Black-box platform metrics (Meta vs. Google duplicate reporting), disjointed executive reporting. | **Blended ROAS & Pipeline Contribution** |

---

## 🌟 Core Product Capabilities & Functional Modules

### 1. 🛍️ Revenue Acceleration Layer (Shopify & CRM Enrichment)
* **Inventory-Aware Product Campaigns**: Real-time sync with Shopify product catalogs. Automatically triggers campaigns for "New Arrivals", "Trending", and "Back in Stock", while excluding out-of-stock inventory from ad spend.
* **Bi-directional CRM Enrichment**: Connects with HubSpot, Zoho, and native systems. Automatically logs touchpoints, content downloads, and email clicks.
* **Behavioral AI Lead Scoring**: Computes dynamic engagement scores (0–100) and categorizes leads into Hot, Warm, and Cold tiers, triggering high-value alerts for sales outreach.

### 2. 🌐 Omnichannel Performance & Attribution
* **Unified Cross-Channel Dashboard**: Aggregates KPIs across Email, Social, Paid, Organic, and SMS in a customizable modular layout.
* **Cross-Channel Attribution Graph**: Interactive visual touchpoint journey mapping with instant model comparison:
  * First-Click Model
  * Last-Click Model
  * Data-Driven AI-Weighted Multi-Touch Model
* **Conversational Analytics Assistant**: Natural language querying interface (e.g., *"Which channel drove the highest blended ROI last month?"*) returning charts, tables, and prescriptive summaries.

### 3. 🔍 Generative Engine Optimization (GEO) & Search Suite
* **Beyond Traditional SEO**: Distinguishes local business presence from modern Generative Engine Optimization.
* **AI Search Visibility Tracker**: Measures how frequently your brand and products are cited as canonical sources by ChatGPT, Perplexity, and Claude.
* **Structured Data & Citation Readiness**: Analyzes schema health, conversational query readiness, and content authoritativeness.

### 4. ⚡ Creative Generation & Email Suite
* **Short-Form Video Scripting**: Generates platform-tailored scripts (TikTok, Reels, Shorts) with hook-body-CTA structures, B-roll suggestions, and visual storyboards.
* **Email Campaign Builder**: Drag-and-drop template editor with AI subject line generator, spam risk scoring, and dynamic variable tokens (`{{first_name}}`, `{{last_purchased_item}}`).

---

## 🚀 Rapid Prototyping Methodology with Lovable

This application was engineered using **Lovable's AI-augmented full-stack workflow**, demonstrating how modern Product Managers can collapse product cycles from quarters into days:

1. **Design System Consistency**: Enforced semantic design tokens using Tailwind CSS and Radix UI/shadcn primitives without brittle hardcoded colors.
2. **Iterative Architectural Consolidation**: Streamlined overlapping sub-dashboards into a unified navigation hierarchy with progressive disclosure (tooltips, guided tours, and contextual metrics).
3. **High-Fidelity Mock Architecture**: Built production-shaped state management and hook structures (`useAnalytics`, `useCampaigns`, `useShopifyProducts`) that allow seamless zero-friction binding to live backend APIs.

---

## 💻 Tech Stack & Architecture

* **UI & Core Architecture**: React 18, TypeScript 5, Vite
* **Styling & Design Tokens**: Tailwind CSS v3, Radix UI Primitives, Lucide Icons, `shadcn/ui`
* **Data Visualization & Analytics**: Recharts, Canvas-based Attribution Graphs
* **Drag-and-Drop Workflows**: `@dnd-kit/core`, `@hello-pangea/dnd`
* **State & Query Patterns**: TanStack React Query, Custom Ergonomic Domain Hooks

---

## 🔮 Future Product Roadmap

- [ ] **Automated Autonomous Bid Allocation**: Connect AI-weighted attribution directly to Meta & Google Ads APIs to autonomously shift budget toward high-lift touchpoints.
- [ ] **Synthetic Audience Testing**: Pre-test email subject lines and TikTok hooks against simulated consumer personas prior to sending.
- [ ] **Real-Time Webhook Gateway**: Deep bi-directional synchronization with Klaviyo, ActiveCampaign, and Salesforce Marketing Cloud.

---

*Designed, architected, and prototyped by Jayamathan S*
