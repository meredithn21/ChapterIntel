# Synthesized Membership Numbers

Companion dataset: [Synthesized Membership Numbers.csv](Synthesized%20Membership%20Numbers.csv).

## Purpose and scope

This educational dataset contains synthetic membership observations for the ten fictional Ice Cream Association of America (ICAA) chapters. It reproduces the weekly CSV approved in the project conversation without changing its values. It is a separate analysis dataset; adding these files does not change the public website or its chapter data.

The user-supplied table is the **November 1, 2026 baseline**. Observations occur on every Monday within November 1–December 15, 2026: November 2, 9, 16, 23, 30, December 7 and 14. There are 70 rows: ten chapters multiplied by seven dates. The baseline is documented below rather than added as an extra observation.

## Baseline supplied by the user

| Chapter | Total Membership | Certified | New Members (last 30 days) |
| --- | ---: | ---: | ---: |
| Buffalo | 227 | 53 | 0 |
| Colorado Springs | 62 | 29 | 0 |
| Duluth | 55 | 23 | 0 |
| Greater Rochester | 210 | 68 | 0 |
| Madison | 240 | 59 | 0 |
| Newark | 450 | 177 | 0 |
| North Dakota | 94 | 35 | 3 |
| Northern Vermont | 736 | 413 | 0 |
| Virginia Commonwealth | 160 | 73 | 2 |
| Wichita | 1763 | 856 | 5 |

## Field definitions

- **Date:** ISO calendar date of the Monday observation.
- **Chapter:** fictional chapter display name; matches the existing chapter dataset.
- **Total Membership:** active chapter members at that observation. Changes reflect additions and departures.
- **Certified:** members who have earned and maintained ICAA's proprietary certification. This is a subset of Total Membership, not a count of credentials ever awarded. Counts can change through new certifications, lapses and membership changes.
- **New Members (last 30 days):** gross additions during the preceding 30 days, not net membership growth and not a weekly count. Zero is literal; no values are missing in this CSV.

## Synthesis method and assumptions

The baseline values are supplied inputs; every Monday observation is synthetic. Values were constructed as plausible illustrative trajectories, not estimated from actual member-level records or fitted by a statistical forecasting model. The series intentionally varies across chapters rather than giving every chapter equal growth or completeness.

Baseline zero new-member counts were treated as literal counts and generally predictive of low subsequent recruitment. They do not prevent occasional later additions. Membership size, proportional change, recruitment and retention were considered separately. Sparse public listings were not treated as proof of inactivity, and no chapter-health rating or score was assigned.

North Dakota was deliberately given the strongest proportional growth: membership increases from 94 at baseline to 113 on December 14, a gain of 19 members (about 20.2%). Wichita gains ten members on a much larger baseline of 1,763 (about 0.57%). Newark gains ten on a baseline of 450 (about 2.22%). Thus equal absolute additions need not indicate equal proportional growth. Northern Vermont's large membership and certification counts coexist with little recruitment and slight attrition.

For rolling-count consistency, all baseline new members are assumed to have joined **October 25, 2026**. Subsequent additions occur on the listed Mondays. The 30-day window is `(observation date minus 30 days, observation date]`. Baseline additions remain in the November 23 count but expire before November 30. Each Monday after the first four observations includes that Monday's additions and the preceding four Mondays' additions. Counts can fall as earlier additions leave the window even while total membership rises.

For this illustrative series, positive week-to-week membership changes represent additions and negative changes represent departures; no simultaneous offsetting additions/departures are assumed within a weekly interval. These assumptions allow all rolling new-member counts to reconcile with the supplied totals. They are synthesis choices, not observed operational facts.

Certification trajectories were synthesized separately, allowing modest gains and lapses while keeping Certified between zero and Total Membership. A certified member may already have belonged to the chapter before earning certification; certification increases do not require matching new-member additions. No member-level certification histories are claimed.

## Validation and limitations

Validation confirmed 70 unique chapter-date combinations, the seven requested Monday dates, ten chapter names, nonnegative integer metrics, Certified no greater than Total Membership, and reconciliation of rolling new-member counts under the timing assumptions above. The CSV retains the exact values previously delivered in the conversation.

This is a short synthetic scenario, not a prediction, measured history or evidence of causality. Earlier website activity, communication and reporting patterns informed variation only; they do not establish actual membership performance. There is no random seed because the values were deliberately authored. No real personal data is included. The existing project provenance and provisional chapter-name mapping remain unchanged.
