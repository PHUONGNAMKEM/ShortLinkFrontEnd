import ReactDOM from 'react-dom/client'
import App from './App.tsx'
import {
  createBrowserRouter,
  RouterProvider,
} from "react-router-dom";
import LoginPage from './pages/login.tsx';
import RegisterPage from './pages/register.tsx';
import "./styles/global.scss"

import ErrorPage from './pages/error.tsx';
import SettingPage from './pages/setting.tsx';
import { AuthWrapper } from './components/context/auth.context.tsx';
import BodyPage from './components/layout/bodypage.tsx';
import GoalPage from './pages/goal.tsx';
import TaskPage from './pages/task.tsx';
import GoalDetail from './components/goal/goalDetail/goalDetail.tsx';
import Analytics from './pages/analytics.tsx';
import { ThemeProvider } from './components/context/ThemeContext.tsx';
import { GoogleOAuthProvider } from '@react-oauth/google';
import ShortLink from './pages/shortLink.tsx';

const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    errorElement: <ErrorPage />,
    children: [
      {
        path: "/",
        element: <BodyPage />,
        children: [
          {
            path: "/settings",
            element: <SettingPage />,
          },
          {
            path: "/shortlink",
            index: true,
            element: <ShortLink />,
          },
          {
            path: "/goal",
            index: true,
            element: <GoalPage />,
          },
          {
            path: "/goal/:idGoal/tasks",
            element: <TaskPage />,
          },
          {
            path: "/tasks",
            element: <TaskPage />,
          },
          {
            path: "/tasks/:id",
            element: <GoalDetail />,
          },
          {
            path: "/analytics",
            element: <Analytics />,
          },
        ]
      }
    ]
  },
  {
    path: "/login",
    element: <LoginPage />,
  },
  {
    path: "/register",
    element: <RegisterPage />,
  },
]);


const GOOGLE_CLIENT_ID = import.meta.env.VITE_GOOGLE_CLIENT_ID;
ReactDOM.createRoot(document.getElementById('root')!).render(
  // <React.StrictMode>
  <GoogleOAuthProvider clientId={GOOGLE_CLIENT_ID}>
    <AuthWrapper>
      <ThemeProvider>
        <RouterProvider router={router} />
      </ThemeProvider>
    </AuthWrapper>
  </GoogleOAuthProvider>
  // </React.StrictMode>,
)


