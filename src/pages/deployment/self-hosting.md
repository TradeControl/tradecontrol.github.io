---
layout: ../../layouts/Documentation.astro
title: Independent Operation
permalink: /deployment/self-hosting
---

Trade Control is free software. Developers and organisations may obtain the source code and operate their own installation in accordance with the repository licence.

## Current support boundary

Trade Control Limited does not currently offer independent deployment as a supported product. In particular, there is no maintained:

- desktop or local-server installer
- IIS Web Deploy package
- one-click Azure or other cloud template
- Docker or Kubernetes distribution
- customer-cloud commissioning service
- independent-hosting upgrade or support contract

The repositories and development documentation remain available to experienced operators who choose to design and maintain their own environment.

## Operator responsibilities

An independent operator is responsible for the complete service boundary, including:

- application and database build, deployment and upgrades
- tenant isolation and identity management
- secrets, certificates and encryption keys
- network controls, monitoring and incident response
- backup, restore and disaster-recovery testing
- privacy, retention and security obligations
- statutory-service configuration and evidence
- availability, support and operating cost

## Statutory integrations

Trade Control source code does not confer HMRC or Companies House production credentials, product recognition or permission to act for a taxpayer. An independent operator must establish its own legal, technical and authority arrangements and must not reuse Trade Control Limited's sandbox identities or evidence as production authority.

## Source repositories

- [Trade Control Web](https://github.com/tradecontrol/tradecontrol.web)
- [Trade Control SQL Node](https://github.com/tradecontrol/sqlnode)
- [Trade Control organisation](https://github.com/tradecontrol)

## Related information

- [Deployment and Hosting](/deployment/hosting-overview)
- [Proven Sandbox Topology](/deployment/sandbox-topology)
