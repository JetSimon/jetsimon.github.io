import AboutMe from "./AboutMe.tsx";
import AppleCritter from "./AppleCritter.tsx";
import Blog from "./Blog.tsx";
import BlogPostList from "./BlogPostList.tsx";
import ErrorPage from "./ErrorPage.tsx";
import "./index.css";
import Layout from "./Layout.tsx";
import Portfolio from "./Portfolio.tsx";
import { ViteReactSSG } from "vite-react-ssg";

const routes = [
  {
    element: <Layout></Layout>,
    errorElement: <ErrorPage></ErrorPage>,
    children: [
      {
        path: "/",
        element: <AboutMe></AboutMe>,
      },
      {
        path: "/portfolio",
        element: <Portfolio></Portfolio>,
      },
      {
        path: "/blog",
        element: <BlogPostList></BlogPostList>,
      },
      {
        path: "/blog/:postId",
        element: <Blog></Blog>,
      },
      {
        path: "/critter",
        element: <AppleCritter></AppleCritter>,
      },
    ],
  },
];

export const createRoot = ViteReactSSG({ routes });
