import { CodeTabs } from "D:/Dsoftware/PearlProject/vuepress-starter/node_modules/.pnpm/@vuepress+plugin-markdown-t_8041576a755efecb3b25e8550c177f27/node_modules/@vuepress/plugin-markdown-tab/lib/client/components/CodeTabs.js";
import { Tabs } from "D:/Dsoftware/PearlProject/vuepress-starter/node_modules/.pnpm/@vuepress+plugin-markdown-t_8041576a755efecb3b25e8550c177f27/node_modules/@vuepress/plugin-markdown-tab/lib/client/components/Tabs.js";
import "D:/Dsoftware/PearlProject/vuepress-starter/node_modules/.pnpm/@vuepress+plugin-markdown-t_8041576a755efecb3b25e8550c177f27/node_modules/@vuepress/plugin-markdown-tab/lib/client/styles/vars.css";

export default {
  enhance: ({ app }) => {
    app.component("CodeTabs", CodeTabs);
    app.component("Tabs", Tabs);
  },
};
