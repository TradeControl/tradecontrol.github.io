---
layout: ../../../layouts/Documentation.astro
title: Category Tree — Change Control
permalink: /cash/categories/change-control
---

The Category Tree is a living classification: it can evolve as the business changes, while preserving the exact structure used for statutory reporting in the past.

## Index

- [Why the tree is versioned](#why-the-tree-is-versioned)
- [Understand the four states](#understand-the-four-states)
- [Know when a Published version should be sealed](#know-when-a-published-version-should-be-sealed)
- [Create and edit a successor Draft](#create-and-edit-a-successor-draft)
- [Validate, review and publish](#validate-review-and-publish)
- [What happens after a statutory submission](#what-happens-after-a-statutory-submission)
- [Reconstruct a Cash Statement](#reconstruct-a-cash-statement)
- [Practical rules](#practical-rules)

## Why the tree is versioned

Changing a Category, a Total, a root, or a Cash Code mapping can change the interpretation of transactions that already exist. Trade Control therefore keeps the operational tree simple while retaining an evidence trail:

- ordinary statements use one active version by default;
- a Draft is an isolated proposal and does not affect those statements;
- publication makes a Draft the new active tree in one controlled operation; and
- a tree used by a statutory submission becomes immutable and reproducible.

Versioning applies to Categories, Total relationships, Cash Code-to-Category mappings, and the Profit and VAT roots. Cash Codes themselves remain persistent operational identities. Cash Expressions remain user-managed reporting formulas and are checked by their parser against the selected tree.

## Understand the four states

| Status | Operational effect | Can it be edited? |
| --- | --- | --- |
| Draft | A proposed successor. Ordinary statements continue to use the active version. | Yes |
| Published | The live version used by ordinary statements and unsubmitted calculations. | Yes, until sealed or temporarily submission-locked |
| Submitted | The live version has supported a statutory submission. | No |
| Archived | A superseded historical version retained for reconstruction and evidence. | No |

There is always one active version. It is either Published or Submitted. Several Drafts may be proposed, but simply opening or editing a Draft never activates it.

<div style="max-width: 1800px; margin: 1rem 0; text-align: left;">
  <img src="/images/category-tree/change-control/category-tree-submitted-cv1.png"
       alt="A Submitted Category Tree displayed read-only with the version workspace open"
       style="width: 100%; height: auto; display: block; border-radius: 8px;" />
</div>

## Know when a Published version should be sealed

The filing cadence sets the intended upper limit for an editable Published version:

- a non-VAT-registered micro-entity should normally seal its active version no later than its annual accounts filing; and
- a VAT-registered or MTD business should normally seal its active version no later than the applicable reporting quarter.

The authorised VAT, accounts or tax filing workflow performs the seal. Time passing does not submit, archive or publish a Category Tree, and Trade Control never changes lifecycle state merely because a date has arrived. An unchanged Submitted version can remain active and support later filings; a new Published lifespan begins only when an authorised user deliberately publishes a successor Draft.

## Create and edit a successor Draft

When the active version is Submitted, select the **Category Tree** root or choose **Versions**, then select **Create successor Draft**. The new Draft is a complete clone of the active version: it evolves the reviewed tree rather than replacing it with an empty structure.

<div style="max-width: 1800px; margin: 1rem 0; text-align: left;">
  <img src="/images/category-tree/change-control/category-tree-create-successor-draft.png"
       alt="Creating a successor Draft from the active Category Tree version"
       style="width: 100%; height: auto; display: block; border-radius: 8px;" />
</div>

Give the proposal a meaningful description and notes. Its proposed effective-from date is confirmed at publication. The predecessor's effective-to date is maintained automatically.

Open the Draft and make the required changes using the normal Category Tree tools. For example, a business can introduce an **Indirect Costs** classification and move existing categories beneath it without changing the live statements during review.

<div style="max-width: 1800px; margin: 1rem 0; text-align: left;">
  <img src="/images/category-tree/change-control/category-tree-create-indirect-costs.png"
       alt="A Draft Category Tree with a new Indirect Costs classification"
       style="width: 100%; height: auto; display: block; border-radius: 8px;" />
</div>

Cash Codes are created in the active Published tree, where the application can enforce an immediate valid Category mapping. A Draft can change the mapping of existing Cash Codes, but it cannot create an operational Cash Code that ordinary transactions cannot yet use.

## Validate, review and publish

Before publication, validate the Draft from the version workspace. Validation checks the graph, roots, Category types and Cash Code mappings, then records canonical evidence for the proposed content.

<div style="max-width: 1800px; margin: 1rem 0; text-align: left;">
  <img src="/images/category-tree/change-control/category-tree-active-successor-validated.png"
       alt="A validated successor Draft in the Category Tree version workspace"
       style="width: 100%; height: auto; display: block; border-radius: 8px;" />
</div>

Use **Review changes against recorded baseline** to inspect what changed from the predecessor. The comparison is the review boundary: it distinguishes deliberate evolution from an accidental edit.

<div style="max-width: 1800px; margin: 1rem 0; text-align: left;">
  <img src="/images/category-tree/change-control/category-tree-review-changes.png"
       alt="Reviewing Category Tree changes against the recorded predecessor"
       style="width: 100%; height: auto; display: block; border-radius: 8px;" />
</div>

Publishing is a controlled cutover. Confirm the inclusive effective-from date and the change note. Trade Control then archives the predecessor, closes its effective interval on the preceding day, activates the successor and opens the successor interval in one operation.

<div style="max-width: 1800px; margin: 1rem 0; text-align: left;">
  <img src="/images/category-tree/change-control/category-tree-publish-confirmation.png"
       alt="Confirming publication and the effective date of a Category Tree Draft"
       style="width: 100%; height: auto; display: block; border-radius: 8px;" />
</div>

After publication, ordinary statements use the successor automatically. The version banner makes that operational boundary visible.

<div style="max-width: 1800px; margin: 1rem 0; text-align: left;">
  <img src="/images/category-tree/change-control/category-tree-published-cv4.png"
       alt="The successor Category Tree shown as the live Published version"
       style="width: 100%; height: auto; display: block; border-radius: 8px;" />
</div>

## What happens after a statutory submission

A Published tree remains editable until a statutory process relies upon it. During preparation and dispatch, a temporary submission lock prevents the tree changing underneath the evidence being approved. A recoverable failure releases that lock; an uncertain authority outcome retains it until the outcome is reconciled.

Once a submission succeeds, the statutory seal records the Category Version identifier and its canonical SHA-256 evidence. The Published version becomes Submitted and read-only. Later publication of a successor archives it, but does not change its sealed content or invalidate the historical submission.

The filing journey reports the change-control consequence when acceptance is recorded, and the Category Tree banner then identifies the live version as **Submitted**. This makes the transition visible instead of leaving users to discover the new read-only state when they next attempt an edit.

<div style="max-width: 1800px; margin: 1rem 0; text-align: left;">
  <img src="/images/category-tree/change-control/category-tree-submitted-after-acceptance.png"
       alt="The live Category Tree shown as Submitted and read-only after statutory acceptance"
       style="width: 100%; height: auto; display: block; border-radius: 8px;" />
</div>

This is why a user cannot silently rewrite the classification behind filed VAT returns or company accounts.

## Reconstruct a Cash Statement

Most Cash Statements should use the active version, so the version selector is collapsed by default. Expand **Category Tree version** only when reconstructing or comparing a historical period. Drafts are never offered for ordinary statement generation.

<div style="max-width: 1800px; margin: 1rem 0; text-align: left;">
  <img src="/images/category-tree/change-control/cash-statement-category-version-selector.png"
       alt="Selecting a historical Category Tree version for a Cash Statement"
       style="width: 100%; height: auto; display: block; border-radius: 8px;" />
</div>

The Settings sheet records the selected and active version descriptions, statuses, effective intervals and canonical evidence.

<div style="max-width: 1800px; margin: 1rem 0; text-align: left;">
  <img src="/images/category-tree/change-control/cash-statement-category-version-settings.png"
       alt="Category Tree version evidence on the Cash Statement Settings sheet"
       style="width: 100%; height: auto; display: block; border-radius: 8px;" />
</div>

A light-orange period header warns when the chosen tree differs from the version applicable to that period. It is an explanation, not a silent version switch.

<div style="max-width: 1800px; margin: 1rem 0; text-align: left;">
  <img src="/images/category-tree/change-control/cash-statement-historical-version-warning.png"
       alt="Cash Statement warning that a historical Category Tree version is selected"
       style="width: 100%; height: auto; display: block; border-radius: 8px;" />
</div>

A historical version may omit a Cash Code introduced later. In that case the Equity Bridge can fail for periods beyond the version's effective life. This is useful evidence: it exposes the classification gap rather than concealing it.

<div style="max-width: 1800px; margin: 1rem 0; text-align: left;">
  <img src="/images/category-tree/change-control/cash-statement-historical-equity-bridge-fail.png"
       alt="Equity Bridge failure caused by applying a superseded tree to later activity"
       style="width: 100%; height: auto; display: block; border-radius: 8px;" />
</div>

## Practical rules

- Treat Published edits as immediately operational: they affect current and historical unsubmitted statements.
- Use a Draft after submission, or whenever a proposal needs review without affecting operations.
- Prefer a clear change note that explains the business reason, not merely the mouse actions taken.
- Do not edit effective-to dates; publication maintains the predecessor boundary.
- Validate again after the latest semantic change. A previous validation no longer proves changed content.
- Investigate an Equity Bridge difference. Do not change the tree merely to make the warning disappear.
- Use a historical selector only for reconstruction or comparison; the active default is correct for ordinary work.

For day-to-day tree editing, continue with the [Category Tree User Guide](/cash/categories/user-guide). For the reporting consequences, see [Configuring the Cash Statement](/cash/statement/configuration).
