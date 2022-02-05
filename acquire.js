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

// eslint-disable-next-line no-unused-vars
async function LEGACYacquireInstances() {
	try {
		const agent = await createAgent();
		await agent.goto(nitterInstancesPage);
		await agent.waitForPaintingStable();
		const links = await agent.document.querySelectorAll("a");
		const nitterLinks = await getNitterLinks(links);
		const goodInstances = await getGoodInstances(nitterLinks);
		await agent.close();
		return goodInstances;
	} catch (error) {
		print(`Error: ${error}`);
	}
}
function acquireInstances() {
	return [
		"https://nitter.42l.fr/",
		"https://nitter.pussthecat.org/",
		"https://nitter.nixnet.services/",
		"https://nitter.fdn.fr/",
		"https://nitter.1d4.us/",
		"https://nitter.kavin.rocks/",
		"https://nitter.unixfox.eu/",
		"https://nitter.domain.glass/",
		"https://nitter.eu/",
		"https://nitter.namazso.eu/",
	];
}

module.exports = acquireInstances;
