// SI units. Zero load resistance is a sentinel for an open circuit.
export function calculate({vin, r1, r2, load = 0}) {
  if (![vin, r1, r2, load].every(Number.isFinite) || vin < 0 || r1 <= 0 || r2 <= 0 || load < 0)
    throw new RangeError('Invalid voltage or resistance');
  const lower = load === 0 ? r2 : 1 / (1/r2 + 1/load);
  const current = vin / (r1 + lower);
  const vout = current * lower;
  const result = {vout, current, p1: current*current*r1, p2: vout*vout/r2};
  if (!(lower > 0) || ![r1+lower,...Object.values(result)].every(Number.isFinite))
    throw new RangeError('Numeric range');
  return result;
}
