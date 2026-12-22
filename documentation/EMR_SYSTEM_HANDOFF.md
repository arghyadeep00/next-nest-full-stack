# Inspire EMR: System Overview and Rebuild Handoff

**Purpose:** Give the development team a working map of the existing EMR, its stakeholders, workflows, integrations and migration risks.

**Scope and confidence:** Prepared from the local repository and project discussions on 9 December 2026. This describes capabilities present in code or reported during the project; it is not proof that every feature is deployed, enabled or working in production. The working tree contains changes that may not match the live server. Confirm current production configuration, deployment versions, database schema, integration contracts and business rules before implementation. Never copy production secrets or patient information into this document or development environments.

**Rebuild expansion:** The new system must also support a theme-based, clinic-branded B2C experience. This is a proposed capability, not a claim about the existing EMR. The linked design site was inaccessible, but the supplied `InspirelyMD.zip` contains six bundled HTML prototypes. Their embedded source was inspected; a visual and interactive browser review remains outstanding. Prototype screens and sample behaviors are design proposals, not verified production functionality or approved clinical/payment rules.

## 1. Business context

Inspire operates a multi-clinic EMR connecting clinics, patients, prescribing providers, pharmacies, a lab partner and payment processing. Clinics manage patient records and prepare cases; providers review cases and issue prescriptions; clinics pay for approved medications and send orders to pharmacies. The application also handles lab requisitions, documents, reporting and financial administration.

Important boundary: OnlyScripts is an integration platform with multiple distinct dispensing pharmacies. An OnlyScripts vendor label alone is not enough to identify the pharmacy that fulfills an item.

## 2. Stakeholders and interfaces

| Stakeholder | Main responsibilities |
| --- | --- |
| Super Admin / Inspire operations | Manage clinics, providers, pharmacy and lab catalog/pricing, reports, reroutes and cancellation reviews. |
| Clinic owner, admin and staff | Manage patients, appointments, intake, provider connections, prescriptions, payments, orders, invoices, documents and settings. Staff access may vary by role. |
| Prescribing provider / physician | Onboard, maintain profile and licenses, connect with clinics, review cases, approve or modify prescriptions, choose refill/monitoring plans, request labs and review visits/payout information. |
| Patient | Complete intake, consent and other forms; receive treatment, prescriptions and lab requisitions. Card ownership and access depend on workflow. |
| Pharmacy and integration partners | Maintain catalogs, receive and fulfill prescriptions, return statuses, shipments and exceptions. |
| Lab partner / collection laboratory | Receive provider registration and HL7 orders; return requisitions and test results. |
| Finance and support | Reconcile payments, invoices, refunds, pharmacy costs, provider payouts and operational exceptions. |

Provider portal paths include `/provider`, `/instant-locums` and `/instant-locum`; they share a controller. Do not assume these are separate products without confirming business ownership.

## 3. Technology and deployment

- PHP 8.1+ and CodeIgniter 4; server-rendered PHP views with JavaScript and JSON endpoints.
- MySQL-compatible relational database; CodeIgniter models and services. Existing `.sql` files include migrations, catalog imports and production-specific corrections; they are not a single reliable canonical schema.
- Composer dependencies include Dompdf (PDF), Firebase PHP JWT and PhpSpreadsheet. PHPUnit is a development dependency. NMI Collect.js is referenced for card tokenization.
- Files, including uploads and generated documents, are stored on the application filesystem. Deployment artifacts include Docker configuration, while project conversations describe a SiteGround live environment. Confirm actual server topology, backups, cron and storage location.
- The application has session-based portal access, API-key middleware and JWT-related authentication. Map the actual filters and permission checks before reproducing them; do not assume a shared API key is sufficient authorization.
- Source entry points: `app/Config/Routes.php`, `app/Config/AdminRoutes.php`, `app/Services/`, `app/Controllers/`, `app/Views/` and `sql/`.

## 4. Functional areas

### Super Admin

