import { Updater } from "./src/updater/index.js";
import * as UI from "./src/ui/index.js";

console.log(await Updater.fetch());
console.log(Updater.query());
const x = await UI.build();
x.createCallback("open", function() {
	console.log("opened");
});
x.createCallback("close", function() {
	console.log("closed");
});
x.createCallback("submit", function() {
	console.log("submitted");
});
x.createCallback("cancel", function() {
	console.log("canceled");
});
x.createCallback("tabChange", function() {
	console.log("tab changed to " + x.getTab());
});