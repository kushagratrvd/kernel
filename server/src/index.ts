import express from "express";
import cors from "cors";
import { toNodeHandler } from "better-auth/node";
import { auth } from "./auth";
import * as trpcExpress from "@trpc/server/adapters/express";
import { appRouter } from "./routers/_app";
import { createContext } from "./trpc";

const app = express();

app.use(cors({ origin: "http://localhost:5173", credentials: true }));

// Better Auth BEFORE express.json()
app.all("/api/auth/*splat", toNodeHandler(auth)); // Express v5 wildcard syntax

app.use(express.json());

app.use("/trpc", trpcExpress.createExpressMiddleware({ router: appRouter, createContext }));

app.listen(8000, () => console.log("API on :8000"));