- Clinic accounts, profile/status, access and revenue shares.
- Provider directory, profiles, licenses, clinic associations, cases and OnlyScripts registration/approval.
- Pharmacy vendor/sub-pharmacy activation, catalogs, synchronization, pricing rules and item overrides; lab catalog, vendor status and pricing.
- Financial dashboards, provider visit reporting, provider payouts, pharmacy billing and exports.
- Pharmacy rerouting: search eligible orders, review replacement products and quantities, preview price difference and execute the replacement workflow. Restrictions and actual deployment must be verified.
- Cancellation review: list clinic requests, review an order and perform supported administrative actions. A review request alone is not a pharmacy cancellation or refund.

### Clinic portal

- Dashboard, patient creation/search and profiles, demographics and addresses, medical history, charting/progress notes, documents and patient forms.
- Calendar, bookings and appointments; intake/case creation and provider assignment.
- Provider directory, connections, invitations, clinic staff, permissions and settings.
- Medication catalog selection and clinic-prepared medicines for provider review.
- Clinic and patient payment methods, payment quote and charge; invoices, revenue tracking and reports.
- Pharmacy Orders & Tracking, prescription PDF, send, status refresh, shipment tracking and cancellation-review requests.
- Lab test selection, order drafts, sending, order history, HL7 view and requisition PDF sync.

### Provider portal and patient forms

- Provider onboarding and OTP, profile, NPI and state licenses; clinic connection management, case inbox and review, visit/payout pages.
- Patient-facing intake, HIPAA, consent, agreement and weight-loss forms, with email/OTP flows where configured.
- Provider reviews medicines, quantities, SIG/directions, refills and monitoring; case approval generates approved prescription information. The current review UI uses a mandatory `No refill`, `3 months` or `6 months` selection, with legacy `1 month` compatibility in local changes. Confirm actual relationship between this plan and per-medication future refills before redesign.
- Provider case review also has lab-order entry points; check role permissions and deployed UI.

## 5. End-to-end pharmacy workflow

1. A clinic registers or selects a patient, maintains demographics/address, creates an intake/case and assigns a provider.
2. The clinic selects available pharmacy products and prepares medicine details. The patient completes required forms.
3. The provider reviews the case and prescription details, including clinical directions and refill/monitoring decisions. Approval must remain attributable to the provider and the original case.
4. The clinic selects approved medicines and a shipping destination. The system calculates medication and shipping amounts, displays a quote and charges the selected clinic or patient card.
5. On payment success, the system creates pharmacy order draft(s), invoice/financial records and events. Sending to the pharmacy is a separate action; `draft`/`order ready` is not evidence that the pharmacy received it.
6. The integration sends the appropriate products and prescriber, patient, shipping, quantity and SIG data to the correct pharmacy. The system records provider responses and external identifiers. Polling/webhooks update status and tracking where implemented.
7. Clinic support and Super Admin handle failures, cancellation requests, eligible reroutes, billing reconciliation and refunds. Verify the external pharmacy state before retrying, rerouting or cancelling to avoid duplicate fulfillment.

**Critical payment distinction:** Despite UI references to authorization, `PatientPaymentMethodService` invokes NMI `saleWithVault`. Verify actual NMI transaction type, capture/settlement state and refund/void rules; do not assume all payments are authorization holds. If NMI succeeds but internal record creation fails, reconcile the transaction before attempting another charge.

**Pricing and fulfillment rules to preserve and confirm:** Distinguish pharmacy acquisition/base cost, IBC clinic price, clinic charge and shipping; avoid exposing internal cost where not intended. Calculate shipping per actual dispensing pharmacy according to the agreed rules, not simply once per platform or per item. Review quantities against the product's actual billable unit: a 3 mL vial is not automatically quantity 3; capsule counts and bundles may have different units. SIG, days supply, bundle components and clinical substitution require provider review. Historic and already-sent orders must not be silently altered or re-sent.

## 6. Integrations inventory

