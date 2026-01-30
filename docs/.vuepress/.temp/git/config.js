import { GitContributors } from "D:/Dsoftware/PearlProject/vuepress-starter/node_modules/.pnpm/@vuepress+plugin-git@2.0.0-_278d8c7d87fb7815a06e494aa3f9d6bb/node_modules/@vuepress/plugin-git/lib/client/components/GitContributors.js";
import { GitChangelog } from "D:/Dsoftware/PearlProject/vuepress-starter/node_modules/.pnpm/@vuepress+plugin-git@2.0.0-_278d8c7d87fb7815a06e494aa3f9d6bb/node_modules/@vuepress/plugin-git/lib/client/components/GitChangelog.js";

export default {
  enhance: ({ app }) => {
    app.component("GitContributors", GitContributors);
    app.component("GitChangelog", GitChangelog);
  },
};
