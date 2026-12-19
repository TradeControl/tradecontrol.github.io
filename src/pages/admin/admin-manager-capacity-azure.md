---
layout: ../../layouts/Documentation.astro
title: Admin Manager - Capacity & Azure
permalink: /admin/admin-manager-capacity-azure
---

Capacity & Azure shows the current database size, available headroom, service profile and recent capacity changes for a hosted Azure business.

Use this workspace to understand database growth and, where the hosted service permits it, request a controlled change between the **Basic**, **S0**, **S1** and **S2** profiles.

<div style="max-width: 1400px; margin: 1rem 0;">
  <img
    src="/images/admin-manager/capacity-azure-overview.png"
    alt="Database health, used data, allocated file space, configured limit, headroom, provider profile and Basic eligibility."
    style="width: 100%; height: auto; display: block; border-radius: 8px;"
  />
</div>

## Access

Open:

- **System > Admin Manager**
- under **Infrastructure**, select **Capacity & Azure**

The workspace is available only when the business database is managed by the hosted Azure service. It is hidden on local and other non-managed deployments.

On desktop, it opens in the right-hand Admin Manager pane. On mobile, it opens as a full-screen workspace with a **Back** action to return to the tree.

## Database measurements

The database summary separates measurements that are easy to confuse:

- **Used data** is the space currently occupied by business data.
- **Allocated file space** is the space already reserved in the database files. It can be higher than used data.
- **Configured limit** is the maximum size currently allowed by the Azure profile.
- **Remaining headroom** is the configured limit less the used data, shown as both a size and percentage.

**Health** reports whether Trade Control could read the database measurements successfully. **Measured** identifies when the figures were obtained.

Select **Refresh** when you need a current reading. Avoid treating a small change between readings as a billing amount: the figures describe database capacity, not customer charges.

## Provider capability

The provider section shows:

- the effective Azure SQL profile
- whether a capacity operation is ready or in progress
- whether the database is currently eligible for Basic

Basic eligibility applies a Trade Control safety threshold below Azure's absolute Basic limit. A database may therefore be ineligible for Basic before it reaches the provider limit. This leaves room for normal database operation and growth.

## Planning rates

The planning table shows sealed internal estimates for Basic, S0, S1 and S2 by hour, day and month.

These figures are:

- shadow cost estimates for capacity planning
- exclusive of VAT and wider platform costs
- not an invoice or customer charge

The **As of** date identifies the rate version being shown.

## Request a capacity change

Capacity changes are available only to an administrator and only when the hosted service has enabled them.

To move from Basic to a Standard profile:

1. Review the current database measurements and operation state.
2. Choose **S0**, **S1** or **S2** from the profile selector.
3. Choose the required maximum database size with the slider.
4. Select the scale action and check both the profile and size shown on the button.
5. Leave the workspace open while Trade Control reports progress.
6. Wait for the request to show **Completed** and confirm the effective profile and configured limit.

S0, S1 and S2 support the following provider-approved limits: **2, 5, 10, 20, 30, 40, 50, 100, 150, 200 and 250 GB**. The slider defaults to the current configured size where possible. The selected profile determines the planning rate; changing only the size limit does not change that profile's rate.

When the database is already on S0, S1 or S2, use the same controls to change profile, configured maximum size, or both. A reduction is refused if the requested limit is below the currently allocated file space.

<div style="max-width: 1400px; margin: 1rem 0;">
  <img
    src="/images/admin-manager/capacity-azure-change.png"
    alt="S0 size slider, action button and request history."
    style="width: 100%; height: auto; display: block; border-radius: 8px;"
  />
</div>

To return to Basic:

1. Confirm that **Basic eligibility** reports **Eligible**.
2. Select **Return to Basic**.
3. Wait for Azure polling and Trade Control's post-change health, profile and size checks to finish.

Basic uses a 2 GB configured limit. The return action is unavailable when the safety checks do not permit it.

<div style="max-width: 1400px; margin: 1rem 0;">
  <img
    src="/images/admin-manager/capacity-azure-return.png"
    alt="Return to basic scale."
    style="width: 100%; height: auto; display: block; border-radius: 8px;"
  />
</div>

## While scaling is in progress

A profile or size change can briefly interrupt database connections. Trade Control records the request before asking Azure to make the change, then:

1. submits the requested profile and size
2. polls Azure for completion
3. checks SQL connectivity and health
4. verifies the effective profile and configured size
5. records the final result

The workspace reports **scaling in progress** while this is happening. Do not submit another change until the active request has completed or failed.

<div style="max-width: 1400px; margin: 1rem 0;">
  <img
    src="/images/admin-manager/capacity-azure-scaling.png"
    alt="Database scaling in progress."
    style="width: 100%; height: auto; display: block; border-radius: 8px;"
  />
</div>

## Request history

Request history shows:

- when the request was made
- the previous and requested profile
- the previous and requested size, where recorded
- the current state
- the sealed planning rate
- a user-safe explanation when a request fails

A failed request remains in history. Review its explanation before trying again. If the failure does not identify a corrective action, use [Event Viewer](/admin/admin-manager-event-viewer) to inspect related errors or submit a support request.

## Shadow capacity ledger

The shadow ledger reconstructs time spent on each verified profile and configured size using the sealed planning rate that applied to that period.

It is intended for internal capacity and service planning. It is not customer charging and does not alter the accounting records in the business database.

## Mobile use

On a narrow screen:

- cards stack vertically
- wide history tables scroll within their own container
- the size slider and its selected value remain together
- **Back** returns to the Admin Manager tree

<div style="max-width: 400px; margin: 1rem 0;">
  <img
    src="/images/admin-manager/capacity-azure-mobile.png"
    alt="Database scaling on a mobile."
    style="width: 100%; height: auto; display: block; border-radius: 8px;"
  />
</div>

## Related documentation

- [Admin Manager - Overview](/admin/admin-manager-overview)
- [Admin Manager - Backup & Recovery](/admin/admin-manager-backup-recovery)
- [Admin Manager - Event Viewer](/admin/admin-manager-event-viewer)
