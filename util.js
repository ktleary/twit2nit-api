const { floor, random } = Math;
const print = (x) => console.log(x);
const newURL = (url) => new URL(url);

const randomListItem = (list) => floor(random() * list.length);
// Function getRandomListItem :: (Array) -> String
const getRandomListItem = (list) => list[randomListItem(list)];
const instanceWithPath = (instances, path) =>
	instances && instances.length && getRandomListItem(instances).concat(path);

const getOrigin = (url) => newURL(url).origin;

const getPathFromUrl = (url) => {
	try {
		const parsed = newURL(url);
		const pathname = parsed.pathname;
		return pathname || "";
	} catch (e) {
		print(e);
		return "";
	}
};

const isUrl = (xs) => {
	try {
		newURL(xs);
		return true;
	} catch (e) {
		return false;
	}
};

const removeLeadingSlash = (pathname) => {
	return pathname.charAt(0) === "/" ? pathname.slice(1) : pathname;
};

const checkForUrl = (maybeUrl) => {
	if (maybeUrl.indexOf("http") === -1) return maybeUrl;
	//remove initial slash from req.path
	const unslashed = removeLeadingSlash(maybeUrl);
	if (!isUrl(unslashed)) return maybeUrl;
	const pathname = getPathFromUrl(unslashed);
	return pathname || maybeUrl;
};

module.exports = {
	checkForUrl,
	getOrigin,
	getPathFromUrl,
	getRandomListItem,
	instanceWithPath,
	isUrl,
	newURL,
	print,
	removeLeadingSlash,
};
