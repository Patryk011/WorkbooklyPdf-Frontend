export const toDataAttributes = (attributes: Record<string, boolean | string | undefined>) =>
  Object.fromEntries(
    Object.entries(attributes)
      .filter(([, value]) => value !== undefined && value !== false)
      .map(([name, value]) => [`data-${name}`, value === true ? '' : value]),
  )
