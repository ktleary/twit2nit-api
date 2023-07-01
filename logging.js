const rfs = require("rotating-file-stream");
const { mkdirp } = require("mkdirp");
const { logFile, logInterval, logPath } = require("./config");

async function createAccessLog() {
	const logs = logPath;
	await mkdirp(logs);
	return rfs.createStream(logFile, {
		interval: logInterval,
		path: logs,
		compress: "gzip",
	});
}

module.exports = { createAccessLog };
