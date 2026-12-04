/** Return CSS Grid columns for a left-column percentage strictly between 0 and 100. */
export function splitColumns(ratio: number) {
  if (!Number.isFinite(ratio) || ratio <= 0 || ratio >= 100)
    throw new RangeError('Column ratio must be a number between 0 and 100 (exclusive).')
  return `${ratio}fr ${100 - ratio}fr`
}
