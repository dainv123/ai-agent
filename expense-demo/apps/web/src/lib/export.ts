export function buildExportText(items: { name: string; amount: number }[]) {
  return items.map((i) => `${i.name}\t${i.amount}`).join('\n');
}
