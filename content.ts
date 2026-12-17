// Champion entry text, chosen by elimination tournament over 16 candidates
// (see CANDIDATES.md in the work directory). Structure per the judge brief:
// one reusable fill-in formula plus one filled example, under 40 words total.
// The example fills every slot exactly, in order:
//   Trigger=New VP Sales, Company=Acme, Peer=Globex, metric=churn,
//   X=23, timeframe=60 days, asset=playbook.
export const ENTRY_TEXT = [
  "Formula: [Trigger] at [Company]: how [Peer] cut [metric] [X%] in [timeframe]; want the [asset]?",
  "Example: New VP Sales at Acme: how Globex cut churn 23% in 60 days; want the playbook?",
].join("\n");