| Integration | Purpose and code evidence | Handoff verification |
| --- | --- | --- |
| OnlyScripts | Pharmacy catalog, sub-pharmacies, provider registration, prescription submission and status; `OnlyScriptsGatewayService`, catalog and order services. | Confirm production API credentials/base URL, enabled sub-pharmacies, provider-to-clinic mappings, shipping, quantity/SIG requirements and status behavior. A provider's EMR login is not the same as a pharmacy registration. |
| LifeFile / Striker | Pharmacy fulfillment and status/webhook flows; `LifeFileGatewayService` and pharmacy order services. | Confirm account credentials, pharmacy identifiers, password expiration, cancellation support, formulary, quantities and callback configuration. |
| AutoPilotRx / Grand Ave | Catalog/orders and prescription status integration; `AutoPilotRxGatewayService`, `AutoPilotWebhookStatusService`, webhook routes. | Confirm live callback URL, signing/authentication, delivery retry and existing status reconciliation. |
| Greenwich / Vantroute | Greenwich pharmacy integration and Vantroute prescription gateway/webhook appear in code. | Confirm which integration handles each Greenwich product/order in production, status and duplicate-request semantics. |
| NMI | Card tokenization/customer vault, sale and refunds; `NmiPaymentGatewayService`, payment-method services and cancellation-review service. | Confirm merchant account, live vs sandbox, transaction/settlement semantics, refund permissions, reconciliation and PCI scope. Never expose secrets or raw card data. |
| Lab partner / LabCorp testing workflow | HL7 ORM order files and return requisition PDFs/results over FTPS; `LabFtpGatewayService`, `LabOrderService`. | Confirm partner endpoints and account, document naming and folder contracts, result mockups, acknowledgements and production readiness. |
| Email / SMTP | Intake, OTP and reporting notifications; email services and CodeIgniter configuration. | Confirm actual email provider, delivery configuration and templates; do not expose credentials. |
| NPI search | Provider search endpoint is present. | Verify actual upstream provider, credentials, availability and source of record. |
| IP information | `ActionLogService` references ipinfo.io for IP metadata. | Confirm production use, necessity and privacy implications. |

Presence in code does not establish a currently active contract, configured key, deployed version or successful end-to-end integration. Frontend libraries and other services should also be inventoried from deployed assets and network logs.

## 7. Lab workflow and current test

1. Manage provider data/registration and lab catalog; tests and panels have lab-provided codes. Preserve leading zeroes, e.g. `004515`, as strings.
2. Clinic/provider selects tests. The integration generates HL7 ORM with a separate order segment for each ordered test, including orderable panels. Provider identity and required demographic fields must match the lab contract.
3. Send the HL7 file over FTPS. The lab reported order files were acceptable and returned requisition PDFs.
4. Lab-directed folders: upload to `ORDERS/HL7 ORDER`; retrieve requisition PDFs from `ORDERS/PDF ORDER`. These are environment settings; verify exact paths, credentials and permissions for each environment.
5. Order `INS00028` was reported sent and its requisition PDF was retrieved after correcting the folder configuration. Verify the returned PDF against the correct order and provider.
6. Local code attempts requisition retrieval after sending and supports a manual `Sync PDF`. Scheduled automatic requisition sync has not been confirmed. Result file polling exists in code, but live scheduling, matching, UI display, notifications and mock-result end-to-end processing require verification with the lab.
7. The lab requested individual provider setup and multiple test orders before go-live, with mock results to follow. Confirm provider approval, one-provider-per-file workflow after initial batch, result delivery, acknowledgements, exceptions and sign-off with the lab.

## 8. Core data and audit requirements

Main domains include clinics and staff; patient demographics, addresses, history, documents and intake responses; providers, licenses and clinic connections; cases, approvals and prescription groups/items; pharmacy vendors, sub-pharmacies, products and prices; orders, item lines, status events and external identifiers; payment methods, gateway transactions, invoices, refunds and provider payouts; lab vendors, tests, orders, results and requisitions; action logs and configuration.

Migration must preserve stable IDs and links across clinic, patient, provider, case, prescription, order, payment and external vendor IDs. Retain historical prices, shipping, SIG, quantities/units, provider approvals, status changes and transaction references as snapshots. Do not infer a new approval or modify a completed order when migrating. Reconcile existing orders, refunds and external IDs with the gateways; use minimum-necessary de-identified data for development.

Known workflow risks reported during the project include previously approved medicines disappearing from a new intake/payment view, refill availability after a charge, duplicate pharmacy submissions, mismatched invoice totals versus NMI, wrong sub-pharmacy grouping, missing strengths and mL versus vial quantities. These reports are acceptance-test cases, not proof of current production defects or fixes.

