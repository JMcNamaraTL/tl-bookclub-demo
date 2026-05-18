---
name: openrtb-diagram-conventions
description: Conventions established for the OpenRTB programmatic flow sequence diagram — actors, arrow labels, and structure choices
metadata:
  type: project
---

The OpenRTB flow was diagrammed as a `sequenceDiagram` (not flowchart) to preserve bidirectional timing. Key conventions used:

- Actors in left-to-right supply-chain order: User, Publisher, AdServer, SSP, Exchange, DMP, DSP_A, DSP_B, DSP_N, Advertiser
- DMP shown as a one-way enrichment step off Exchange (not inline in the main chain)
- Fan-out to multiple DSPs represented with `par` block
- Auction and win-notice are distinct steps — auction happens inside Exchange, win notice is an async `->>` to winner only
- Ad markup travels the full return path: winning DSP → Exchange → SSP → AdServer → Publisher → User
- Arrow labels use exact OpenRTB terminology: "OpenRTB Bid Request", "Bid Response", "Win Notice + clearing price", "Ad Markup"
- Losing DSPs receive a "No win notice" (optional, shown for completeness)

**Why:** User requested accurate OpenRTB terminology and explicit labeling of every arrow. TripleLift context means precision matters here.
**How to apply:** Any future programmatic flow diagrams should use the same actor set and label conventions unless the user requests changes.

[[user-role]]
