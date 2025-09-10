// tiny classnames helper to avoid adding a new dependency
export function cx(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(' ')
}
