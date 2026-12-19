---
layout: ../../layouts/Documentation.astro
title: Managed Service Roadmap
permalink: /deployment/managed-service-roadmap
---

The next deployment phase turns a proved hosting topology into an operable and commercially accountable service. This page describes the intended direction; it is not a launch announcement or delivery timetable.

## Foundation already proved

The sandbox provides a working foundation for:

- hostname-based tenant isolation
- a shared application with a separate database per business
- managed platform identity and protected configuration
- tenant-bound authority workflows and retained filing evidence
- database capacity administration, resource observations and internal shadow-cost evidence
- backup and recovery confidence with durable support requests
- health, diagnostics and operational monitoring
- reproducible application and infrastructure releases

## Customer subscription interface

The customer-facing service will need to support a controlled journey from enquiry to an active business node. Expected responsibilities include:

1. identify the customer and authorised business administrator
2. present the available service and applicable terms
3. capture subscription and statutory-service choices
4. record a durable entitlement decision
5. commission and validate the tenant
6. make the tenant routable through one controlled lifecycle transition only after every required gate passes
7. expose subscription, support, export and closure status to the customer

Public registration must not create an active tenant merely because a form was submitted or a payment attempt was made.

## Operator service interface

Trade Control Limited also needs an operator-facing control plane. It should provide reviewed access to:

- tenant catalogue and lifecycle state
- commissioning progress and validation evidence
- service entitlements and authority enablement
- capacity, recovery and operational health
- support and incident workflow
- usage and service facts used by the commercial ledger
- suspension, export, closure and retention controls

Direct database edits and ad hoc Azure changes are proving tools, not the intended steady-state operating model.

## Provisioning and lifecycle automation

Tenant provisioning must become a durable, restartable workflow. It will create or assign the required database capacity, establish identities and permissions, apply reviewed database artefacts, configure routing and validate health. After those distributed steps have completed, one controlled catalogue transition will make the tenant available to the application. The Azure operations themselves are not treated as one atomic transaction.

The same lifecycle needs explicit states for commissioning, active service, suspension, recovery, closure and retained-data expiry. Failed or ambiguous work must be recoverable without creating duplicate tenants or partially active subscriptions.

## Commercial service layer

Trade Control remains free software. Managed hosting is intended to provide a low-cost base service, with additional charges attributable to exceptional resource consumption or separately agreed services, rather than licensing individual application functions or users. This is a commercial principle, not a published tariff or commitment.

Before accepting customers, the platform needs an approved commercial model and implementation for:

- versioned service definitions and rate cards
- subscription and entitlement records
- accepted service and usage facts
- invoices, payments, credits and reconciliation
- capacity and exceptional-service approval
- customer-visible history and operator audit

Existing database observations, Azure resource telemetry and planning rates provide operational evidence and internal shadow-cost estimates. They are not billable usage records or customer prices. The commercial metering layer must define which accepted service facts can become charges, retain their source and rate version, and make them available for customer review and reconciliation.

## Authority and production gates

The production service must use the same reviewed application, database and infrastructure definitions as the accepted baseline, with production-specific identity, credentials, data and configuration.

Each statutory integration has its own release boundary. Sandbox success is necessary technical evidence, but production availability also requires the applicable external approval, protected production credential, operational support and separately authorised release.

## Delivery principle

Commercialisation should build on the topology already proved rather than replace it. The work is primarily the missing service-control, automation and commercial layers around a functioning tenant platform.

## Related information

- [Deployment and Hosting](/deployment/hosting-overview)
- [Proven Sandbox Topology](/deployment/sandbox-topology)
