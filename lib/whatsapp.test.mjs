import assert from "node:assert/strict";
import { buildWhatsAppUrl, formatBrazilianPhone } from "./whatsapp.ts";

assert.equal(formatBrazilianPhone("11"), "11");
assert.equal(formatBrazilianPhone("(11) "), "11");
assert.equal(formatBrazilianPhone("11912345678999"), "(11) 91234-5678");
assert.equal(formatBrazilianPhone("+55 (11) 91234-5678"), "(11) 91234-5678");
assert.equal(formatBrazilianPhone("5532345678"), "(55) 3234-5678");
assert.equal(formatBrazilianPhone("(55) 91234-56789"), "(55) 91234-5678");

const url = new URL(buildWhatsAppUrl([
  ["Nome", "  João & Maria  "],
  ["Empresa", "Ação + Beleza"],
  ["E-mail", "qa+site@example.com"],
  ["Mensagem", "Linha facial?\n100% vegana #1"],
  ["Volume estimado", "  "]
]));
assert.equal(url.origin + url.pathname, "https://wa.me/5517991185880");
assert.equal(url.searchParams.size, 1);
assert.equal(url.searchParams.get("text"), "Olá, vim do site e gostaria de iniciar um atendimento.\n\nNome: João & Maria\nEmpresa: Ação + Beleza\nE-mail: qa+site@example.com\nMensagem: Linha facial?\n100% vegana #1");
console.log("WhatsApp: destination, greeting, accents, special characters and optional fields passed.");
