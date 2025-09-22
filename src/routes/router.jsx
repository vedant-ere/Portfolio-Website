import { createBrowserRouter } from "react-router-dom";
import App from "../App";
import Banner from "../components/BAnner";
import Projects from "../pages/Projects";
import AllProjects from "../pages/AllProjects";

const router = createBrowserRouter([
  {
    path: "/",
    element: <App></App>,
    children: [
      {
        path: "/",
        element: <Banner />,
      },
      {
        path: "/projects",
        element:<AllProjects />
      },
      {
        path : "/skills",
        element:<h2>Skills</h2>
      },
      {
        path:"/about",
        element: <h2>About</h2>
      },
      {
        path:"/contacts",
        element: <h2>Contacts</h2>
      }
    ],
  },
]);

export default router;
