---
layout: ../../layouts/Documentation.astro
title: Admin Manager - Overview
permalink: /admin/admin-manager-overview
---

Admin Manager is the central workspace for configuring the business node.

It is intended for **Administrators** and delegated users responsible for system setup and maintenance.

<div style="max-width: 1200px; margin: 1rem 0;">
    <a href="/admin/admin-manager-overview#modules" title="Admin Manager — click to explore">
        <img
          src="/images/admin-manager/overview.png"
          alt="Admin Manager Overview"
          style="width: 100%; height: auto; display: block; border-radius: 8px;"
        />
    </a>
</div>

## Purpose

Use Admin Manager to:

- configure the business node and core accounting settings
- work through administration modules in a consistent tree-and-details workspace
- move quickly between related configuration areas
- review operational and diagnostic information in one place

## How it works

On desktop, Admin Manager uses a split layout:

- left pane: configuration tree
- right pane: selected module

On mobile devices, modules open as full-screen views with a **Back** action to return to the tree.

## Modules

The navigation tree groups related modules by administrative responsibility. Some modules appear only when the business or hosting environment supports them.

### Company

- **[Setup](/admin/admin-manager-setup)** — configure the business node and, for demonstration businesses, open [Synthetic Demo Data](/admin/admin-manager-dataset).
- **[File Transfer](/admin/admin-manager-file-transfer)** — browse, synchronise, upload, download and maintain tenant-owned files.
- **[Users](/admin/admin-manager-users)** — create internal user profiles and assign roles after registration; see the [registration process](/admin/admin-manager-user-registration) when investigating a pending user.
- **[Customer Exit](/admin/admin-manager-customer-exit)** — generate a documented archive of portable business data and tenant-owned files.

### Documents

- **[HTML Templates](/admin/admin-manager-html-templates)** — maintain invoice and system templates together with their documents, images and other resources.
- **[Email Host](/admin/admin-manager-mail-host)** — review the system email route, manage an optional tenant SMTP override and send a test message.

### Infrastructure

- **[Capacity & Azure](/admin/admin-manager-capacity-azure)** — review database health, size and internal shadow-cost evidence, and request supported Basic, S0, S1 or S2 capacity changes.
- **[Backup & Recovery](/admin/admin-manager-backup-recovery)** — review protection and recovery-exercise evidence, and submit an operator-controlled recovery assistance request.

These managed-hosting modules are hidden when the active deployment does not provide the corresponding capability.

### Tax

- **[Financial Periods](/admin/admin-manager-periods)** — maintain financial years and monthly boundaries, close periods and rebuild historic results when required.
- **[Tax Settings, Codes, Rates & Adjustments](/admin/admin-manager-tax-config)** — configure tax scheduling, transaction tax codes, rates and dated adjustments.
- **[Reporting Profiles](/admin/admin-manager-reporting-profiles)** — maintain authority registrations and review statutory filing readiness.

### Classifications

- **[Invoice Settings and Subject Types](/admin/admin-manager-classifications)** — maintain document numbering and classify organisations using cash polarity.

### Diagnostics

- **[Event Viewer](/admin/admin-manager-event-viewer)** — inspect errors, warnings and information events, and submit selected errors to support.

## Related deployment documentation

- [Node Initialisation](/admin/admin-manager-init)
- [Initialisation Templates](/admin/admin-manager-init-templates)
