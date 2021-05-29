const acquireInstances = require("./acquire");
const { print } = require("./util");

async function main() {
	const goodInstances = await acquireInstances();
	print(goodInstances);
}

main();
