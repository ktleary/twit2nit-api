const test = require("ava");
const { checkForUrl, getPathFromUrl, isUrl } = require("./util");

test("it should be true for a twitter url", (t) => {
	const wellFormedUrl =
		"https://twitter.com/internetarchive/status/1386423512810721284?lang=en";
	const result = isUrl(wellFormedUrl);
	t.true(result === true);
});

test("it should be false for a twitter url", (t) => {
	const malformedUrl = "/internetarchive/status/1386423512810721284?lang=en";
	const result = isUrl(malformedUrl);
	t.true(result === false);
});


test("it should return the handle pathname", (t) => {
	// note pathname does not include querystring
	const wellFormedUrl =
		"https://twitter.com/internetarchive/?lang=en";
	const expectPath = "/internetarchive/";
	const pathname = getPathFromUrl(wellFormedUrl);
	t.true(pathname === expectPath);
});

test("it should return the status pathname", (t) => {
	// note pathname does not include querystring
	const wellFormedUrl =
		"https://twitter.com/internetarchive/status/1386423512810721284?lang=en";
	const expectPath = "/internetarchive/status/1386423512810721284";
	const pathname = getPathFromUrl(wellFormedUrl);
	t.true(pathname === expectPath);
});

test("it should return the pathname if it is a URL", (t) => {
	const wellFormedUrl =
		"https://twitter.com/internetarchive/status/1386423512810721284?lang=en";
	const expectPath = "/internetarchive/status/1386423512810721284";
	const pathname = checkForUrl(wellFormedUrl);
	t.true(pathname === expectPath);
});

test("it should return the user supplied handle", (t) => {
	const handle = "internetarchive";
	const result = checkForUrl(handle);
	t.true(result === handle);
});

test("it should return the user supplied status", (t) => {
	const status = "/waybackmachine/status/1327056502452936705";
	const result = checkForUrl(status);
	t.true(result === status);
});
