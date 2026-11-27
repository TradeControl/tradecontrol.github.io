---
layout: ../../layouts/Documentation.astro
title: Tax Hub Filing and Connections
permalink: /tax/tax-hub-filing-connections
---

## Current availability

The VAT workspace provides the implemented HMRC connection, obligations, review, submission, reconciliation and filing-history journey described in [Tax Hub VAT](/tax/tax-hub-vat).

The Companies House connection supports unaudited filleted FRS 105 micro-entity accounts. The filing journey starts from the completed accounting year and continues through review, approval, submission and status enquiry.

The implemented Companies House journey includes:

- review of the exact prepared accounts document;
- attributable declaration and approval;
- one controlled filing transmission;
- gateway acknowledgement kept separate from acceptance;
- explicit status enquiry for the retained conversation; and
- restart-safe duplicate-filing prevention.

Reopen the same company and accounting period to continue an existing filing. See [Companies House accounts filing](/tax/tax-hub-companies-house) for the complete procedure.

The Corporation Tax journey is implemented through calculation review, exact-document preparation,
approval, controlled submission and durable outcome retrieval. Its software-recognition status is
**Application Pending**, and production filing remains disabled. Accepted Companies House accounts
are a prerequisite for the supported Company Tax Return, but acceptance by Companies House does not
imply acceptance by HMRC.

