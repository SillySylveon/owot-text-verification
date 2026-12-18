import { build as buildUI } from "./build_ui.js";

(async function() {
	const callbacks = {};

	function createCallback(name, callback) {
		if (typeof name !== "string") {
			throw new Error("Invalid argument at index 0 (Callback name must be a String)");
		}
		if (typeof callback !== "function") {
			throw new Error("Invalid argument at index 1 (Callback must be a function)");
		}
		
		callbacks.name = callback;
	}

	const ui = await build(
		function() {
			if ("submit" in callbacks) {
				callbacks.submit.apply(this, arguments);
				ui.close(false);
			}
		},
		function() {
			if ("cancel" in callbacks) {
				callbacks.cancel.apply(this, arguments);
				ui.close(false);
			}
		}
	);

	function open() {
		ui.open();
	}
	function close() {
		ui.close();
	}
	function getTab() {
		return ui.getCurrentTabId();
	}

	ui.onOpen(function (respect = true) {
		if (respect && "open" in callbacks) {
			callbacks.open();
		}
	});
	ui.onClose(function (respect = true) {
		if (respect && "close" in callbacks) {
			callbacks.close();
		}
	});
	ui.onTabChange(function (data) {
		if ("tabChange" in callbacks) {
			callbacks.tabChange(data.id);
		}
	});

	export {
		createCallback,
		open,
		close,
		getTab,
		ui
	}
})();