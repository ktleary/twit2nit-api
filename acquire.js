const agent = require("secret-agent");
const examine = require("./examine");
const { print } = require("./util");
const { nitterInstancesPage } = require("./config");

// const processText = x => print(x);

const certLinkText = "ssllabs";

const isCertLink = link => link.indexOf(certLinkText) > -1;

const getNitterLinks = async links => {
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
	return nitterLinks;
};

(async () => {
	await agent.configure({
		browserEmulatorId: "chrome-latest",
		blockedResourceTypes: ["All"],
	});
	await agent.goto(nitterInstancesPage);
	await agent.waitForPaintingStable();

	print("\n-- PRINTING location.href ---------");
	print(await agent.url);

	const links = await agent.document.querySelectorAll("a");
	const nitterLinks = await getNitterLinks(links);

	nitterLinks.forEach(async nitterLink => await examine(nitterLink));

	await agent.close();
})();

/*
See examples such as: github.com/ulixee/secret-agent/blob/main/examples/news.ycombinator.com.ts
*/
