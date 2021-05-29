const createAgent = require("./agent");
const { nitterTestUser } = require("./config");
const { getOrigin, print } = require("./util");

const buildTestUrl = url => getOrigin(url).concat(nitterTestUser);

const statusOk = code => code > 199 && code < 300;

const examineInstance = async instanceUrl => {
	try {
		const agent = await createAgent();
		const testUrl = buildTestUrl(instanceUrl);
		print(`\n${testUrl}`);
		let resource = await agent.goto(testUrl, 10 * 1000);
		let statusCode = await resource.response.statusCode;
		print(statusCode);
		print("-------");
		await agent.close();
		return statusOk(statusCode);
	} catch (err) {
		print(`Error: ${err}`);
		return false;
	}
};

module.exports = examineInstance;
