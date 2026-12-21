export const navItems = [
	{ href: "/obras", label: "Obras" },
	{ href: "/#especialidades", label: "Especialidades" },
	{ href: "/#clientes", label: "Clientes" },
	{ href: "/#contato", label: "Contato" },
] as const;

export const credentials = [
	{ value: "2012", label: "Fundação" },
	{ value: "09", label: "Estados atendidos" },
	{ value: "100+", label: "Obras e paradas/ano" },
	{ value: "CREA / ART", label: "NR-13 · NR-35 · TIG" },
] as const;

export const portfolioPdf = "/downloads/portfolio-ferrinox.pdf";

export const specialties = [
	{
		num: "01",
		title: "Montagem mecânica industrial",
		norm: "PAR/ART",
	},
	{
		num: "02",
		title: "Tubulações e solda TIG",
		norm: "NR-13",
	},
	{
		num: "03",
		title: "Isolamento térmico",
		norm: "NR-18",
	},
	{
		num: "04",
		title: "Caldeiraria e estruturas",
		norm: "NR-18 · NR-35",
	},
	{
		num: "05",
		title: "Refrigeração e utilidades",
		norm: "NR-13",
	},
	{
		num: "06",
		title: "Manutenção e paradas",
		norm: "NR-35",
	},
] as const;

export const specialtyDetails = [
	{
		title: "Montagem mecânica industrial",
		text: "Montagem de equipamentos, suportação e interligações em plantas de alimentos, laticínios e utilidades.",
	},
	{
		title: "Tubulações e solda TIG inox/carbono",
		text: "Redes de processo, utilidades, vapor e amônia, com solda TIG e rastreabilidade de junta.",
	},
	{
		title: "Isolamento térmico industrial",
		text: "Remoção de isolamento antigo, lã de rocha e revestimento em inox polido em câmaras, tubulações e equipamentos.",
	},
	{
		title: "Caldeiraria e estruturas metálicas",
		text: "Fabricação e instalação de passarelas, escadas, plataformas de acesso e reforços estruturais.",
	},
	{
		title: "Refrigeração industrial e utilidades",
		text: "Reservatórios, separadores, compressores, condensadores, evaporadores, bombas e redes de água.",
	},
	{
		title: "Manutenção e paradas programadas",
		text: "Adequações NR-13, troca de tubulações e intervenções com equipe própria e engenheiro responsável.",
	},
] as const;

export const methodology = [
	{
		num: "01",
		title: "Diagnóstico técnico",
		text: "Levantamento em campo, leitura de projeto e definição de escopo, prazo e interferências da planta.",
	},
	{
		num: "02",
		title: "Planejamento e mobilização",
		text: "Equipe, soldadores, içamento, materiais e janela de parada alinhados com a operação do cliente.",
	},
	{
		num: "03",
		title: "Execução com SMS/NR",
		text: "Montagem, solda e isolamento com NR-13, NR-18 e NR-35, permissão de trabalho e supervisão de campo.",
	},
	{
		num: "04",
		title: "Entrega técnica e ART",
		text: "Comissionamento, documentação da obra e ART/CREA quando o escopo exige responsável técnico.",
	},
] as const;

export const states = ["GO", "MT", "MG", "SP", "DF", "RS", "SC", "PE", "RJ"] as const;
