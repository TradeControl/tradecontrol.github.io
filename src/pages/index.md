---
layout: ../layouts/Home_Page.astro
title: TRADE CONTROL
permalink: /
---

<div style="max-width: 900px; margin: 1rem 0;">
    <picture>
      <source
        type="image/webp"
        srcset="/images/homepage/homepage-cover-960.webp 960w, /images/homepage/homepage-cover-1280.webp 1280w"
        sizes="(max-width: 720px) calc(100vw - 2rem), (max-width: 1360px) calc(100vw - 12rem), 1240px"
      />
      <img
        src="/images/homepage/homepage-cover.png"
        alt="A Trade Control node"
        width="1536"
        height="1024"
        fetchpriority="high"
        decoding="async"
        style="width: 100%; height: auto; display: block; border-radius: 8px;"
      />
    </picture>
</div>

## ERP grounded in Production Theory

Trade Control is founded on the triadic **Object–Subject–Project** schema established by <a href="https://github.com/iamonnox/papers/blob/main/SPO/production-theory.md" target="_blank" rel="noopener noreferrer">Production Theory</a>. Rather than treating organisations, resources, and activity as separate ERP modules, the triad gives them a common operational structure from which accounting, planning, and reporting can be projected. [Cash polarity](/cash/cash-polarity) remains an important expression of that model, but it is part of the wider design rather than the defining innovation.

This site is the home of:

- **Guides and Documentation** — user guides, technical references, and schema details  
- **Proofs and Examples** — formal reconciliation identities and machine‑checkable outputs  

Trade Control includes a [synthetic dataset](technical/synthetic-dataset) and <a href="https://github.com/iamonnox/papers/blob/main/DEBK/debk.md" target="_blank" rel="noopener noreferrer">a full proof suite</a> demonstrating that polarity‑driven flows produce DEBK‑consistent financial statements.

### Technical Papers

Engineering notes and applied models related to the Trade Control architecture:

<a href="https://github.com/iamonnox/papers" target="_blank" rel="noopener noreferrer">Background Material</a>

<p/>
<div style="background-color:#fff3cd; border:1px solid #ffeeba; padding:0.75rem; border-radius:6px; font-weight:bold; color:#856404; margin-bottom:1rem;">
⚠️ Trade Control is in development — first release not yet deployed.
</div>

## Licence

Trade Control code is published under a Free Software licence.
