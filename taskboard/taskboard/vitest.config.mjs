import react from "@vitejs/plugin-react";
import { fileURLToPath } from "node:url";
export default {
  plugins: [react()],
  resolve: { alias: { "@": fileURLToPath(new URL(".", import.meta.url)) } },
  test: { environment: "jsdom" },
};
