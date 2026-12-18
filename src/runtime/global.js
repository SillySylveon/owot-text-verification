import { userScript } from "./get_runtime.js";

let globalWindow;
if (userScript) {
	globalWindow = unsafeWindow;
} else {
	globalWindow = window;
}

export {
	globalWindow
};