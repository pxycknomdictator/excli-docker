import { cwd } from "node:process";
import { basename, join } from "node:path";
import type { INTERACTIVE_PROMPTS } from "../types";

const rootDir = process.cwd();

const envFileName = ".env";
const prodEnvFileName = ".env.production";
const dockerFileName = "Dockerfile";
const dockerComposeFileName = "compose.yaml";
const dockerIgnoreFileName = ".dockerignore";

export const envFileLocation = join(rootDir, envFileName);
export const prodEnvFileLocation = join(rootDir, prodEnvFileName);
export const dockerfileLocation = join(rootDir, dockerFileName);
export const dockerIgnoreFileLocation = join(rootDir, dockerIgnoreFileName);
export const dockerComposeFileLocation = join(rootDir, dockerComposeFileName);

export const lockFiles = {
    npm: "package-lock.json",
    yarn: "yarn.lock",
    pnpm: "pnpm-lock.yaml",
    bun: "bun.lock",
};

export const installCmd = {
    npm: "npm install",
    yarn: "npm install -g yarn && yarn install",
    pnpm: "npm install -g pnpm && pnpm install --ignore-workspace --config.dangerously-allow-all-builds=true",
    bun: "npm install -g bun && bun install",
};

export const buildCmd = {
    npm: "npm run build",
    yarn: "yarn build",
    pnpm: "pnpm build",
    bun: "bun run build",
};

export const languages: INTERACTIVE_PROMPTS[] = [
    { label: "JavaScript", emoji: "🟡", value: "js" },
    { label: "TypeScript", emoji: "🔵", value: "ts" },
];

export const databases: INTERACTIVE_PROMPTS[] = [
    { label: "MySQL", emoji: "🐬", value: "mysql" },
    { label: "MariaDB", emoji: "🦭", value: "mariadb" },
    { label: "SQLite", emoji: "🪶", value: "sqlite" },
    { label: "PostgreSQL", emoji: "🐘", value: "postgres" },
    { label: "MongoDB", emoji: "🍃", value: "mongodb" },
];

export const pkg_managers: INTERACTIVE_PROMPTS[] = [
    { label: "npm", emoji: "📦", value: "npm" },
    { label: "yarn", emoji: "🧶", value: "yarn" },
    { label: "pnpm", emoji: "🚀", value: "pnpm" },
    { label: "bun", emoji: "🥟", value: "bun" },
];

export function getDirectoryName() {
    const word = basename(cwd());
    const directory = word.includes("-") ? word.replace("-", "_") : word;
    return directory;
}

const databaseName = getDirectoryName();

export const envConfigs = {
    mongodb: {
        baseEnv: {
            DATABASE_URL: `mongodb://admin:password123@localhost:27017/${databaseName}?authSource=admin`,
        },
        dockerEnv: {
            MONGODB_VERSION: "8.0.17",
            MONGODB_PORT: "27017",
            ADMIN_PANEL_PORT: "6969",
            MONGODB_HOST: "localhost",
            MONGODB_ADMIN_PANEL_VERSION: "1.0.2",
            MONGO_INITDB_DATABASE: databaseName,
            MONGO_INITDB_ROOT_USERNAME: "admin",
            MONGO_INITDB_ROOT_PASSWORD: "password123",
            ME_CONFIG_MONGODB_ADMINUSERNAME: "admin",
            ME_CONFIG_MONGODB_ADMINPASSWORD: "password123",
            ME_CONFIG_MONGODB_SERVER: "mongodb",
            ME_CONFIG_BASICAUTH_USERNAME: "admin",
            ME_CONFIG_BASICAUTH_PASSWORD: "adminpassword",
        },
    },
    postgres: {
        baseEnv: {
            DATABASE_URL: `postgresql://admin:password123@localhost:5432/${databaseName}`,
        },
        dockerEnv: {
            POSTGRES_VERSION: "18",
            POSTGRES_PORT: "5432",
            PGADMIN_PANEL_VERSION: "9.18",
            ADMIN_PANEL_PORT: "6969",
            POSTGRES_HOST: "localhost",
            POSTGRES_DB: databaseName,
            POSTGRES_USER: "admin",
            POSTGRES_PASSWORD: "password123",
            PGADMIN_DEFAULT_EMAIL: "admin@example.com",
            PGADMIN_DEFAULT_PASSWORD: "adminpassword",
        },
    },
    mysql: {
        baseEnv: {
            DATABASE_URL: `mysql://user:password123@localhost:3306/${databaseName}`,
        },
        dockerEnv: {
            MYSQL_VERSION: "8.4.6",
            MYSQL_PORT: "3306",
            PHP_ADMIN_PANEL_VERSION: "5.2.3",
            ADMIN_PANEL_PORT: "6969",
            MYSQL_HOST: "localhost",
            MYSQL_DATABASE: databaseName,
            MYSQL_USER: "user",
            MYSQL_PASSWORD: "password123",
            MYSQL_ROOT_PASSWORD: "rootpassword",
            PMA_HOST: "database",
        },
    },
    sqlite: {
        baseEnv: {
            DATABASE_URL: "file:sqlite.db",
        },
        dockerEnv: {},
    },
    mariadb: {
        baseEnv: {
            DATABASE_URL: `mariadb://user:password123@localhost:3306/${databaseName}`,
        },
        dockerEnv: {
            MARIADB_VERSION: "11.4.5",
            MARIADB_PORT: "3306",
            ADMIN_PANEL_PORT: "6969",
            PHP_ADMIN_PANEL_VERSION: "5.2.3",
            MARIADB_HOST: "localhost",
            MARIADB_DATABASE: databaseName,
            MARIADB_USER: "user",
            MARIADB_PASSWORD: "password123",
            MARIADB_ROOT_PASSWORD: "rootpassword",
            PMA_HOST: "database",
        },
    },
    redis: {
        baseEnv: {
            REDIS_URL: "redis://:rootpassword@localhost:6379",
        },
        dockerEnv: {
            REDIS_VERSION: "8.6.2",
            REDIS_PORT: "6379",
            REDIS_PASSWORD: "rootpassword",
            REDIS_ARGS:
                "--requirepass rootpassword --appendonly yes --appendfsync everysec",
        },
    },
};

