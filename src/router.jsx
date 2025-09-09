import { createBrowserRouter } from "react-router-dom";
import Layout from "./components/Layout/Layout";
import Home from "./pages/Home";
import About from "./pages/About";
import Servise from "./pages/Servise";
import Contact from "./pages/Contact";

const myRouter = createBrowserRouter([
    {
        path: "/",
        element: <Layout/>,
        children: [
            {
                path: "",
                element: <Home/>
            },
            {
                path: "about",
                element: <About/>
            },
             {
                path: "service",
                element: <Servise/>
            },
            {
                path: "contact",
                element: <Contact/>
            }
        ]
    }
])

export default myRouter