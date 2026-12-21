export interface ClientLogo {
	index: string;
	name: string;
	file: string;
	cities: string[];
	citiesLabel: string;
}

export const clients: ClientLogo[] = [
	{
		index: "01",
		name: "BRF",
		file: "/client-logos/brf.svg",
		cities: [
			"Rio Verde/GO",
			"Buriti Alegre/GO",
			"Jataí/GO",
			"Mineiros/GO",
			"Lucas do Rio Verde/MT",
			"Uberlândia/MG",
			"Arroio do Meio/RS",
			"Nova Santa Rita/RS",
			"Concórdia/SC",
			"Vitória de Santo Antão/PE",
			"Campinas/SP",
			"Jundiaí/SP",
			"Embu das Artes/SP",
			"Duque de Caxias/RJ",
		],
		citiesLabel: "14 plantas, GO, MT, MG, RS, SC, PE, SP e RJ",
	},
	{
		index: "02",
		name: "Minerva Foods",
		file: "/client-logos/minerva.svg",
		cities: ["Palmeiras de Goiás/GO"],
		citiesLabel: "Palmeiras de Goiás/GO",
	},
	{
		index: "03",
		name: "Marfrig",
		file: "/client-logos/marfrig.svg",
		cities: ["Promissão/SP"],
		citiesLabel: "Promissão/SP",
	},
	{
		index: "04",
		name: "JBS",
		file: "/client-logos/jbs.svg",
		cities: ["Confresa/MT", "Juara/MT"],
		citiesLabel: "Confresa/MT e Juara/MT",
	},
	{
		index: "05",
		name: "Seara",
		file: "/client-logos/seara.svg",
		cities: ["Uberaba/MG", "Nuporanga/SP"],
		citiesLabel: "Uberaba/MG e Nuporanga/SP",
	},
	{
		index: "06",
		name: "Kalter Refrigeração",
		file: "/client-logos/kalter.png",
		cities: ["Uberlândia/MG", "Rio Verde/GO", "Lucas do Rio Verde/MT"],
		citiesLabel: "Uberlândia/MG, Rio Verde/GO e Lucas do Rio Verde/MT",
	},
	{
		index: "07",
		name: "Argus",
		file: "/client-logos/argus.svg",
		cities: ["Conceição do Mato Dentro/MG", "Catalão/GO"],
		citiesLabel: "Conceição do Mato Dentro/MG e Catalão/GO",
	},
	{
		index: "08",
		name: "Itambé",
		file: "/client-logos/itambe.svg",
		cities: ["Goiânia/GO"],
		citiesLabel: "Goiânia/GO",
	},
	{
		index: "09",
		name: "Mebrafe",
		file: "/client-logos/mebrafe.png",
		cities: ["Brasília/DF", "Nova Mutum/MT", "Lucas do Rio Verde/MT"],
		citiesLabel: "Brasília/DF, Nova Mutum/MT e Lucas do Rio Verde/MT",
	},
	{
		index: "10",
		name: "Lactalis",
		file: "/client-logos/lactalis.png",
		cities: ["Araras/SP"],
		citiesLabel: "Araras/SP",
	},
	{
		index: "11",
		name: "Güntner",
		file: "/client-logos/guntner.png",
		cities: ["Rio Verde/GO"],
		citiesLabel: "Rio Verde/GO",
	},
	{
		index: "12",
		name: "TBJ Engenharia",
		file: "/client-logos/tbj.png",
		cities: ["Rio Verde/GO"],
		citiesLabel: "Rio Verde/GO",
	},
];
