const { nitterTestUser } = require("./config");
const { getOrigin, print } = require("./util");
const isReachable = require("is-reachable");

const buildTestUrl = (url) => getOrigin(url).concat(nitterTestUser);

const examineInstance = async (instanceUrl) => {
	try {
		const testUrl = buildTestUrl(instanceUrl);
		const didReach = await isReachable(testUrl);
		print({ testUrl, didReach });
		print("-------");
		return didReach;
	} catch (err) {
		print(`Error: ${err}`);
		return false;
	}
};

module.exports = examineInstance;
