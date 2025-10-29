export function average(arr) {
  if (!Array.isArray(arr)) return 0;
  const nums = arr
    .map((v) => {
      const n = Number(v);
      return Number.isFinite(n) ? n : NaN;
    })
    .filter((n) => !Number.isNaN(n));

  if (nums.length === 0) return 0;
  const sum = nums.reduce((acc, cur) => acc + cur, 0);
  return sum / nums.length;
}
