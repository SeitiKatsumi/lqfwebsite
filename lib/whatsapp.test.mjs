import assert from "node:assert/strict";
import { buildWhatsAppUrl } from "./whatsapp.ts";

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
