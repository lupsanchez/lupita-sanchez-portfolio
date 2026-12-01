"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.db = exports.sql = void 0;
const neon_http_1 = require("drizzle-orm/neon-http");
const serverless_1 = require("@neondatabase/serverless");
// Don't throw at module load - let callers handle missing DATABASE_URL
exports.sql = process.env.DATABASE_URL ? (0, serverless_1.neon)(process.env.DATABASE_URL) : null;
exports.db = exports.sql ? (0, neon_http_1.drizzle)(exports.sql) : null;
//# sourceMappingURL=db.js.map