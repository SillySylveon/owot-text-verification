import { getValue, setValue } from "../storage/storage.js"
import { parseSemVer as parseSemanticVersion } from "./helpers.js";

function checkVersion() {
    const string_latestVersion = getValue("latestVersion", VERSION);
    const latestVersion = parseSemanticVersion(string_latestVersion);
    const currentVersion = parseSemanticVersion(VERSION);
    const result = {
        "hasUpdate": false,
        "updateType": null,
        "updateVersion": null,
        "currentVersion": VERSION
    };
    
    const hasMajor = latestVersion.major > currentVersion.major;
    const hasMinor = latestVersion.major == currentVersion.major && latestVersion.minor > currentVersion.minor;
    const hasBugFix = latestVersion.major == currentVersion.major && latestVersion.minor == currentVersion.minor && latestVersion.bugfix > currentVersion.bugfix;
    
    result.hasUpdate = hasMajor || hasMinor || hasBugFix;
    result.updateType = hasMajor ? "MAJOR" : hasMinor ? "MINOR" : hasBugFix ? "BUGFIX" : null;
    result.updateVersion = string_latestVersion;
    
    return result;
}

export {
    checkVersion
};