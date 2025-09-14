const express = require("express");
const acquireInstances = require("./acquire");
// const morgan = require("morgan");
const { createAccessLog } = require("./logging");
const { instanceWithPath, print } = require("./util");
const { checkInterval } = require("./config");

async function serve() {
	const app = express();
	const port = process.env.PORT || 8888;
	// app.use(morgan("combined", { stream: createAccessLog() }));

	let instances = await acquireInstances();
	setInterval(async () => {
		instances = await acquireInstances();
	}, checkInterval);

	app.get("/api/goodInstances", (req, res) => {
		if (instances.length === 0) {
			return res.status(204).send("No instances are available");
		}
		res.status(200).json(instances);
	});

	app.get("/*", async (req, res) => {
		const selectedPath = await instanceWithPath(instances, req.path);
		return instances.length > 0
			? res.redirect(selectedPath)
			: res.sendStatus(204);
	});

	// Error handling middleware
	app.use((err, req, res) => {
		console.error(err);
		res.status(500).send("Internal Server Error");
	});

	app.listen(port, () => print(`Server running on ${port}`));
}

serve();
