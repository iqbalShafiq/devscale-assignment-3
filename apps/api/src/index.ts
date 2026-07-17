import { serve } from "@hono/node-server";
import { Hono } from "hono";
import { cors } from "hono/cors";
import { HTTPException } from "hono/http-exception";
import "./utils/env.js";
import { chatRouter } from "./modules/chat/router.js";

const app = new Hono();

app.use(cors());

app.onError((error, c) => {
  if (error instanceof HTTPException) {
    return error.getResponse();
  }

  console.error("Unhandled error:", error);
  return c.json({ error: "Internal Server Error" }, 500);
});
app.notFound((c) => c.json({ error: "Not Found" }, 404));
app.route("/chat", chatRouter);

serve(
  {
    fetch: app.fetch,
    port: 4001,
  },
  (info) => {
    console.log(`Server is running on http://localhost:${info.port}`);
  },
);
