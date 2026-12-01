export const PRIORITY_RANK = {
  URGENT: 0,
  HIGH: 1,
  RECOMMENDED: 2,
};

export function createActionTemplate({
  id,
  priority,
  titleKey,
  descriptionKey,
  whyItMattersKey,
  link = undefined,
}) {
  return {
    id,
    priority,
    titleKey,
    descriptionKey,
    whyItMattersKey,
    ...(link ? { link } : {}),
  };
}
