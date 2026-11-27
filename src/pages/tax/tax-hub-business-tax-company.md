---
layout: ../../layouts/Documentation.astro
title: Company Corporation Tax
permalink: /tax/tax-hub-business-tax-company
---

**Status: Application Pending**

Use **Business Tax** to understand the company's Corporation Tax position and prepare its Company Tax
Return. Planning figures update as the underlying transactions and order book change. A return uses a
fixed, reviewed accounting period and exact retained documents.

> Corporation Tax filing will remain unavailable until Trade Control has completed HMRC's software
> recognition process and the production service has been enabled.

## Before you begin

The initial filing journey supports the Corporation Tax circumstances described in this guide for an
ordinary UK private company. Before starting:

- complete and review the accounting year;
- resolve any Equity Bridge or accounts-validation failure;
- file the corresponding statutory accounts and wait for Companies House acceptance;
- confirm the company's Corporation Tax reporting profile, UTR and accounting period;
- review the applicable Corporation Tax rates and whether they are confirmed rather than provisional;
- review associated-company information and any filing values that cannot be derived safely from
  transactions; and
- make sure the authorised person who will approve and submit the return is signed in.

The Company Tax Return does not pay the tax. Corporation Tax payments remain separate transactions.

## Understand the Corporation Tax workspace

Open **Tax Hub**, choose **Business Tax**, then select the relevant financial year. The workspace has
four sections:

- **Overview** — tax due, paid and the running balance from the live Cash Statement;
- **Calculation** — the transaction-derived Corporation Tax calculation;
- **Losses and adjustments** — losses and reviewed filing inputs; and
- **File return** — the controlled preparation, approval and submission journey.

The financial-year and period selectors control planning views. A prepared return remains bound to
its fixed accounting period and does not change when the monthly planning filter changes.

<div style="max-width: 1200px; margin: 1rem 0;">
  <img
    src="/images/tax-hub/corporation-tax-overview.png"
    alt="Corporation Tax Overview with planning figures and the filing warning."
    style="width: 100%; height: auto; display: block; border-radius: 8px;"
  />
</div>

## Review the calculation

Open **Calculation** for the filing year. Review the accounting profit before tax, depreciation
add-back, relevant distributions, taxable total profits, augmented profits, marginal relief and
Corporation Tax payable.

Relevant distributions can affect augmented profits and marginal relief without being taxed again as
trading profit. If the result is unexpected, correct the transactions, Category Tree or reviewed
inputs before preparing a return. Do not use a filing adjustment to conceal an accounting defect.

<div style="max-width: 1200px; margin: 1rem 0;">
  <img
    src="/images/tax-hub/corporation-tax-calculation.png"
    alt="Calculation for the filing year, including the marginal-relief result where applicable."
    style="width: 100%; height: auto; display: block; border-radius: 8px;"
  />
</div>

## Review losses and adjustments

Open **Losses and adjustments**. Check losses brought forward, losses used and the closing balance.
The filing journey also asks an authorised user to review values that cannot be inferred safely from
ordinary transactions, including add-backs, deductions, capital allowances, chargeable gains, other
reliefs and associated-company facts.

<div style="max-width: 1200px; margin: 1rem 0;">
  <img
    src="/images/tax-hub/corporation-tax-losses-adjustments.png"
    alt="Losses and adjustments for the selected year."
    style="width: 100%; height: auto; display: block; border-radius: 8px;"
  />
</div>

## Start with accepted company accounts

Open **File return**. Trade Control lists the accepted Companies House accounts that can anchor the
return. Select the correct accounting period and begin the journey.

Starting the journey does not contact HMRC. Trade Control retains the exact full accounts accepted by
Companies House and records their SHA-256 fingerprints. It then recalculates the accounting and tax
figures from the current Trade Control transactions.

<div style="max-width: 1200px; margin: 1rem 0;">
  <img
    src="/images/tax-hub/corporation-tax-file-return-start.png"
    alt="File Return before accepted accounts are selected."
    style="width: 100%; height: auto; display: block; border-radius: 8px;"
  />
</div>

<div style="max-width: 1200px; margin: 1rem 0;">
  <img
    src="/images/tax-hub/corporation-tax-accounts-selected.png"
    alt="Selected accepted accounts, accounting period and document fingerprints."
    style="width: 100%; height: auto; display: block; border-radius: 8px;"
  />
</div>

## Reconcile the current calculation

The accounting profit before tax and Corporation Tax charge calculated from current transactions must
agree with the accepted accounts snapshot. A difference stops the filing journey.

If the figures do not agree, do not override the gate. Determine whether the current transactions are
wrong or whether the accepted accounts require a formal amended-accounts process. The accepted
accounts are not rebuilt silently from a changed current dataset.

<div style="max-width: 1200px; margin: 1rem 0;">
  <img
    src="/images/tax-hub/corporation-tax-reconciliation.png"
    alt="Reconciled accepted accounts and current calculation."
    style="width: 100%; height: auto; display: block; border-radius: 8px;"
  />
</div>