## 9. Internal API and code map

The routes below are application endpoints, not third-party API contracts. Verify base paths, authentication, request/response schemas and permission boundaries from the deployed route configuration.

- Clinic cases: `api/clinic/case/` for list, details, intake, provider assignment and prepared medicines.
- Clinic pharmacy catalog: `api/clinic/pharmacy-catalog/`; pharmacy order: `api/clinic/pharmacy-order/` for timeline, prescription PDF, send, cancel and status refresh.
- Payment methods and quote/charge: `api/clinic/payment-method/`; clinic cards: `api/clinic/clinic-payment-method/`.
- Lab catalog and orders: `api/clinic/lab-catalog/` and `api/clinic/lab-order/`, including `draft`, `send`, `sync-requisition` and `poll-results`.
- Super Admin pricing, provider registration, reroute and cancellation review: `api/super-admin/` route group.
- Incoming webhooks include `/webhook/vantroute` and `/webhook/autopilotrx`; inspect `Routes.php` for the full set and actual prefix.
- Portal routes are in `AdminRoutes.php`; gateway implementation and field mapping live in the corresponding `app/Services/*GatewayService.php` files.

## 10. Rebuild acceptance and open decisions

Before launch, agree on a written workflow and run joint end-to-end tests covering:

- Role permissions, clinic isolation, provider identity, clinical audit history and patient consent.
- New intake with existing approved prescriptions; repeated authorizations/refills; no duplication or loss of previously approved medicines.
- Each pharmacy integration: provider registration, product availability by state, multiple pharmacies, SIG, accurate quantities, shipping and days supply, callbacks and tracking.
- NMI sale vs authorization, itemized charges, tax/shipping, split orders, retries, failure recovery, void/refund and statement reconciliation. Never retry an uncertain payment blindly.
- Cancellation request versus confirmed cancellation; sent versus unsent order; pharmacy acknowledgement and financial action must be distinct and auditable.
- Rerouting and bundles: clinically approved product equivalence, replacement quantities, destination eligibility, pricing difference, payer consent, prevention of duplicate fulfillment, refund/charge reconciliation.
- Lab onboarding, six-digit test codes, multiple tests and panels, actual requisition retrieval, result matching, clinician access and notifications, failure/retry and lab sign-off.
- Data migration, backup/restore, reconciliation against source system, permissions, security logging, secret rotation, monitoring, incident response and rollout/rollback.

Outstanding questions for business/partners: exact shipping rules and billing allocation; provider refill semantics and who may approve substitutions; payment/reversal policy; cancellation responsibilities by pharmacy; current partner contracts and live credentials; lab results format and delivery/scheduling; retention, access and compliance requirements. Obtain actual vendor specifications and validate with operational owners rather than assuming behavior from old code.

## 11. Source references

- Routes: `app/Config/Routes.php`, `app/Config/AdminRoutes.php`.
- Pharmacy: `app/Services/PharmacyCatalogService.php`, `PharmacyOrderService.php`, `PharmacyPricingService.php`, `PharmacyOrderRerouteService.php`, `PharmacyOrderCancellationReviewService.php` and vendor gateway services.
- Payments: `PatientPaymentMethodService.php`, `ClinicPaymentMethodService.php`, `NmiPaymentGatewayService.php`.
- Clinical: `PatientCaseService.php`, `ProviderWorkflowService.php`, `PhysicianRecordsService.php`, `app/Views/physician_records/form.php`.
- Lab: `LabOrderService.php`, `LabFtpGatewayService.php`, `LabCatalogService.php`, `app/Controllers/Apis/Clinics/LabOrderController.php`.
- Current database/import artifacts: `sql/` and root-level `.sql` files. Obtain a sanitized schema-only export from production for accurate migration design.

## 12. New Clinic-Branded B2C Platform

### Objective and users

Add a configurable consumer-facing portal that allows each clinic to promote its offerings online and guides customers into the existing clinical workflow. A patient/customer can discover offerings and begin a request; clinic staff manage the storefront and subsequent cases; licensed providers retain responsibility for clinical decisions; platform administrators control clinic onboarding, platform rules and integrations. Marketing claims, clinical services, provider approvals and pharmacy fulfillment remain distinct.

