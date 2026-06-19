import { createRouter, createWebHashHistory } from "vue-router";

import HomePage from "../views/HomePage.vue";
import AboutPage from "../views/AboutPage.vue";
import ProjectPage from "../views/ProjectPage.vue";
import NotFoundView from "../views/NotFoundView.vue";
import ProjectDetail from "../views/ProjectDetail.vue";

const routes = [
  { path: "/", component: HomePage },
  { path: "/about", component: AboutPage },
  { path: "/projects", component: ProjectPage },
  { path: "/projects/:id", component: ProjectDetail },
  { path: "/:pathMatch(.*)*", component: NotFoundView },
];

const router = createRouter({
  history: createWebHashHistory(),
  routes,
});

export default router;