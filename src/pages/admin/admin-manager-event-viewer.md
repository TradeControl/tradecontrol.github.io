---
layout: ../../layouts/Documentation.astro
title: Admin Manager - Event Viewer
permalink: /admin/admin-manager-event-viewer
---

Event Viewer is the diagnostics module inside Admin Manager.

Use it to review application events, inspect full error messages, submit support requests for selected errors, and delete older entries where you have permission.

<div style="max-width: 1200px; margin: 1rem 0;">
    <img
        src="/images/admin-manager/event-viewer.png"
        alt="Event Viewer"
        style="width: 100%; height: auto; display: block; border-radius: 8px;"
    />
</div>

## Access

Open:

- **System > Admin Manager**
- expand **Diagnostics**
- select **Event Viewer**

On desktop, Event Viewer opens in the right-hand pane with a split list-and-detail layout. On mobile, it opens as a full-screen view with separate list and detail screens.

## What the module shows

The Event Viewer panel includes:

- a **Type** filter
- a **Rows** selector
- a **Refresh** action
- a paged event list
- a full detail pane for the selected entry

Available event type filters are:

- **All**
- **Error**
- **Warning**
- **Information**

## Working with the event list

Use the event list to:

- review the most recent entries first
- move through pages using **Previous** and **Next**
- select an entry to inspect the full message
- change the row count to 10, 50, or 100 items per page

Each row shows:

- event type
- logged date and time
- a short message summary
- the user who inserted the event

## Reviewing an entry

When you select an event, the detail pane shows:

- the event type
- the event timestamp
- the log code
- the inserted by user
- the full event message

## Submit a support request

If the selected entry is an **Error**, an administrator or manager can submit it through the shared support request workflow.

You can optionally add extra notes before submitting.

When you select **Submit**, Trade Control:

- disables the action and reports that the request is being recorded
- creates a durable support record before attempting notification
- includes the selected event and your optional note
- reports the support reference when the request has been recorded
- identifies when notification is still pending instead of losing the request

Notification delivery uses the support recipient configured for the hosted service. A temporary email failure does not remove the recorded request.

The same durable workflow is used by [Backup & Recovery](/admin/admin-manager-backup-recovery) when an administrator requests recovery assistance.

## Delete older entries

Administrators can permanently delete the selected event and all older event log entries.

Use **Delete selected and older entries** only after confirming that the entries are no longer needed for diagnosis or support. This action does not create an archive copy.

## Common uses

Use Event Viewer to:

- inspect failed configuration actions
- review test email outcomes from Mail Host
- investigate dataset execution failures
- confirm whether background or administrative actions completed successfully
