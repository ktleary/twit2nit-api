const createAgent = require("./agent");
const examine = require("./examine");
const { getOrigin, print } = require("./util");
const { nitterInstancesPage } = require("./config");

const certLinkText = "ssllabs";

const isCertLink = (link) => link.indexOf(certLinkText) > -1;

const getNitterLinks = async (links) => {
	const instancesStart = "#list-of-public-nitter-instances";
	const instancesEnd = "#tor-hidden-service";
	const nitterLinks = [];
	let started = false;
	let finished = false;
	for (const link of links) {
		const url = await link.getAttribute("href");
		if (url === instancesEnd) finished = true;
		if (started && !finished && !isCertLink(url)) nitterLinks.push(url);
		if (url === instancesStart) started = true;
	}
	print({ nitterLinks });
	return nitterLinks;
};

const getGoodInstances = async (nitterLinks) => {
	const goodInstances = [];
	for (const nitterLink of nitterLinks) {
		const result = await examine(nitterLink);
		result
			? goodInstances.push(getOrigin(nitterLink))
			: print(`Bad status on ${nitterLink}: ${result} \n`);
	}
	return goodInstances;
};

const manualInstances = [
	"https://nitter.42l.fr",
	"https://nitter.pussthecat.org",
	"https://nitter.fdn.fr",
	"https://nitter.1d4.us",
	"https://nitter.kavin.rocks",
	"https://nitter.unixfox.eu",
	"https://nitter.domain.glass",
	"https://nitter.eu",
	"https://nitter.namazso.eu",
	"https://nitter.namazso.eu",
	"https://nitter.actionsack.com",
	"https://nitter.moomoo.me",
	"https://bird.trom.tf",
	"https://nitter.it",
	"https://nitter.grimneko.de",
	"https://n.hyperborea.cloud",
	"https://nitter.ca",
	"https://twitter.076.ne.jp",
	"https://nitter.mstdn.social",
	"https://nitter.fly.dev",
	"https://notabird.site",
	"https://nitter.weiler.rocks",
	"https://nitter.silkky.cloud",
	"https://nitter.sethforprivacy.com",
	"https://nitter.cutelab.space",
	"https://nitter.nl",
	"https://nitter.mint.lgbt",
	"https://nitter.tokhmi.xyz",
	"https://nitter.bus-hit.me",
	"https://fuckthesacklers.network",
	"https://nitter.govt.land",
	"https://nitter.datatunnel.xyz",
	"https://nitter.esmailelbob.xyz",
];

// eslint-disable-next-line no-unused-vars
async function acquireInstances() {
	try {
		const nitterLinks = manualInstances;
		const goodInstances = await getGoodInstances(nitterLinks);
		return goodInstances;
	} catch (error) {
		print(`Error: ${error}`);
	}
}

module.exports = acquireInstances;
