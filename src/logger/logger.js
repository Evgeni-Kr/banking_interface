const isDev = process.env.NODE_ENV !== "production";

function format(level, message, meta) {
    return {
        timestamp: new Date().toISOString(),
        level,
        message,
        meta,
        url: window.location.href
    };
}

function sendToServer(log) {
    fetch("/api/logs", {
        method: "POST",
        body: JSON.stringify(log),
        headers: { "Content-Type": "application/json" }
    }).catch(() => {});
}

export const logger = {
    debug: (msg, meta = {}) => {
        if (isDev) console.debug(format("DEBUG", msg, meta));
    },

    info: (msg, meta = {}) => {
        console.info(format("INFO", msg, meta));
        sendToServer(format("INFO", msg, meta));
    },

    warn: (msg, meta = {}) => {
        console.warn(format("WARN", msg, meta));
        sendToServer(format("WARN", msg, meta));
    },

    error: (msg, meta = {}) => {
        console.error(format("ERROR", msg, meta));
        sendToServer(format("ERROR", msg, meta));
    }
};