const examine = require("./examine");
const { getOrigin, print } = require("./util");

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
	"https://xcancel.com",
	"https://nitter.poast.org",
	"https://nitter.privacyredirect.com",
	"https://lightbrd.com",
	"https://nitter.space",
	"https://nitter.tiekoetter.com",
	"https://nuku.trabun.org",
	"https://nitter.lacontrevoie.fr",
	"https://nitter.nixnet.services",
	"https://nitter.fdn.fr",
	"https://nitter.1d4.us",
	"https://nitter.kavin.rocks",
	"https://nitter.unixfox.eu",
	"https://nitter.moomoo.me",
	"https://nitter.it",
	"https://twitter.censors.us",
	"https://twitter.owacon.moe",
	"https://nitter.fly.dev",
	"https://notabird.site",
	"https://nitter.weiler.rocks",
	"https://nitter.sethforprivacy.com",
	"https://nitter.cutelab.space",
	"https://nitter.nl",
	"https://nitter.mint.lgbt",
	"https://nitter.esmailelbob.xyz",
	"https://tw.artemislena.eu",
	"https://nitter.tiekoetter.com",
	"https://nitter.privacy.com.de",
	"https://nitter.poast.org",
	"https://nitter.bird.froth.zone",
	"https://twitter.dr460nf1r3.org",
	"https://nitter.garudalinux.org",
	"https://nitter.cz",
	"https://nitter.privacydev.net",
	"https://tweet.lambda.dance",
	"https://nitter.kylrth.com",
	"https://unofficialbird.com",
	"https://nitter.projectsegfau.lt",
	"https://nitter.eu.projectsegfau.lt",
	"https://singapore.unofficialbird.com",
	"https://canada.unofficialbird.com",
	"https://india.unofficialbird.com",
	"https://nederland.unofficialbird.com",
	"https://uk.unofficialbird.com",
	"https://nitter.privacytools.io",
	"https://nitter.sneed.network",
	"https://n.sneed.network",
	"https://nitter.smnz.de",
	"https://nitter.twei.space",
	"https://nitter.inpt.fr",
	"https://nitter.d420.de",
	"https://nitter.caioalonso.com",
	"https://nitter.at",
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
