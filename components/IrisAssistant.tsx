"use client";

import { FormEvent, useState } from "react";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Sparkles, X } from "lucide-react";
import { buildWhatsAppUrl, formatBrazilianPhone } from "@/lib/whatsapp";

export function IrisAssistant() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [name, setName] = useState("");
  const [company, setCompany] = useState("");
  const [email, setEmail] = useState("");
  const [whatsapp, setWhatsapp] = useState("");
  const [error, setError] = useState("");

  function startLead(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    try {
      window.location.assign(buildWhatsAppUrl([
        ["Nome", name],
        ["Empresa", company],
        ["E-mail", email],
        ["WhatsApp", whatsapp]
      ]));
    } catch {
      setError("Não foi possível abrir o WhatsApp. Tente novamente.");
    }
  }

  if (pathname?.startsWith("/admin")) return null;

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="fixed bottom-5 right-5 z-[70] flex h-14 items-center gap-3 rounded-full bg-graphite px-5 text-sm font-medium text-white shadow-[0_18px_60px_rgba(63,63,59,0.22)] transition hover:-translate-y-0.5 hover:bg-graphite/92 focus:outline-none focus:ring-2 focus:ring-graphite/25 md:bottom-8 md:right-8"
        aria-label="Abrir assistente Iris"
      >
        <span className="relative h-9 w-9 overflow-hidden rounded-full border border-white/20 bg-white/12">
          <Image src="/humanized/iris-atendente.png" alt="" fill sizes="36px" className="object-cover" />
        </span>
        <span>Iris</span>
      </button>

      {open && (
        <div className="fixed inset-0 z-[80] flex items-end justify-end bg-graphite/18 px-3 py-3 backdrop-blur-sm md:px-8 md:py-8">
          <section className="flex h-[min(740px,92svh)] w-full max-w-[470px] flex-col overflow-hidden rounded-[28px] border border-graphite/10 bg-white shadow-[0_30px_110px_rgba(63,63,59,0.2)]">
            <header className="flex items-center justify-between border-b border-graphite/10 px-5 py-4">
              <div className="flex items-center gap-3">
                <div className="relative h-12 w-12 overflow-hidden rounded-full border border-graphite/10 bg-stone/14">
                  <Image src="/humanized/iris-atendente.png" alt="Iris" fill sizes="48px" className="object-cover" />
                </div>
                <div>
                  <p className="flex items-center gap-2 text-sm font-medium text-graphite">
                    Iris
                    <Sparkles className="h-3.5 w-3.5 text-brass" />
                  </p>
                  <p className="text-xs text-graphite/58">Atendimento LQF</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="grid h-10 w-10 place-items-center rounded-full border border-graphite/10 text-graphite/72 transition hover:bg-porcelain"
                aria-label="Fechar assistente Iris"
              >
                <X className="h-4 w-4" />
              </button>
            </header>

              <form onSubmit={startLead} className="flex min-h-0 flex-1 flex-col justify-between overflow-y-auto bg-[linear-gradient(180deg,#fff,#f8f7f4)] p-5">
                <div>
                  <p className="eyebrow">Atendimento pelo WhatsApp</p>
                  <h2 className="mt-4 text-3xl font-light leading-tight text-graphite">Antes de começar, preciso dos seus dados.</h2>
                  <p className="mt-4 text-sm leading-6 text-graphite/68">
                    Preencha seus dados para continuar o atendimento com a equipe LQF pelo WhatsApp.
                  </p>
                  <div className="mt-6 grid gap-3">
                    <input
                      value={name}
                      onChange={(event) => setName(event.target.value)}
                      required
                      placeholder="Nome"
                      aria-label="Nome"
                      pattern={".*\\S.*"}
                      maxLength={120}
                      className="h-12 rounded-2xl border border-graphite/10 bg-white px-4 text-sm outline-none focus:border-stone"
                    />
                    <input
                      value={company}
                      onChange={(event) => setCompany(event.target.value)}
                      required
                      placeholder="Nome da empresa"
                      aria-label="Nome da empresa"
                      autoComplete="organization"
                      pattern={".*\\S.*"}
                      maxLength={160}
                      className="h-12 rounded-2xl border border-graphite/10 bg-white px-4 text-sm outline-none focus:border-stone"
                    />
                    <input
                      value={email}
                      onChange={(event) => setEmail(event.target.value)}
                      required
                      type="email"
                      placeholder="E-mail"
                      aria-label="E-mail"
                      maxLength={254}
                      className="h-12 rounded-2xl border border-graphite/10 bg-white px-4 text-sm outline-none focus:border-stone"
                    />
                    <input
                      value={whatsapp}
                      onChange={(event) => setWhatsapp(formatBrazilianPhone(event.target.value))}
                      required
                      placeholder="WhatsApp com DDD"
                      aria-label="WhatsApp"
                      type="tel"
                      autoComplete="tel-national"
                      pattern={String.raw`\(\d{2}\) \d{4,5}-\d{4}`}
                      title="Informe o DDD e o número do WhatsApp. Exemplo: (11) 91234-5678."
                      className="h-12 rounded-2xl border border-graphite/10 bg-white px-4 text-sm outline-none focus:border-stone"
                    />
                  </div>
                  {error && <p className="mt-4 rounded-2xl bg-red-50 px-4 py-3 text-sm text-red-700">{error}</p>}
                </div>
                <button
                  type="submit"
                  className="mt-6 flex h-12 shrink-0 items-center justify-center gap-2 rounded-full bg-graphite px-5 text-sm font-medium text-white transition hover:bg-graphite/92 disabled:opacity-55"
                >
                  Continuar no WhatsApp
                </button>
              </form>
          </section>
        </div>
      )}
    </>
  );
}