export const dbSections = {
    mongodb: {
        main: "# MongoDB Configuration",
        admin: "# Mongo Express Admin Panel",
        mainKeys: [
            "MONGODB_PORT",
            "MONGODB_HOST",
            "MONGODB_VERSION",
            "MONGO_INITDB_DATABASE",
            "MONGO_INITDB_ROOT_USERNAME",
            "MONGO_INITDB_ROOT_PASSWORD",
        ],
        adminKeys: [
            "ADMIN_PANEL_PORT",
            "MONGODB_ADMIN_PANEL_VERSION",
            "ME_CONFIG_MONGODB_ADMINUSERNAME",
            "ME_CONFIG_MONGODB_ADMINPASSWORD",
            "ME_CONFIG_MONGODB_SERVER",
            "ME_CONFIG_BASICAUTH_USERNAME",
            "ME_CONFIG_BASICAUTH_PASSWORD",
        ],
    },
    postgres: {
        main: "# PostgreSQL Configuration",
        admin: "# pgAdmin Admin Panel",
        mainKeys: [
            "POSTGRES_PORT",
            "POSTGRES_HOST",
            "POSTGRES_DB",
            "POSTGRES_USER",
            "POSTGRES_VERSION",
            "POSTGRES_PASSWORD",
        ],
        adminKeys: [
            "ADMIN_PANEL_PORT",
            "PGADMIN_PANEL_VERSION",
            "PGADMIN_DEFAULT_EMAIL",
            "PGADMIN_DEFAULT_PASSWORD",
        ],
    },
    mysql: {
        main: "# MySQL Configuration",
        admin: "# phpMyAdmin Admin Panel",
        mainKeys: [
            "MYSQL_PORT",
            "MYSQL_HOST",
            "MYSQL_VERSION",
            "MYSQL_DATABASE",
            "MYSQL_USER",
            "MYSQL_PASSWORD",
            "MYSQL_ROOT_PASSWORD",
        ],
        adminKeys: ["ADMIN_PANEL_PORT", "PMA_HOST", "PHP_ADMIN_PANEL_VERSION"],
    },
    mariadb: {
        main: "# MariaDB Configuration",
        admin: "# phpMyAdmin Admin Panel",
        mainKeys: [
            "MARIADB_PORT",
            "MARIADB_HOST",
            "MARIADB_VERSION",
            "MARIADB_DATABASE",
            "MARIADB_USER",
            "MARIADB_PASSWORD",
            "MARIADB_ROOT_PASSWORD",
        ],
        adminKeys: ["ADMIN_PANEL_PORT", "PMA_HOST", "PHP_ADMIN_PANEL_VERSION"],
    },
    sqlite: {
        main: "# Sqlite Configuration",
        admin: "",
        mainKeys: ["DATABASE_URL"],
        adminKeys: [],
    },
};

export const cacheSelection = {
    redis: {
        main: "# Redis Configuration",
        mainKeys: [
            "REDIS_PORT",
            "REDIS_PASSWORD",
            "REDIS_ARGS",
            "REDIS_VERSION",
        ],
    },
};

export const BANNER_FONT = "Standard";

export function generateOptions(options: INTERACTIVE_PROMPTS[]) {
    return options.map(({ label, emoji, value }: INTERACTIVE_PROMPTS) => ({
        label: `${label} ${emoji}`,
        value: value,
    }));
}
