import { setValue } from "../storage/storage.js";

const BASE_FETCH_URL = `https://raw.githubusercontent.com/${REPOSITORY_AUTHOR}/${REPOSITORY_NAME}/refs/heads/${REPOSITORY_BRANCH}/`;
// const BASE_RELEASE_URL = `https://github.com/${REPOSITORY_AUTHOR}/${REPOSITORY_NAME}/releases/download/v[RELEASE]/`;

async function fetchVersion() {
    let version = await fetch(BASE_FETCH_URL + "VERSION.txt").then(response => response.text());
	version = version.match(/^\d+\.\d+\.\d+/g)[0];
    setValue("latestVersion", version);
    return version;
}

export {
    fetchVersion
}