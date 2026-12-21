import type { APIRoute } from "astro";

export const prerender = false;

const DISCIPLINES = [
	"Montagem mecânica industrial",
	"Tubulações e solda TIG",
	"Isolamento térmico",
	"Caldeiraria e estruturas metálicas",
	"Refrigeração industrial e utilidades",
	"Manutenção e paradas programadas",
] as const;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

interface QuotePayload {
	nome?: unknown;
	empresa?: unknown;
	email?: unknown;
	telefone?: unknown;
	local?: unknown;
	disciplina?: unknown;
	escopo?: unknown;
	website?: unknown;
}

function asText(value: unknown): string {
	return typeof value === "string" ? value.trim() : "";
}

function json(body: unknown, status = 200): Response {
	return new Response(JSON.stringify(body), {
		status,
		headers: {
			"Content-Type": "application/json; charset=utf-8",
			"Cache-Control": "no-store",
		},
	});
}

function protocolId(now: Date): string {
	const stamp = now.toISOString().slice(0, 10).replaceAll("-", "");
	const bytes = new Uint8Array(3);
	crypto.getRandomValues(bytes);
	const suffix = Array.from(bytes, (byte) => byte.toString(16).padStart(2, "0"))
		.join("")
		.toUpperCase();
	return `FX-${stamp}-${suffix}`;
}

export const POST: APIRoute = async ({ request }) => {
	const contentType = request.headers.get("content-type") || "";
	if (!contentType.includes("application/json")) {
		return json({ ok: false, error: "Envie o briefing em JSON." }, 415);
	}

	let payload: QuotePayload;
	try {
		payload = (await request.json()) as QuotePayload;
	} catch {
		return json({ ok: false, error: "Não foi possível ler o briefing." }, 400);
	}

	if (asText(payload.website)) {
		return json({ ok: false, error: "Solicitação recusada." }, 400);
	}

	const nome = asText(payload.nome);
	const empresa = asText(payload.empresa);
	const email = asText(payload.email);
	const telefone = asText(payload.telefone);
	const local = asText(payload.local);
	const disciplina = asText(payload.disciplina);
	const escopo = asText(payload.escopo);

	const errors: string[] = [];
	if (nome.length < 2 || nome.length > 120) errors.push("Informe o nome.");
	if (empresa.length < 2 || empresa.length > 160) errors.push("Informe a empresa.");
	if (!EMAIL_PATTERN.test(email) || email.length > 160) errors.push("Informe um e-mail válido.");
	if (telefone.length > 40) errors.push("Telefone acima do limite.");
	if (local.length > 80) errors.push("Cidade/UF acima do limite.");
	if (!DISCIPLINES.includes(disciplina as (typeof DISCIPLINES)[number])) {
		errors.push("Selecione a disciplina.");
	}
	if (escopo.length < 10 || escopo.length > 4000) {
		errors.push("Descreva o escopo da obra.");
	}

	if (errors.length > 0) {
		return json({ ok: false, error: errors[0], errors }, 400);
	}

	const timestamp = new Date();
	return json({
		ok: true,
		protocol: protocolId(timestamp),
		timestamp: timestamp.toISOString(),
		message:
			"Briefing validado. Envie o protocolo e o escopo para ferrinox.vendas@gmail.com.",
		brief: {
			nome,
			empresa,
			email,
			telefone,
			local,
			disciplina,
			escopo,
		},
	});
};
