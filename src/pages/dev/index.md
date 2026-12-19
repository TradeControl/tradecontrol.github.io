---
layout: ../../layouts/Documentation.astro
title: Developments
permalink: dev/index
---

Trade Control is replacing its functional Accounts and MIS prototypes with a production web platform. The prototypes remain in active private use and provide the accounting and operational model for the new implementation, but they are not commercially delivered products.

Last reviewed 19 December 2026.

## The prototype foundation

The original Accounts and MIS applications demonstrate the complete Trade Control model in working software. They are used by a small group of businesses and have supplied the practical foundation for the replacement programme.

Their source is retained in the archived [Office prototype](https://github.com/TradeControl/office) and the archive within [SQLNode](https://github.com/TradeControl/sqlnode). These repositories preserve the proven behaviour and design history; they are not the intended commercial delivery platform.

## Release 1 — Accounts Mode

[TradeControl Web](https://github.com/TradeControl/tradecontrol.web) is the production successor to the working prototypes. It carries their established accounting model into an ASP.NET Core web application with clearer workflows, stronger evidence boundaries and deployment suitable for a supported service. Accounts Mode deliberately exposes the accounting part of the underlying triadic model, enabling a focused first release while preserving the Project and Object foundations required by MIS Mode.

### Implemented product capabilities

- The core Accounts Mode web interface and Invoice Register.
- Financial statements, balance-sheet validation and the Equity Bridge.
- Subject debtor, creditor and aged-balance reporting.
- The Tax Hub workspace and its accounting-source review facilities.
- The VAT preparation, approval and submission journey, technically validated against HMRC's sandbox services.
- The [Companies House accounts journey](/tax/tax-hub-companies-house) for unaudited, filleted FRS 105 micro-entity accounts, including accounting-evidence review, exact-document preparation, approval, controlled submission and status continuation.
- The [Company Corporation Tax journey](/tax/tax-hub-business-tax-company/) for the supported ordinary FRS 105 micro-entity profile, including transaction-derived calculation, exact accounts and computation documents, declaration, immutable approval, controlled submission, recovery and durable outcome evidence.
- [Category Tree change control](/cash/categories/change-control), preserving the classifications used by statutory submissions while allowing the live tree to evolve through reviewed successor versions.
- Managed-sandbox administration for verified database capacity changes from Basic to S2, internal shadow-cost evidence, recovery confidence and durable support requests.

### Work continuing toward first release

- HMRC recognition and production-access decisions for the supported VAT and Corporation Tax services.
- Production activation and operational completion for the supported authority services.
- Commissioning the customer service from the reviewed production-shaped multi-tenant foundation.
- Subscription, tenant-lifecycle, operator-service and commercial-accounting interfaces for managed hosting.
- Production commissioning, administration, monitoring, recovery and support procedures.
- Final product documentation and release acceptance.

Self Assessment remains under consideration for the first release. Its inclusion will be decided against the remaining launch workload rather than presented here as either committed or excluded.

Companies House has approved the software for the accounts type developed to date and supplied the protected live package reference. The complete filing and revised-accounts journeys have been exercised in the official test environment. Controlled production use is now available independently of the pending HMRC recognition work.

The VAT workflow is technically implemented and tested, and its production-recognition request is awaiting HMRC's response. The Corporation Tax workflow has completed local validation, HMRC test-service validation, External Test Service testing and comprehensive product testing; its recognition process is also awaiting HMRC's response. Neither implementation completion nor an application-pending status claims HMRC recognition, compatible-software listing or production activation.

## Production delivery

Release 1 is complete only when the implemented Accounts Mode capabilities can be operated as a secure, supportable service. The integration deployment now exercises production-shaped multi-tenant isolation, protected evidence and authority workflows. It remains an assurance environment rather than the customer production service.

The production programme therefore includes:

- tenant-specific identity, data, evidence, credential and storage boundaries;
- subscription, tenant-lifecycle and operator-service controls;
- controlled authority configuration and live activation;
- backup, recovery, audit and operational support;
- deployment and upgrade procedures; and
- a clear boundary for independent operation of the free software.

The [deployment documentation](/deployment/hosting-overview) distinguishes the proved sandbox topology from the managed service and commercial controls still to be implemented. It also explains the current boundary for organisations that choose to build and operate the source independently.

## Release 2 — MIS Mode

MIS Mode will replace the working prototype rather than invent a separate management system. It will bring the prototype's operational capabilities into the same production web platform after the Accounts Mode foundation is established.

Its defining capability is the **Company Statement**: a continuous, transaction-grained balance sheet used for planning and costing. Instead of reconstructing the company at reporting intervals, it expresses the financial state produced by individual completed and projected transactions. Projects can therefore be evaluated as changes to the state of the whole business, including cash flow, tax, obligations, reserves and feasibility constraints.

The Company Statement and its planning mechanics already exist and operate in the prototype. Their engineering basis is described in [Applied Production Theory: A Transaction-Grained Framework for Real Firms](https://github.com/iamonnox/papers/blob/main/APT/apt.md).

The planned scope includes:

- the Company Statement and transaction-grained planning and costing;
- Admin Manager adapters and controlled business configuration;
- multi-level Object structures and bills of materials;
- sales, works and purchase Project workflows;
- document management; and
- the management-information views built from the shared polarity-based accounting model.

Detailed sequencing will be set after the first-release deployment workload is understood.

## Longer-term development

Later work may extend the Business Entity node with:

- the [Supply Chain Network](https://github.com/TradeControl/network);
- the [Commercial Crypto Wallet](https://github.com/TradeControl/bitcoin); and
- integration of Trade Control's manufacturing systems.

These are programme directions, not commitments for the first commercial release.

Trade Control owns the intellectual property in functioning Material Requirements Planning (MRP) and Manufacturing Execution System (MES) software developed in, and used within, a live production environment. That source is not currently released as open-source code. The manufacturing programme therefore concerns the controlled integration or reimplementation of existing working software, not the future acquisition of manufacturing knowledge.

## Licence

Trade Control Documentation by Trade Control Ltd is licenced under a [Creative Commons Attribution-ShareAlike 4.0 International License](http://creativecommons.org/licenses/by-sa/4.0/).

![Creative Commons](https://i.creativecommons.org/l/by-sa/4.0/88x31.png)

