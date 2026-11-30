export function buildWhatsAppUrl(fields: Array<[string, string]>) {
  const text = [
    "Olá, vim do site e gostaria de iniciar um atendimento.",
    "",
    ...fields.filter(([, value]) => value.trim()).map(([label, value]) => `${label}: ${value.trim()}`)
  ].join("\n");
  return `https://wa.me/5517991185880?${new URLSearchParams({ text })}`;
}
