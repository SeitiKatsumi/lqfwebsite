// playwright-cli run-code --filename deploy/qa-whatsapp.js
async (page) => {
  const base = new URL(page.url()).origin;
  let irisRequests = 0;
  let savedProject;
  let rejectSave = true;
  await page.route("**/api/iris**", async (route) => {
    irisRequests++;
    await route.abort();
  });
  await page.route("https://wa.me/**", (route) => route.fulfill({ contentType: "text/html", body: "WhatsApp navigation intercepted for QA" }));
  await page.route("**/api/contact", async (route) => {
    savedProject = route.request().postDataJSON();
    await route.fulfill({ status: rejectSave ? 503 : 200, json: rejectSave ? { error: "Falha simulada" } : { message: "Projeto registrado" } });
  });
  await page.goto(base);
  // Existing browsers must also see the intake instead of reopening an old chat.
  await page.evaluate(() => {
    localStorage.setItem("webchat:58a21f4a4ee6c10f10dd57b1", JSON.stringify({ visitorId: "d7fe4a0d-d060-423f-891e-9e7aa39d0d22", name: "Sessão anterior" }));
  });
  await page.reload();
  await page.getByRole("button", { name: "Abrir assistente Iris" }).click();
  await page.getByRole("textbox", { name: "Nome", exact: true }).fill("João & Maria");
  await page.getByRole("textbox", { name: "E-mail", exact: true }).fill("qa+site@example.com");
  const phone = page.getByRole("textbox", { name: "WhatsApp", exact: true });
  await phone.pressSequentially("11912345678999");
  if (await phone.inputValue() !== "(11) 91234-5678" || !await phone.evaluate((input) => input.validity.valid)) throw new Error("Invalid phone mask or digit limit");
  await phone.fill("1191234");
  if (await phone.evaluate((input) => input.validity.valid)) throw new Error("Incomplete phone accepted");
  await phone.fill("+55 (11) 91234-5678");
  if (await phone.inputValue() !== "(11) 91234-5678") throw new Error("Country code was not normalized");
  const company = page.getByRole("textbox", { name: "Nome da empresa", exact: true });
  await page.getByRole("button", { name: "Continuar no WhatsApp" }).click();
  if (await company.evaluate((input) => input.validity.valid)) throw new Error("Company must be required");
  await company.fill("Ação + Beleza");
  for (const viewport of [{ width: 1440, height: 900 }, { width: 390, height: 660 }]) {
    await page.setViewportSize(viewport);
    await page.getByRole("button", { name: "Continuar no WhatsApp" }).scrollIntoViewIfNeeded();
    if (await page.evaluate(() => document.documentElement.scrollWidth > innerWidth)) throw new Error("Horizontal overflow");
    await page.screenshot({ path: `qa-screenshots/whatsapp-${viewport.width}.png` });
  }
  await page.getByRole("button", { name: "Continuar no WhatsApp" }).click();
  await page.waitForURL("https://wa.me/**");
  let url = new URL(page.url());
  let message = url.searchParams.get("text");
  if (url.pathname !== "/5517991185880" || !message.startsWith("Olá, vim do site") || !message.includes("Empresa: Ação + Beleza") || !message.includes("E-mail: qa+site@example.com") || !message.includes("WhatsApp: (11) 91234-5678")) throw new Error("Incorrect Iris WhatsApp link");
  if (irisRequests) throw new Error("Intake still contacted the web chat");
  await page.goto(`${base}/contato#formulario`);
  await page.getByRole("textbox", { name: "Nome", exact: true }).fill("João & Maria");
  await page.getByRole("textbox", { name: "Empresa", exact: true }).fill("Ação + Beleza");
  await page.getByRole("textbox", { name: "E-mail", exact: true }).fill("qa+site@example.com");
  await page.getByRole("textbox", { name: "Telefone / WhatsApp", exact: true }).fill("+12025550199");
  await page.getByRole("textbox", { name: "Mensagem", exact: true }).fill("Linha facial? 100% vegana #1");
  await page.getByRole("textbox", { name: "Volume estimado", exact: true }).fill("3.000 unidades");
  await page.getByRole("button", { name: "Continuar no WhatsApp" }).click();
  await page.getByText("Falha simulada", { exact: true }).waitFor();
  if (!page.url().startsWith(base) || await page.getByRole("textbox", { name: "Empresa", exact: true }).inputValue() !== "Ação + Beleza") throw new Error("Failed save lost data or redirected");
  rejectSave = false;
  await page.getByRole("button", { name: "Continuar no WhatsApp" }).click();
  await page.waitForURL("https://wa.me/**");
  url = new URL(page.url());
  message = url.searchParams.get("text");
  if (url.pathname !== "/5517991185880" || !message.includes("Volume estimado: 3.000 unidades") || !message.includes("Mensagem: Linha facial? 100% vegana #1") || !message.includes("Categoria de interesse: Capilar") || savedProject.company !== "Ação + Beleza") throw new Error("Incorrect contact form handoff");
  console.log("WhatsApp UI checks passed: both forms, destination, greeting, all fields, existing session, validation, save failure and mobile.");
}
