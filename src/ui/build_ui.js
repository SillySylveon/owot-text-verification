import { onWorld } from "../helpers/owot.js";
import { globalWindow } from "../runtime/global.js";
import signTextHTML from "./static/sign_text.html";
import verifyTextHTML from "./static/verify_text.html";
import manageKeysHTML from "./static/manage_keys.html";
import optionsHTML from "./static/options.html";

const tabData = [
	["Sign text", signTextHTML],
	["Verify text", verifyTextHTML],
	["Manage keys", manageKeysHTML],
	["Options", optionsHTML]
];

let callbackSubmit = null,
	  callbackCancel = null;

const submitArea = document.createElement("div");
submitArea.innerHTML = `<button style="padding-left: 11px; padding-right: 11px;">Go</button> or <span style="color: blue; text-decoration: underline; cursor: pointer;">cancel</span>`;
submitArea.querySelector("button").onclick = function() {
	if (typeof callbackCancel === "function") {
		callbackCancel.apply(this, arguments);
	}
};
submitArea.querySelector("span").onclick = function() {
	if (typeof callbackCancel === "function") {
		callbackCancel.apply(this, arguments);
	}
};

function _buildUI(submitCall, cancelCall) {
	callbackSubmit = submitCall;
	callbackCancel = cancelCall;
	const ui = new globalWindow.Modal();
    ui.setMinimumSize(350, 100);
    ui.setMaximumSize(500, 500);
	for (let i = 0; i < tabData.length; i++) {
		ui.addTab(i, tabData[i][0]);
		ui.focusTab(i);
		ui.client.style.overflow = "auto";
		const div = document.createElement('div');
		div.innerHTML = tabData[i][1];
		div.querySelector(".submitarea").appendChild(submitArea);
		ui.client.appendChild(div);
	}
	ui.focusTab(0);
	return ui;
}

function build() {
	return new Promise((resolve, reject) => {
		if (onWorld) {
			resolve(_buildUI());
		} else {
			reject("Must be on a world!");
		}
	});
}

export {
	build
};