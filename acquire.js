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

const manualInstances = [];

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
