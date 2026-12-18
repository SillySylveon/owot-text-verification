const isUserScript = [typeof GM, typeof GM_getValue, typeof GM_setValue, typeof unsafeWindow].filter(value => value == "undefined").length == 0;

export {
    isUserScript as userScript
};