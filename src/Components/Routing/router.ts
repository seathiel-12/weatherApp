import { createBrowserRouter } from "react-router";
import APIError from "../ui/APIError/APIError";
import App from "../../App";
import Main from "../ui/Main/Main";

export const routes = createBrowserRouter([{
    path: '',
    Component: App,
    children:[
        {
            path: '/',
            Component: Main
        },
        {
            path: 'error',
            Component: APIError
        }
    ]
}])
  