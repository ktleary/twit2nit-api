const { floor, random } = Math;
const print = x => console.log(x);
const newURL = url => new URL(url);

const randomListItem = list => floor(random() * list.length);
// Function getRandomListItem :: (Array) -> String
const getRandomListItem = list => list[randomListItem(list)];
const instanceWithPath = (instances, path) =>
	instances.length && getRandomListItem(instances).concat(path);

const getOrigin = url => newURL(url).origin;

module.exports = {
	getOrigin,
	getRandomListItem,
	instanceWithPath,
	newURL,
	print,
};
