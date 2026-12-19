---
layout: ../../layouts/Documentation.astro
title: Proven Sandbox Topology
permalink: /deployment/sandbox-topology
---

Trade Control's Azure sandbox is a production-shaped integration environment. It proves the principal hosting topology and operational boundaries, but it is not a customer production service.

## Topology

```text
Business hostname
    |
    v
Shared Trade Control web application
    |
    +--> Tenant catalogue --> opaque tenant identity and database route
    |
    +--> Dedicated business database
    |
    +--> Tax workflow and protected statutory evidence
    |
    +--> Managed platform services: identity, secrets, storage and monitoring

HMRC OAuth callback
    |
    v
Separate OAuth broker --> tenant-bound return to Trade Control
```

Multiple businesses use the same application deployment. The requested hostname is resolved through the catalogue to an opaque tenant identity; each commissioned business currently retains its own Azure SQL database. A browser request cannot supply or choose a physical database locator.

## Proved components

| Component | Sandbox evidence |
| --- | --- |
| Shared application | One Azure App Service serves independently routed business hosts |
| Tenant catalogue | Stores tenant identity, host routing, lifecycle state and managed database targets |
| Business data | A separate Azure SQL database is used for each commissioned business |
| Tax workflow | Platform-owned workflow and evidence are kept outside the business database |
| OAuth broker | A separate callback service binds HMRC OAuth state to the correct tenant and return host |
| Platform identity | Managed identities are used for narrowly scoped Azure access |
| Secrets and keys | Azure Key Vault protects service credentials and key material |
| Protected storage | Blob storage holds external data-protection and retained workflow evidence |
| Operations | Application Insights, Log Analytics, resource diagnostics and health endpoints provide operational visibility |
| Capacity | Tenant administrators can view database health and request verified Basic, S0, S1 and S2 changes where enabled |
| Recovery confidence | Tenant administrators can review recovery protection and submit durable assistance requests without receiving restoration authority |

The database observations and Azure resource telemetry used by these features support operations, health reporting and internal shadow-cost estimates. They are not commercial meter readings and do not create a customer charge.

## Authority integration evidence

The sandbox has exercised tenant-isolated HMRC OAuth, obligation retrieval, review controls and VAT submission against HMRC sandbox services. Those exercises prove the technical route and retained evidence model.

They do **not** represent production HMRC credentials, public product recognition or authority to submit a customer's live return. Each production tax service remains subject to its own approval, credential, release and operational gates.

## What the sandbox does not provide

The sandbox does not currently include:

- a customer subscription or onboarding interface
- an operator interface for the tenant catalogue
- automated tenant provisioning and lifecycle orchestration
- commercial entitlement and service-plan administration
- customer billing or payment processing
- commercial usage and service metering
- a public tariff or service-level commitment
- production authority credentials

Some commissioning and operator work is therefore performed through reviewed scripts and Azure administration. That is appropriate for proving the topology, but not a finished managed service.

## Production boundary

A production service will be commissioned as a clean environment from reviewed infrastructure definitions and release artefacts. Its Azure resources and administrative access will be controlled through production-specific operator identities and permissions, separate from sandbox users and service principals. Production will also have its own credentials, DNS, keys, data, monitoring and operational authority.

The sandbox will not be renamed, promoted or reused as production.

## Related information

- [Deployment and Hosting](/deployment/hosting-overview)
- [Managed Service Roadmap](/deployment/managed-service-roadmap)
