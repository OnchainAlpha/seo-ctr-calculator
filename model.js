function calculate(impressions, current, target) {
  const volume = String(impressions).trim(),
    a = String(current).trim(),
    b = String(target).trim();
  if (!/^\d{1,10}$/.test(volume) || Number(volume) > 1e9)
    return { error: "Enter whole impressions from 0 to 1 billion." };
  const valid = (s) => /^(?:\d{1,3}(?:\.\d{1,2})?|\.\d{1,2})$/.test(s) && Number(s) <= 100;
  if (!valid(a) || !valid(b))
    return { error: "Enter both CTRs from 0 to 100 with up to two decimal places." };
  const start = Math.round(Number(a) * 100),
    goal = Math.round(Number(b) * 100);
  const clicks = (rate) => Math.round((Number(volume) * rate) / 10000);
  const baseline = clicks(start),
    projected = clicks(goal);
  return {
    baseline,
    projected,
    delta: projected - baseline,
    points: (goal - start) / 100,
    relative: start ? (100 * (goal - start)) / start : null,
  };
}
if (typeof module !== "undefined") module.exports = { calculate };
