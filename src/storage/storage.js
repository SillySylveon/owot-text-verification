import { userScript as runningAsUserScript } from "../runtime/get_runtime.js";

let getValue, setValue;
if (runningAsUserScript) {
    getValue = GM_getValue;
    setValue = GM_setValue
} else {
    getValue = function(key, defaultValue = null) {
        let converted = "", item = localStorage.getItem(key);
        if (item === null) {
            return defaultValue;
        }
        let type = item.substring(0, item.indexOf('|')),
            data = item.substring(item.indexOf('|') + 1);
        item = null;
        if (type === "string") {
            return data;
        } else if (type === "number") {
            return Number(data);
        } else if (type === "bigint") {
            return BigInt(data);
        } else if (type === "boolean") {
            return data === "true";
        } else if (type === "undefined") {
            return undefined;
        } else if (type === "null") {
            return null;
        } else if (type === "json") {
            return JSON.parse(data);
        }
    };
    setValue = function(key, value) {
        let stringified = "";
        if (typeof value === "string" || typeof value === "number" || typeof value === "bigint" || typeof value === "boolean" || typeof value === "undefined") {
            stringified = typeof value + "|" + value;
        } else if (value === null) {
            stringified = "null|null";
        } else if (typeof value === "object") {
            stringified = "json|" + JSON.stringify(value);
        }
        return localStorage.setItem(key, stringified);
    }
}

export {
    getValue,
    setValue
}