import { checkVersion } from "./check_version.js";
import { fetchVersion as fetchUpdates } from "./fetch_updates.js";


const Updater = {
    query: checkVersion,
    fetch: fetchUpdates
};

export {
    Updater
};