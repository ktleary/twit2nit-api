const { freeze } = Object;

// const nitterInstancesPage = "http://localhost:5000/nitter.html";

const nitterInstancesPage = "https://github.com/zedeus/nitter/wiki/Instances";
const nitterTestUser = "/waybackmachine";

const testPages = freeze({
	badPage: "http://localhost:1337/bad",
	goodPage: "http://localhost:1337/good",
	liveUnstablePage: "https://nitter.jae.fi/waybackmachine",
	liveMoreStablePage: "https://nitter.pussthecat.org/waybackmachine",
});

module.exports = { nitterInstancesPage, nitterTestUser, testPages };
