import { readFileSync } from "node:fs";
import { parse } from "dotenv";
import bcrypt from "bcrypt";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "../generated/prisma/client";

const testEnv = parse(readFileSync(".env.test"));
const normalEnv = parse(readFileSync(".env"));

const databaseUrl = testEnv.DIRECT_URL;

if (
    !databaseUrl ||
    !normalEnv.DIRECT_URL ||
    !normalEnv.DATABASE_URL ||
    [normalEnv.DIRECT_URL, normalEnv.DATABASE_URL].includes(databaseUrl)
) {
    throw new Error("Unsafe test database configuration");
}

const adapter = new PrismaPg({
    connectionString: databaseUrl,
});

const prisma = new PrismaClient({ adapter });

async function seed() {
    const passwordHash = await bcrypt.hash("TestCustomer123", 10);

    const customer = {
        name: "E2E Customer",
        email: "customer@example.test",
        password_hash: passwordHash,
        role: "CUSTOMER" as const,
        status: "ACTIVE" as const,
        email_verified: true,
        phone_verified: true,
    };

    await prisma.users.upsert({
        where: {
            email: customer.email,
        },
        update: customer,
        create: customer,
    });

    console.log("E2E customer seeded successfully");
}

seed()
    .catch((error) => {
        console.error(error);
        process.exitCode = 1;
    })
    .finally(async () => {
        await prisma.$disconnect();
    });