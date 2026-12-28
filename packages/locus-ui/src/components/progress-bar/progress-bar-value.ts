// Keep positive weights intact so overflowing stacks can scale proportionally.
export function getFillValue(value?: number | null) {
  return typeof value === "number" && Number.isFinite(value)
    ? Math.max(0, value)
    : 0;
}

export function toPercentage(fraction: number) {
  // Avoid exposing floating-point noise such as 30.000000000000004.
  return Number((fraction * 100).toPrecision(15));
}
