export type Discipline =
	| "refrigeracao"
	| "tubulacao"
	| "isolamento"
	| "estruturas";

export interface Work {
	id: string;
	title: string;
	client: string;
	location: string;
	duration: string | null;
	crew?: string;
	discipline: Discipline;
	disciplineLabel: string;
	photo: string;
	photoAlt: string;
	captionLeft: string;
	captionRight: string;
	summary: string;
}

export const disciplines: { id: "todas" | Discipline; label: string }[] = [
	{ id: "todas", label: "Todas" },
	{ id: "refrigeracao", label: "Refrigeração & Amônia" },
	{ id: "tubulacao", label: "Tubulação & Utilidades" },
	{ id: "isolamento", label: "Isolamento Térmico" },
	{ id: "estruturas", label: "Estruturas & Adequação NR" },
];

export const works: Work[] = [
	{
		id: "01",
		title: "Instalação de condensador de refrigeração",
		client: "BRF",
		location: "Rio Verde/GO",
		duration: "3 meses",
		discipline: "refrigeracao",
		disciplineLabel: "Refrigeração & Amônia",
		photo: "/images/condensador_a.jpg",
		photoAlt:
			"Içamento de condensador evaporativo durante instalação em planta industrial",
		captionLeft: "OBRA 01 · CONDENSADOR DE REFRIGERAÇÃO",
		captionRight: "BRF · RIO VERDE/GO",
		summary:
			"Instalação do condensador, interligação das tubulações e isolamento térmico da rede, com execução da plataforma de acesso ao equipamento.",
	},
	{
		id: "02",
		title: "Isolamento térmico de câmara de secagem",
		client: "Itambé",
		location: "Goiânia/GO",
		duration: null,
		discipline: "isolamento",
		disciplineLabel: "Isolamento Térmico",
		photo: "/images/itambe.jpg",
		photoAlt:
			"Câmara de secagem com isolamento e plataformas de acesso na planta Itambé em Goiânia",
		captionLeft: "OBRA 02 · CÂMARA DE SECAGEM",
		captionRight: "ITAMBÉ · GOIÂNIA/GO",
		summary:
			"Remoção do isolamento térmico anterior e fabricação e instalação de 288 m² de isolamento na câmara de secagem, com lã de rocha e revestimento em inox polido.",
	},
	{
		id: "03",
		title: "Reservatório, separador e compressor de amônia – Túnel TRV",
		client: "Minerva Foods",
		location: "Palmeiras de Goiás/GO",
		duration: "4 meses",
		crew: "14 colaboradores",
		discipline: "refrigeracao",
		disciplineLabel: "Refrigeração & Amônia",
		photo: "/images/ri_reservatorio.jpg",
		photoAlt:
			"Reservatório de amônia e tubulações do túnel TRV na Minerva Foods em Palmeiras de Goiás",
		captionLeft: "OBRA 03 · RESERVATÓRIO DE AMÔNIA · TÚNEL TRV",
		captionRight: "MINERVA FOODS · PALMEIRAS DE GOIÁS/GO",
		summary:
			"Instalação do reservatório de amônia e das tubulações de alimentação do túnel TRV, com isolamento térmico da rede; montagem do separador de líquido, do compressor de amônia da sala de máquinas e da linha de sucção do TRV.",
	},
	{
		id: "04",
		title: "Instalação de bomba de água de utilidades",
		client: "BRF",
		location: "Mineiros/GO",
		duration: "2 dias",
		crew: "3 colaboradores",
		discipline: "tubulacao",
		disciplineLabel: "Tubulação & Utilidades",
		photo: "/images/bomba.jpg",
		photoAlt:
			"Montagem de bomba de água de utilidades em casa de máquinas industrial",
		captionLeft: "OBRA 04 · BOMBA DE ÁGUA DE UTILIDADES",
		captionRight: "BRF · MINEIROS/GO",
		summary:
			"Instalação da bomba de água da rede de utilidades, com alinhamento, interligação e entrega em condição operacional.",
	},
	{
		id: "05",
		title: "Passarelas, escadas NR-18 e rede hidráulica",
		client: "Marfrig",
		location: "Promissão/SP",
		duration: null,
		discipline: "estruturas",
		disciplineLabel: "Estruturas & Adequação NR",
		photo: "/images/minerva_cond_a.jpg",
		photoAlt:
			"Equipe Ferrinox em plataforma de acesso durante montagem de tubulações e guarda-corpos",
		captionLeft: "OBRA 05 · REGISTRO DE CAMPO · ACESSO E TUBULAÇÃO",
		captionRight: "MARFRIG · PROMISSÃO/SP",
		summary:
			"Fabricação e instalação de passarelas, adequação de escadas conforme a NR-18 e montagem mecânica da rede hidráulica de utilidades.",
	},
	{
		id: "06",
		title: "Adequações de frio e utilidades de refrigeração",
		client: "Kalter Refrigeração",
		location: "Uberlândia/MG · Rio Verde/GO · Lucas do Rio Verde/MT",
		duration: null,
		discipline: "refrigeracao",
		disciplineLabel: "Refrigeração & Amônia",
		photo: "/images/morris_a.jpg",
		photoAlt:
			"Equipamento de processo com tubulações isoladas em sala de máquinas industrial",
		captionLeft: "OBRA 06 · REGISTRO DE CAMPO · SALA DE MÁQUINAS",
		captionRight: "KALTER REFRIGERAÇÃO",
		summary:
			"Adequações de frio para o projeto de refrigeração e utilidades, com montagem mecânica nas plantas atendidas pela Kalter.",
	},
	{
		id: "07",
		title: "Túnel de congelamento e isolamento de equipamentos",
		client: "Mebrafe",
		location: "Brasília/DF · Nova Mutum/MT",
		duration: null,
		discipline: "isolamento",
		disciplineLabel: "Isolamento Térmico",
		photo: "/images/isolamento_b.jpg",
		photoAlt:
			"Tubulações industriais com isolamento térmico em alumínio e instrumentação",
		captionLeft: "OBRA 07 · REGISTRO DE CAMPO · ISOLAMENTO TÉRMICO",
		captionRight: "MEBRAFE",
		summary:
			"Montagem mecânica do túnel de congelamento, execução do aditivo do túnel e isolamento térmico dos equipamentos.",
	},
	{
		id: "08",
		title: "Adequação NR-13 de tubulações e conexões de vapor",
		client: "Seara",
		location: "Uberaba/MG",
		duration: null,
		discipline: "estruturas",
		disciplineLabel: "Estruturas & Adequação NR",
		photo: "/images/solda_tig.jpg",
		photoAlt: "Cordão de solda TIG em tubulação de aço inoxidável",
		captionLeft: "OBRA 08 · SOLDA TIG · ADEQUAÇÃO NR-13",
		captionRight: "SEARA · UBERABA/MG",
		summary:
			"Adequação NR-13 das tubulações e conexões de vapor, com corte, solda e recomposição da linha.",
	},
];

export const featuredWork = works[2];

export function formatDuration(duration: string | null): string {
	return duration ?? "—";
}
