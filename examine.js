const { Agent } = require("secret-agent");
const { nitterTestUser } = require("./config");
const { freeze } = Object;
const { newURL, print } = require("./util");

// 429 Too Many Requests (e.g. nitter.jae.fi/waybackmachine)
// secretagent.dev/docs/advanced/resource-response (headers, statusCode, statusText, text(), json())
// github.com/ulixee/secret-agent/issues/153 (statusCode)

// eslint-disable-next-line no-unused-vars
const testPages = freeze({
	badPage: "http://localhost:1337/bad",
	goodPage: "http://localhost:1337/good",
	liveUnstablePage: "https://nitter.jae.fi/waybackmachine",
	liveMoreStablePage: "https://nitter.pussthecat.org/waybackmachine",
});

const getOrigin = url => newURL(url).origin;

const buildTestUrl = url => getOrigin(url).concat(nitterTestUser);
const statusOk = code => code > 199 && code < 300;

const examineInstance = async instanceUrl => {
	try {
		const agent = await new Agent({
			showReplay: false,
			browserEmulatorId: "chrome-latest",
			blockedResourceTypes: ["All"],
		});
		const testUrl = buildTestUrl(instanceUrl);
		print({ testUrl });
		let resource = await agent.goto(testUrl);
		let statusCode = await resource.response.statusCode;
		print(statusCode);
		print("-------------------------------------");
		await agent.close();
		return statusOk(statusCode);
	} catch (err) {
		print(`Error: ${err}`);
		return false;
	}

	// print("\n-- PRINTING location.href ---------");
	// print(await agent.url);

	// await agent.waitForPaintingStable();

	// return statusOk(statusCode);
};

module.exports = examineInstance;
