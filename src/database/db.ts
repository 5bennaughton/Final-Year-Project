import * as SQLite from "expo-sqlite";

// Open (or create) the database file
export const db = SQLite.openDatabaseSync("app.db");
