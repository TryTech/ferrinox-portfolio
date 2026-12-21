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
	{ id: "refrigeracao", label: "Refrigeração e amônia" },
	{ id: "tubulacao", label: "Tubulação e utilidades" },
	{ id: "isolamento", label: "Isolamento térmico" },
	{ id: "estruturas", label: "Estruturas e adequação NR" },
];

export const works: Work[] = [
	{
		id: "01",
		title: "Instalação de condensador de refrigeração",
		client: "BRF",
		location: "Rio Verde/GO",
		duration: "3 meses",
		discipline: "refrigeracao",
		disciplineLabel: "Refrigeração e amônia",
		photo: "/images/condensador_a.jpg",
		photoAlt:
			"Içamento de condensador evaporativo durante instalação em planta industrial",
		captionLeft: "Obra 01, condensador de refrigeração",
		captionRight: "BRF, Rio Verde/GO",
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
		disciplineLabel: "Isolamento térmico",
		photo: "/images/itambe.jpg",
		photoAlt:
			"Câmara de secagem com isolamento e plataformas de acesso na planta Itambé em Goiânia",
		captionLeft: "Obra 02, câmara de secagem",
		captionRight: "Itambé, Goiânia/GO",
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
		disciplineLabel: "Refrigeração e amônia",
		photo: "/images/ri_reservatorio.jpg",
		photoAlt:
			"Reservatório de amônia e tubulações do túnel TRV na Minerva Foods em Palmeiras de Goiás",
		captionLeft: "Obra 03, reservatório de amônia, túnel TRV",
		captionRight: "Minerva Foods, Palmeiras de Goiás/GO",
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
		disciplineLabel: "Tubulação e utilidades",
		photo: "/images/bomba.jpg",
		photoAlt:
			"Montagem de bomba de água de utilidades em casa de máquinas industrial",
		captionLeft: "Obra 04, bomba de água de utilidades",
		captionRight: "BRF, Mineiros/GO",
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
		disciplineLabel: "Estruturas e adequação NR",
		photo: "/images/minerva_cond_a.jpg",
		photoAlt:
			"Equipe Ferrinox em plataforma de acesso durante montagem de tubulações e guarda-corpos",
		captionLeft: "Obra 05, registro de campo, acesso e tubulação",
		captionRight: "Marfrig, Promissão/SP",
		summary:
			"Fabricação e instalação de passarelas, adequação de escadas conforme a NR-18 e montagem mecânica da rede hidráulica de utilidades.",
	},
	{
		id: "06",
		title: "Adequações de frio e utilidades de refrigeração",
		client: "Kalter Refrigeração",
		location: "Uberlândia/MG, Rio Verde/GO e Lucas do Rio Verde/MT",
		duration: null,
		discipline: "refrigeracao",
		disciplineLabel: "Refrigeração e amônia",
		photo: "/images/morris_a.jpg",
		photoAlt:
			"Equipamento de processo com tubulações isoladas em sala de máquinas industrial",
		captionLeft: "Obra 06, registro de campo, sala de máquinas",
		captionRight: "Kalter Refrigeração",
		summary:
			"Adequações de frio para o projeto de refrigeração e utilidades, com montagem mecânica nas plantas atendidas pela Kalter.",
	},
	{
		id: "07",
		title: "Túnel de congelamento e isolamento de equipamentos",
		client: "Mebrafe",
		location: "Brasília/DF e Nova Mutum/MT",
		duration: null,
		discipline: "isolamento",
		disciplineLabel: "Isolamento térmico",
		photo: "/images/isolamento_b.jpg",
		photoAlt:
			"Tubulações industriais com isolamento térmico em alumínio e instrumentação",
		captionLeft: "Obra 07, registro de campo, isolamento térmico",
		captionRight: "Mebrafe",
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
		disciplineLabel: "Estruturas e adequação NR",
		photo: "/images/solda_tig.jpg",
		photoAlt: "Cordão de solda TIG em tubulação de aço inoxidável",
		captionLeft: "Obra 08, solda TIG, adequação NR-13",
		captionRight: "Seara, Uberaba/MG",
		summary:
			"Adequação NR-13 das tubulações e conexões de vapor, com corte, solda e recomposição da linha.",
	},
];

export const featuredWork = works[2];

export function formatDuration(duration: string | null): string {
	return duration ?? "—";
}
