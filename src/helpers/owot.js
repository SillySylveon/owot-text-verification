import { globalWindow } from "../runtime/global.js";

function onWorld() {
	const test1 = "w" in globalWindow;
	const test2 = "state" in globalWindow;
	const test3 = "Menu" in globalWindow;
	const test4 = "Modal" in globalWindow;
	const test5 = "OWOT" in globalWindow;
	const test6 = "Tile" in globalWindow;
	const test7 = document.querySelector("canvas") !== null;
	
	return test1 && test2 && test3 && test4 && test5 && test6 && test7;
}

export {
	onWorld
}