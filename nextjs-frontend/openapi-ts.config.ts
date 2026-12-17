import { defineConfig } from "@hey-api/openapi-ts";
import { config } from "dotenv";

config({ path: ".env.local" });

const openapiFile = process.env.OPENAPI_OUTPUT_FILE;

export default defineConfig({
  input: openapiFile as string,
  output: {
    path: "app/openapi-client",
    postProcess: ["prettier"],
  },
  plugins: [
    {
      name: "@hey-api/client-axios",
      baseUrl: false,
    },
  ],
});
