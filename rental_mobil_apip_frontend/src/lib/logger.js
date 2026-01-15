/**
 * Winston Logger Configuration
 * - Log level: info, warn, error
 * - Format: timestamp + level + message + metadata
 * - Output: console (bisa ditambah file transport)
 */
class Logger {
  constructor() {
    this.logs = [];
  }

  log(level, message, meta = {}) {
    const timestamp = new Date().toISOString();
    const logEntry = {
      timestamp,
      level,
      message,
      ...meta,
    };

    this.logs.push(logEntry);
    console[level === "error" ? "error" : "log"](
      `[${timestamp}] ${level.toUpperCase()}: ${message}`,
      meta
    );
  }

  info(message, meta) {
    this.log("info", message, meta);
  }

  warn(message, meta) {
    this.log("warn", message, meta);
  }

  error(message, meta) {
    this.log("error", message, meta);
  }
}

export const logger = new Logger();