Whether B2C means a separate shared marketplace, individual clinic storefronts, or both requires product-owner confirmation. The initial proposal below prioritizes individual clinic-branded storefronts and does not assume a marketplace is approved.

### Tenant and theme management

- Platform admin creates/enables a clinic storefront, manages its publishing status, permitted modules and clinic administrators.
- Clinic admins configure branding: clinic name, approved logo, theme/template, colors, typography, contact details, business hours, policies and clinic-specific content. Use accessible, responsive templates with previews and draft/publish controls.
- Support clinic-specific URLs using a platform subdomain or custom domain; domain ownership verification, TLS, routing and operational ownership must be agreed before implementation.
- Separate all clinic-owned data, catalog visibility, prices, patients, staff and assets by tenant. Clinic staff cannot access other clinics' customers or orders merely by changing a URL.
- Separate marketing content from product/pricing and from clinical content. Restrict edits and retain audit history, versions and publishing approvals.

### Proposed B2C capabilities

- Public clinic pages: services, products/programs offered, eligible locations, contact details and clinic-controlled educational/marketing content, subject to review.
- Browsable/searchable catalog showing clinic-approved offerings, accurate package descriptions and customer-facing prices. Visibility must reflect clinic enablement, geography, product availability and the appropriate pricing policy; do not expose internal pharmacy cost.
- Customer account and authentication, profile, demographics, addresses, consent/privacy preferences and secure account recovery. Decide whether guest discovery is allowed and whether checkout requires registration.
- Request an offering, appointment or consultation; collect forms and medical history only through an appropriate secure workflow. No prescription-only item should be represented as guaranteed or dispensed solely from a storefront purchase.
- Patient dashboard to view intake progress, appointments, messages, approved treatment information, orders, tracking, invoices and documents as authorized. Lab access and result release must be defined with the clinical team.
- Payment and checkout only after defining who pays, when charges occur, provider review timing, cancellation/refund policy and use of the existing NMI gateway or another approved payment provider. A payment, provider approval and pharmacy acceptance must each have separate statuses.
- Clinic-side management for storefront settings, offerings, pricing, inbound requests, customer support and order follow-up, subject to appropriate roles. Platform reporting should distinguish traffic and leads from approved clinical cases and paid orders.
- Optional marketing capabilities such as promotions, coupon codes, analytics, email/SMS and SEO are requirements to validate, not confirmed integrations. Consent and policy requirements must be reviewed before enabling tracking or patient messaging.

### Proposed customer-to-fulfillment flow

1. Customer opens a clinic-branded storefront and views available offerings and pricing.
2. Customer selects a service/product request and, where needed, creates an account, supplies required information and completes consent/intake.
3. The system creates a case associated with the correct clinic and patient; staff review and route it to an appropriately licensed provider.
4. Provider independently approves, changes or declines treatment and documents directions, quantity, refills and monitoring. Show the customer an appropriate status without disclosing internal clinical or financial data.
5. At the agreed point in the workflow, display the final approved charges and shipping, obtain necessary customer confirmation and process payment using the selected payer and approved gateway.
6. Create pharmacy order(s) for the correct dispensing pharmacies, submit only eligible prescriptions and show verified order and shipping statuses. Separate orders, failed submissions and adjustments must be visible and reconcilable.
7. Deliver relevant documents and follow-up through authorized channels. Cancellation, refund, refill and lab-result experiences must reflect actual provider, pharmacy and payment states, not merely a customer request.

### Design alignment and validation

- Use the proposed design as the visual starting point only after the team obtains access and reviews all desktop/mobile screens, interactions and assets. No claim is made here that the current design supports the B2C flows above.
- Produce a screen inventory and map each mockup to a stakeholder, workflow, API, authorization rule and data source. Identify missing states for loading, errors, empty lists, clinical rejection, payment failure, pharmacy failure and accessibility.
- Establish shared design tokens, typography, navigation, reusable components, forms, tables, alerts and mobile behavior across Super Admin, clinic, provider and B2C surfaces; allow controlled clinic branding without breaking accessibility or functionality.
- Review B2C and clinical interfaces separately: a promotional storefront and a high-density operational portal need different layouts while sharing the same design system.
- Confirm responsive breakpoints, keyboard support, contrast, text scaling and assistive-technology behavior. Validate interactive prototypes with clinic staff, providers and patients before implementation.