## Review the filing inputs

Check every reviewed filing input and its evidence. Save the review only when the values describe the
selected company and accounting period. A later change invalidates the prepared return and requires a
new review and preparation.

<div style="max-width: 1200px; margin: 1rem 0;">
  <img
    src="/images/tax-hub/corporation-tax-reviewed-inputs.png"
    alt="Reviewed add-backs, deductions, allowances, losses and associated-company facts."
    style="width: 100%; height: auto; display: block; border-radius: 8px;"
  />
</div>

## Prepare and review the exact return

Enter the declarant name and declaration date, then choose **Prepare document preview**. Preparation creates
review copies; it does not approve the return or contact HMRC.

Trade Control retains and fingerprints three exact documents:

- the accepted full accounts;
- the Corporation Tax computation; and
- the CT600 service document.

Open each document and review it before approval. The displayed SHA-256 values identify the exact
documents that approval will bind.

<div style="max-width: 1200px; margin: 1rem 0;">
  <img
    src="/images/tax-hub/corporation-tax-preview-documents.png"
    alt="Prepared accounts, computation and CT600 documents with their SHA-256 values and View actions."
    style="width: 100%; height: auto; display: block; border-radius: 8px;"
  />
</div>

## Make the declaration and approve

Read the legal declaration for the exact return. Select its confirmation and choose **Approve exact
return — does not submit**.

Approval is attributable to the signed-in user and makes the reviewed preparation immutable. It does
not transmit anything to HMRC. If the source transactions or reviewed inputs change, prepare and
approve a new return rather than altering the approved evidence.

## Submit the approved return once

Submission is a separate action. Check the company, accounting period and approved document
fingerprints, complete the submission confirmation and submit the approved return once.

After approval, the page shows the immutable approval evidence and makes it explicit that the return
has not yet been submitted to HMRC. This is the boundary at which the separately confirmed submission
action becomes available.

<div style="max-width: 1200px; margin: 1rem 0;">
  <img
    src="/images/tax-hub/corporation-tax-approved-not-submitted.png"
    alt="Approved evidence and the controlled submission panel before sending."
    style="width: 100%; height: auto; display: block; border-radius: 8px;"
  />
</div>

After sending begins, do not submit another return because the browser was closed, the connection was
interrupted or HMRC's outcome is delayed. Trade Control creates one durable submission conversation
for the accounting period and continues eligible processing independently of the browser.

## Track the outcome

HMRC may acknowledge receipt before it reaches a final business outcome. **Received** means that the
return is still being processed; it is not the same as acceptance. The Tax Hub dashboard and the File
Return journey show the durable status. You may close the page and return later.

Use **Refresh status** to read the latest retained state. It does not create or resend a return.

<div style="max-width: 1200px; margin: 1rem 0;">
  <img
    src="/images/tax-hub/corporation-tax-received.png"
    alt="Received or awaiting-outcome state."
    style="width: 100%; height: auto; display: block; border-radius: 8px;"
  />
</div>

<div style="max-width: 1200px; margin: 1rem 0;">
  <img
    src="/images/tax-hub/corporation-tax-dashboard-status.png"
    alt="Tax Hub dashboard showing the Corporation Tax journey status."
    style="width: 100%; height: auto; display: block; border-radius: 8px;"
  />
</div>

## Accepted, rejected and uncertain outcomes

For an **Accepted** return, download the retained receipt and keep it with the company records. Expand
**Submission details** to see the transaction, support and digest references.

For a **Rejected** return, download the response and review the findings. The approved return remains
immutable; correct the underlying issue and follow the supported replacement procedure rather than
trying to resend the same conversation.

For **Send outcome uncertain** or **Support required**, do not submit again. Continue the existing
conversation using the recovery action shown, or contact support and quote the displayed support
reference.

<div style="max-width: 1200px; margin: 1rem 0;">
  <img
    src="/images/tax-hub/corporation-tax-accepted-receipt.png"
    alt="Accepted outcome with Download receipt."
    style="width: 100%; height: auto; display: block; border-radius: 8px;"
  />
</div>

## Diagnostics

Managers and Administrators can open **Diagnostics** from the Corporation Tax header. It exposes the
technical mapping evidence used to investigate a calculation or preparation problem. It is not the
filing review and is hidden from the normal journey by default.

If support asks for diagnostic information, provide the displayed support reference and requested
non-secret details. Never copy a Government Gateway password into a support request.

<div style="max-width: 1200px; margin: 1rem 0;">
  <img
    src="/images/tax-hub/corporation-tax-diagnostics.png"
    alt="Manager or Administrator Diagnostics view."
    style="width: 100%; height: auto; display: block; border-radius: 8px;"
  />
</div>

## Supported filing scope

The first supported Company Tax Return profile is deliberately narrow. The interface fails closed for
unsupported supplementary pages, specialist regimes, unconfirmed tax rates and filing conditions
outside that profile. Do not bypass a filing gate with an unreviewed adjustment or manual document
change. Seek professional advice where the company's tax affairs fall outside the supported scope.
