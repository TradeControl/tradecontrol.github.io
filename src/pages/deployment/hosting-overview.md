---
layout: ../../layouts/Documentation.astro
title: Deployment and Hosting
permalink: /deployment/hosting-overview
---

Trade Control is free software that can be built and operated independently. Trade Control Limited is also developing a managed hosting service for organisations that do not want to operate the application, databases and statutory integrations themselves.

The managed service is **in development**. Its technical topology has been proved in an Azure sandbox, but there is no public production platform, automated subscription service or customer signup process yet.

## Current position

| Area | Status |
| --- | --- |
| Trade Control application | Available as source code |
| Multi-business Azure topology | Proved in the sandbox |
| Separate database for each business | Proved in the sandbox |
| HMRC integration | Exercised against HMRC sandbox services; production approval and credentials remain separate gates |
| Capacity and recovery administration | Proved for managed sandbox tenants |
| Public managed service | Not yet available |
| Customer signup and subscription management | Not yet implemented |
| Automated tenant commissioning | Not yet implemented |
| Commercial metering, tariffs and payment processing | Not yet implemented |
| Supported self-hosting package | Not offered |

## Intended managed service

The intended service uses a shared, managed application platform while preserving a distinct business identity and database boundary for each tenant.

Trade Control Limited would operate:

- application deployment, upgrades and security fixes
- tenant routing and database commissioning
- platform identity, secrets and protected storage
- monitoring, recovery evidence and support workflows
- capacity management
- statutory-service integrations that have passed their applicable approval gates

Tenant administrators would manage their own business configuration and users through Trade Control. They would not receive Azure control-plane access or direct database restoration rights.

## What remains to be built

Commercialisation requires more than deploying the existing sandbox under a new name. It needs a subscription and service-management layer for both customers and the platform operator, including:

- customer registration, service selection and contractual acceptance
- entitlement, activation, suspension and closure workflows
- automated and repeatable tenant provisioning
- operator views over the tenant catalogue and service state
- commercial metering, published rates, invoicing and payment processing
- production support, incident and recovery operations
- production authority credentials and approval evidence
- a separately commissioned production environment

These are active design and delivery concerns, not features claimed by this guide.

## Running the software independently

The source code remains available for organisations or developers who want to build and operate Trade Control themselves. That is distinct from a supported deployment product: Trade Control Limited does not currently provide a local installer, a one-click cloud template or operational support for independent installations.

See [Independent Operation](/deployment/self-hosting) for the boundary.

## Further information

- [Proven Sandbox Topology](/deployment/sandbox-topology)
- [Managed Service Roadmap](/deployment/managed-service-roadmap)
- [Independent Operation](/deployment/self-hosting)
