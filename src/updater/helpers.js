function parseSemVer(version) {
    if (/^\d+\.\d+\.\d+.*/g.test(version)) {
        const match = version.matchAll(/(^\d+)\.(\d+)\.(\d+)/g).toArray()[0].map(value => typeof value == "string" ? Number(value) : value);
        return { 
            major: match[1],
            minor: match[2],
            bugfix: match[3]
        };
    }
    return null;
}

export {
    parseSemVer
}