const express = require("express");
const acquireInstances = require("./acquire");
const morgan = require("morgan");
const { createAccessLog } = require("./logging");
const {
	checkForUrl,
	getRandomListItem,
	instanceWithPath,
	print,
} = require("./util");
const { checkInterval } = require("./config");

async function serve() {
	const app = express();
	const port = process.env.PORT || 8888;
	app.use(morgan("combined", { stream: createAccessLog() }));

	let instances = await acquireInstances();
	print({ instances });
	setInterval(async () => {
		instances = await acquireInstances();
	}, checkInterval);

	app.get("/", (req, res) => {
		res.sendFile("index.html", { root: __dirname });
	});

	app.get("/api/goodInstances", (req, res) => {
		res.status(200).json(instances);
	});

	app.get("/api/randomInstance", (req, res) => {
		res.status(200).json(getRandomListItem(instances));
	});

	app.get("/*", async (req, res) => {
		const selectedPath = await instanceWithPath(
			instances,
			checkForUrl(req.path)
		);
		/* eslint-disable indent */
		instances
			? res.redirect(selectedPath)
			: res
					.status(204)
					.header("Content-type", "plain/text")
					.send("No instances are available");
	});

	app.listen(port, () => print(`Server running on ${port}`));
}

serve();
