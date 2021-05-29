const { freeze } = Object;

// const nitterInstancesPage = "http://localhost:5000/nitter.html";

const nitterInstancesPage = "https://github.com/zedeus/nitter/wiki/Instances";
const nitterTestUser = "/internetarchive";

const checkInterval = 1000 * 60 * 5;
const logFile = "access.log";
const logInterval = "1d";
const logPath = __dirname + "/logs";

const testPages = freeze({
	badPage: "http://localhost:1337/bad",
	goodPage: "http://localhost:1337/good",
	liveUnstablePage: "https://nitter.jae.fi/internetarchive",
	liveMoreStablePage: "https://nitter.pussthecat.org/internetarchive",
});

module.exports = {
	checkInterval,
	logFile,
	logInterval,
	logPath,
	nitterInstancesPage,
	nitterTestUser,
	testPages,
};
