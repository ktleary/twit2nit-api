const rfs = require("rotating-file-stream");
const mkdirp = require("mkdirp");
const { logFile, logInterval, logPath } = require("./config");

const createAccessLog = () => {
	const logs = logPath;
	mkdirp(logs);
	return rfs.createStream(logFile, {
		interval: logInterval,
		path: logs,
		compress: "gzip",
	});
};

module.exports = { createAccessLog };
