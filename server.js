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
const { checkInterval, testInstances } = require("./config");
const testing = true;

async function serve() {
	const app = express();
	const port = process.env.PORT || 8888;
	app.use(morgan("combined", { stream: createAccessLog() }));

	let instances = testing ? testInstances : await acquireInstances();
	print({ instances });
	setInterval(async () => {
		instances = testing ? testInstances : await acquireInstances();
	}, checkInterval);

	app.get("/", (req, res) => {
		const { name, ts } = req.query;
		print({ name, ts });
		res.sendFile("index.html", { root: __dirname });
	});

	app.get("/api/goodInstances", (req, res) => {
		res.status(200).json(instances);
	});

	app.get("/api/randomInstance", (req, res) => {
		res.status(200).json(getRandomListItem(instances));
	});
	app.get("/favicon.ico", (req, res) => {
		res.sendFile("favicon.ico", { root: __dirname });
	});

	app.get("/*", async (req, res) => {
		// http://localhost:8888/?name=https://twitter.com/internetarchive?lang=en&ts=1622368240800
		const { name, ts } = req.query;
		print({ name, ts });
		const userRequest = checkForUrl(name);
		print({ userRequest });
		const selectedPath = await instanceWithPath(
			instances,
			checkForUrl(req.path)
		);
		/* eslint-disable indent */
		instances
			? print({ selectedPath }) //res.redirect(selectedPath)
			: res
					.status(204)
					.header("Content-type", "plain/text")
					.send("No instances are available");
	});

	app.listen(port, () => print(`Server running on ${port}`));
}

serve();
