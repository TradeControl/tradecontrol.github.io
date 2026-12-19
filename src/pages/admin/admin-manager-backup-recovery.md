---
layout: ../../layouts/Documentation.astro
title: Admin Manager - Backup & Recovery
permalink: /admin/admin-manager-backup-recovery
---

Backup & Recovery gives tenant administrators evidence that a hosted database is protected and a durable route to request recovery assistance.

The workspace does not provide a restore button or permission to replace the live database. Recovery remains an operator-controlled service with validation and approval before any cutover.

<div style="max-width: 1400px; margin: 1rem 0;">
  <img
    src="/images/admin-manager/backup-recovery-confidence.png"
    alt="Protection badge, continuous recovery window, protection policy, service objectives, last successful exercise and long-term retained-backup evidence."
    style="width: 100%; height: auto; display: block; border-radius: 8px;"
  />
</div>

## Access

Open:

- **System > Admin Manager**
- under **Infrastructure**, select **Backup & Recovery**

The workspace is available only when recovery evidence is managed by the hosted service. It is hidden on local and other non-managed deployments.

On desktop, it opens in the right-hand Admin Manager pane. On mobile, it opens as a full-screen workspace with a **Back** action to return to the tree.

## Protection status

The status badge summarises the evidence returned by the provider:

- **Protected** means a continuous recovery window and retention period were reported.
- **Attention** means the provider response did not contain complete protection evidence.
- **Stale** means the displayed evidence has not been refreshed recently.
- **Unavailable** means Trade Control could not obtain managed recovery evidence.

This is evidence about provider protection. It does not mean that a restore has started.

## Continuous recovery window

The continuous recovery window shows the earliest point currently reported as recoverable.

Azure SQL maintains transaction-log backups within its short-term retention window. The evidence API does not return the exact latest log-backup time, so Trade Control says so rather than presenting the observation time as a recoverable point.

## Protection policy

The policy card reports:

- short-term retention in days
- differential backup interval
- backup storage redundancy
- whether geo-restore capability is indicated by that redundancy

**Not reported** is different from **Not available**. It means the provider evidence did not establish the capability.

## Recovery service confidence

The service-confidence card publishes:

- the **Recovery Point Objective (RPO)**: the target maximum age of the selected recovery point
- the **Recovery Time Objective (RTO)**: the target time to produce and validate a recovered database
- the date and measured duration of the last successful exercise
- the recovery-point age used by that exercise
- the next exercise due date

Objectives are service targets, not a promise of zero data loss or instant restoration. The last successful exercise provides measured evidence for the published targets.

The exercise uses an isolated database copy. A production cutover would still require operator validation, reconciliation and approval.

## Long-term retained backups

Long-term retention is separate from the continuous point-in-time recovery window.

The workspace reports:

- the configured weekly, monthly or yearly retention policy
- time-based immutability evidence, where available
- separately retained restore points

If the card says **Not configured** or **No long-term restore points are currently retained**, do not interpret the continuous recovery window as a schedule of long-term snapshots.

## Request recovery assistance

Use the assistance form when an incident may require operator investigation or restoration, for example:

- accidental deletion
- a destructive import
- unintended synthetic data generation
- suspected corruption
- another reviewed incident

Before submitting:

1. Stop avoidable work in the affected business if it is safe to do so.
2. Establish the best known incident time.
3. Choose a requested recovery point before the damaging event.
4. Describe what changed, disappeared or appears incorrect.
5. State whether users are still working in the business.
6. Acknowledge that changes after the selected point may be absent from a recovered copy.

Select **Request recovery assistance** once. The button changes immediately while the request is being recorded.

<div style="max-width: 1400px; margin: 1rem 0;">
  <img
    src="/images/admin-manager/backup-recovery-request.png"
    alt="Completed un-submitted recovery request."
    style="width: 100%; height: auto; display: block; border-radius: 8px;"
  />
</div>

## What happens after submission

Trade Control records the request durably before attempting the support notification. A notification problem therefore does not erase the recovery case.

The receipt tells you whether support was notified immediately or whether notification is pending. Support request history then shows:

- the request reference
- request type
- operator progress state
- a tenant-safe public progress note, where supplied
- the last update time
- notification state and delivery-attempt count

The operator may move a recovery request through reviewed stages such as operator review, recovery-point confirmation, restoring, validating, awaiting cutover approval and completion. A submitted request is evidence and coordination; it is never executable authority to restore or cut over a database.

## Choosing a recovery point

Choose a point before the unwanted change, with enough margin for uncertainty in the incident time.

The recovered copy may omit legitimate work completed after that point. Tell the operator if users are still working so that later reconciliation can be planned. Do not deliberately recreate or delete transactions merely to make the live database resemble the requested point.

## Mobile use

On a narrow screen:

- evidence cards stack vertically
- form controls use the full content width
- request history scrolls within its own container
- **Back** returns to the Admin Manager tree

<div style="max-width: 400px; margin: 1rem 0;">
  <img
    src="/images/admin-manager/backup-recovery-mobile.png"
    alt="Recovery status mobile view."
    style="width: 100%; height: auto; display: block; border-radius: 8px;"
  />
</div>

## Related documentation

- [Admin Manager - Overview](/admin/admin-manager-overview)
- [Admin Manager - Capacity & Azure](/admin/admin-manager-capacity-azure)
- [Admin Manager - Event Viewer](/admin/admin-manager-event-viewer)
- [Admin Manager - Synthetic Datasets](/admin/admin-manager-dataset)