### Additional data, integrations and safeguards

- Model clinic storefront, theme configuration, domains, published pages, customer identity, tenant membership, storefront offering, price version, request, consent and audit events. Link a B2C request to the clinical case and resulting transaction/order without duplicating records.
- Isolate payment details within the approved gateway/tokenization flow. Do not store raw card numbers or CVV; reconcile gateway transactions and prevent duplicate charges.
- Existing pharmacy, lab, email and NMI integrations described above are candidates for reuse, not guaranteed ready for B2C. Confirm partner contracts, B2C usage, callbacks and environments.
- Apply least-privilege roles, secure file access, encryption, audit trails, backups, retention policies, monitoring, tenant isolation and privacy/security review. Confirm consent, medical marketing, prescribing and jurisdiction requirements with qualified owners before launch.

### Decisions required before estimation

1. Is there a shared marketplace in addition to individual clinic storefronts, and can a customer belong to multiple clinics?
2. Which offerings are public, what can be purchased or requested, and which geographic restrictions apply?
3. Who sets customer-facing prices, shipping and promotions, and who receives funds?
4. Does the customer or clinic pay, and is payment taken before or after provider approval? What happens on decline or price change?
5. Which identity, communication and marketing integrations should be used, and what consent is required?
6. Can clinics customize templates freely or only select approved themes? Who approves content and domain publishing?
7. Which design screens are final, and can the team obtain access to the reference and source design files?
8. What is the phased launch scope, migration plan, operational ownership and acceptance criteria for each portal?

## 13. Supplied InspirelyMD Prototypes

The design package contains `index.html` and separate Admin, Clinic, Provider, B2C Flow and Paperwork HTML prototypes. They are bundled standalone demonstrations, with embedded sample data and simulated actions. Development must not treat sample identities, amounts, statuses or simulated callbacks as production contracts.

### Proposed screen inventory

| Prototype | Screens and concepts identified in embedded source | Implementation implications |
| --- | --- | --- |
| Admin | Platform home, clinics and onboarding, patients, provider/group views, programs/catalog and pricing, pharmacy routing rules, lab panels/orders, forms/consents, screening rules, billing ledger and reconciliation, statements/payouts. | Define platform-wide versus clinic-scoped access; routing and screening changes require versioning, review and audit. Prototype analytics and AI-related labels are proposals, not confirmed existing capabilities. |
| Clinic | Dashboard, patient records and case progress, provider visits, orders/statuses, labs, revenue, settings and processor integrations; storefront-related metrics. | Build role-specific work queues, patient and order detail screens, status filters and exception handling. Confirm storefront and payment-processor ownership. |
| Provider | Provider onboarding/profile, state licenses and clinics, provider work and case review, patient information requests and provider decisions. | Preserve provider identity, clinical review and approval, signature and scope of access. Validate all medical decision workflows with providers. |
| B2C flow | Program discovery, state and eligibility questions, height/weight, account creation, consent, health history, checkout, orders and tracking, price-change confirmation, progress, messaging, account, refill check-in and video-visit booking. | Connect each step to tenant, consent, case, payment and fulfillment services; eligibility screening cannot be treated as a prescription approval. Confirm video, messaging and result-release services and operational ownership. |
| Paperwork | Welcome, text verification, demographic confirmation, agreements, intake questions, answer review and completion; sample lab-report upload. | Define secure links, OTP expiry, consent versions, file validation and access controls, resume behavior and provider access. |

### Design observations and differences to resolve

