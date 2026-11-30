export function formatBrazilianPhone(value: string) {
  let digits = value.replace(/\D/g, "");
  if (/^\+?55/.test(value.trimStart()) && /^55\d{10,11}$/.test(digits)) digits = digits.slice(2);
  digits = digits.slice(0, 11);
  if (digits.length < 3) return digits;

  const local = digits.slice(2);
  const prefixLength = local.length === 9 ? 5 : 4;
  const suffix = local.slice(prefixLength);
  return `(${digits.slice(0, 2)}) ${local.slice(0, prefixLength)}${suffix ? `-${suffix}` : ""}`;
}

export function buildWhatsAppUrl(fields: Array<[string, string]>) {
  const text = [
    "Olá, vim do site e gostaria de iniciar um atendimento.",
    "",
    ...fields.filter(([, value]) => value.trim()).map(([label, value]) => `${label}: ${value.trim()}`)
  ].join("\n");
  return `https://wa.me/5517991185880?${new URLSearchParams({ text })}`;
}
