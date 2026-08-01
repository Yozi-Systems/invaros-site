# InvarOS Public Website (`invaros-public-site`)

## 1. What is this repository?
**Component Name:** InvarOS Public Website (`invaros-public-site`)  
**Owner:** Yozi Systems Product Marketing & Web Development  
**Scope:** Astro v4 static marketing and public documentation site for the InvarOS platform, hosted at `invaros.yozi.systems`.

## 2. What problem does it solve?
Serves as the public web gateway and documentation portal for InvarOS infrastructure governance for AI, open Topology Bill of Materials (TBoM) standards, platform concepts, architecture, and public soft launch information.

## 3. How is it built and tested?
- **Prerequisites:** Node.js v18+, npm
- **Build & Test Commands:**
  ```bash
  npm install
  npm run build    # Generates static output in dist/
  npm run preview  # Local preview server
  ```

## 4. Where is the canonical institutional documentation?
Institutional marketing strategy, site audits, and product documentation reside in central `yozi-docs`:
- 📍 **Web Publication Audits:** [`yozi-docs/commercial/audits/INVAROS_WEBSITE_PUBLICATION_AUDIT_2026-07-14.md`](file:///home/yozi/yozi-docs/commercial/audits/INVAROS_WEBSITE_PUBLICATION_AUDIT_2026-07-14.md)
- 📍 **Public Site Strategy & Content:** [`yozi-docs/website/`](file:///home/yozi/yozi-docs/website/)
- 📍 **Product Vision:** [`yozi-docs/products/invaros/`](file:///home/yozi/yozi-docs/products/invaros/)

## 5. Which repositories does it depend on?
- **Upstream Dependencies:** [`invaros-tbom-spec`](file:///home/yozi/invaros-tbom-spec), [`invaros-runtime`](file:///home/yozi/invaros-runtime)
- **Downstream Consumers:** Public enterprise customers, AI developers, web visitors

## 6. Where should new documentation for this repository be placed?
- **Repository-Local Technical Documentation (`docs/` or `README.md`):** Astro component guides, deployment workflows, and site configuration instructions.
- **Central Institutional Documentation (`yozi-docs/`):** Strategic marketing decisions, website publication audits, and product messaging specs (`yozi-docs/website/`).
