import "./index.css";
import App from "./App.jsx";
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { AuthProvider } from "./contexts/AuthContext.jsx";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import {
  Completed,
  ExamList,
  ExamCandidates,
  ExamDetails,
  ExamInstruction,
  ExamSession,
  ViolationDetails,
  About,
  Home,
  AuthLayout,
  Login,
  Signup,
  ExamForm,
} from "./pages/index.js";

const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      { path: "/", element: <Home /> },
      { path: "/about", element: <About /> },

      {
        element: <AuthLayout authentication={false} />,
        children: [
          { path: "/auth/login", element: <Login /> },
          { path: "/auth/signup", element: <Signup /> },
        ],
      },

      {
        element: <AuthLayout authentication={true} />,
        children: [
          { path: "/exams", element: <ExamList /> },
          { path: "/exams/create", element: <ExamForm /> },
          { path: "/exams/:examId", element: <ExamDetails /> },
          { path: "/exams/:examId/instructions", element: <ExamInstruction /> },
          { path: "/exams/completed", element: <Completed /> },
          {
            path: "/admin/exams/:examId/candidates",
            element: <ExamCandidates />,
          },
          { path: "/admin/sessions/:sessionId", element: <ViolationDetails /> },
        ],
      },
    ],
  },
  {
    element: <AuthLayout authentication={true} />,
    children: [{ path: "/sessions/:sessionId", element: <ExamSession /> }],
  },
]);

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <AuthProvider>
      <RouterProvider router={router} />
    </AuthProvider>
  </StrictMode>,
);
