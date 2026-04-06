const epitaphs = [
  "Here lies a side quest that got too real.",
  "Promising branches, no final merge.",
  "Built at 2 AM, remembered at 2 PM.",
  "It compiled once. That was enough.",
  "A noble experiment, lost to tabs.",
  "May its TODOs rest in peace.",
];

export function generateEpitaph(seed: number) {
  return epitaphs[seed % epitaphs.length];
}