- The embedded markup indicates light backgrounds, left-hand role navigation, dense operational tables, status indicators, and IBM Plex font references. These are source-level observations, not a completed visual, mobile or accessibility review.
- The B2C prototype describes a card being authorized first, not charged until pharmacy acceptance, with release on decline and an explicit customer price-change decision. Current local payment code uses an NMI sale in the clinic authorization path. Decide the exact transaction and fulfillment policy with finance, the gateway and pharmacy partners before implementing or presenting these statements to users.
- Prototype order tracking includes review, additional information or visits, approval, pharmacy, shipment and delivery. Define which partner event or internal action drives each status, how failures and delays surface, and which statuses are visible to each role.
- Refill check-ins, secure care-team messaging, progress tracking, appointments/video booking, screening rules, storefront analytics, clinic wallet/credits and additional processor features appear in prototype source. Their backend, integrations, clinical safety and business scope must be independently specified and verified; do not assume they exist today.
- The prototype's individual workflow screens need a full review of responsive layout, keyboard operation, contrast, error and empty states, clinician authority, tenant isolation and whether patients can safely access sensitive information.
- The proposed shared design system should reconcile these five role experiences while allowing clinic theme customization. Obtain design source files, assets, component definitions and approved desktop/mobile mockups from the design team.

### Prototype acceptance checklist

1. Walk through all five prototypes with Mani, clinic staff and providers; capture approved screens, missing screens and workflow differences.
2. Create a traceability matrix from every action to its role, permission, data, backend API, integration, success/error states and audit event.
3. Confirm the B2C payment/approval/refund sequence, clinic branding and domain policy before development estimates or implementation.
4. Validate supported clinical states, refill logic, pharmacy mapping and failure handling against real partner contracts using de-identified test data.
5. Review visual consistency, mobile layouts and accessibility in a functioning browser; this handoff is based on source inspection and does not certify the prototypes' appearance or behavior.

## 14. B2C Storefront Reference: InspirelyMD

The product owner identified https://inspirelymd.com/ as the reference for the consumer-facing B2C site. Its public homepage was reviewed on 9 December 2026 through its accessible page content; the visual layout and all destination flows have not been fully tested. The website is a reference for structure and experience, not permission to copy its content, branding, images, testimonials or claims into every clinic storefront.

### Public site structure

The reference offers navigation into weight loss, longevity/peptides, hormones, sexual health, hair/skin care, labs and pricing, with a prominent treatment-discovery action. It includes service-category entry points, a simple health-assessment / provider-review / pharmacy-fulfillment explanation, patient education, frequently asked questions, support contacts, privacy and legal links. Reference: https://inspirelymd.com/.

### Required platform experience

- Provide a public, clinic-branded website in addition to the authenticated B2C patient portal. Each participating clinic can promote its own approved services and guide visitors toward an assessment, consultation, lab request or other approved action.
- Support configurable homepage sections, treatment-category and program pages, prices, treatment-discovery entry points, how-it-works content, FAQs, clinic contact/support information and legal/policy pages. Clinics should be able to enable only the categories, products and locations they are authorized to offer.
- Connect published offerings and prices to versioned, clinic-specific catalog records and eligibility rules. The public price must state what it includes and any applicable consultation, subscription and shipping charges as approved by the business; never expose internal pharmacy cost.
- From a public call to action, carry the clinic and selected program into the secure account, assessment and consent flow; preserve progress and return users to the appropriate next step. The clinical provider retains the decision to prescribe, and fulfillment occurs only if appropriate and accepted.
- Give clinic administrators controlled theme and content configuration, media uploads, preview, draft and publish/rollback. Platform controls should enforce permitted templates, required disclosures, brand/clinical review and audit history.
- Support responsive browsing, clear accessibility, search-engine indexing for appropriate public pages, and measured conversion from a public landing page to a clinical request. Keep health information and identifiers out of public URLs, analytics events and third-party marketing tools unless specifically authorized and properly governed.
- Separate public marketing pages, authenticated patient experience and clinic/provider/admin workspaces in the architecture; they may share identity, tenant configuration, design tokens and backend services without sharing inappropriate permissions.

### Reference claims and decisions

The reference contains statements about coverage, provider availability, certifications, payment methods, refunds, shipping and clinical services. These are website claims, not verified capabilities of every clinic or rules for the new system. Each clinic's published claims, patient testimonials, images, medication disclosures and legal text require authorization and appropriate review; do not copy them by default.

Confirm whether the platform will operate an InspirelyMD-wide public site as well as separate white-label clinic sites, who owns domains and content, how a clinic is selected, which journeys are self-service and whether the current site must be migrated or integrated. Validate the B2C checkout and delayed-charge model against the actual payment gateway and pharmacy agreements.
