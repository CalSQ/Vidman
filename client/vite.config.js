import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
export default defineConfig(function (_a) {
    var mode = _a.mode;
    var env = loadEnv(mode, process.cwd(), "");
    return {
        define: {
            "process.env.REACT_APP_NODE_ENV": JSON.stringify(env.REACT_APP_NODE_ENV)
        },
        plugins: [react(), tailwindcss()],
        server: {
            port: parseInt(env.PORT)
        }
    };
});
