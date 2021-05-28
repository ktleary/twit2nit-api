const acquireInstances = require("./index");
const { print } = require("./util");

async function main() {
	const goodInstances = await acquireInstances();
	print(goodInstances);
}

main();
