import Profile from "../scenes/Profile";
import ProtectedRoute from "./ProtectedRoute";
import Privacy from "../scenes/Privacy";
import { createBrowserRouter, Navigate } from "react-router-dom";
import { CommunityProvider } from "../features/communities/context/CommunityContext";
import SocialLayout from "../layouts/SocialLayout";
import Feed from "../scenes/Feed";
import { PostProvider } from "../features/posts/context/PostContext";
import SavedPosts from "../scenes/SavedPosts";
import PostDetail from "../features/posts/pages/PostDetail";
import About from "../scenes/About";
import Panel from "../scenes/Panel";
import Communities from "../scenes/communities";
import { Messages } from "../scenes/Messages";
import CommunityAdminPanel from "../features/communities/pages/CommunityAdminPanel";

export const router = createBrowserRouter([
  {
    path: "/",
    element: (
      <CommunityProvider>
        <PostProvider>
          <SocialLayout />
        </PostProvider>
      </CommunityProvider>
    ),
    children: [
      {
        index: true,
        element: <Feed />,
      },
      {
        path: "communities/:slug?",
        element: <Communities />,
      },
      // 🚀 TOPLULUK YÖNETİM ROTASI (Sadece giriş yapmış kullanıcılar için)
      {
        element: <ProtectedRoute />,
        children: [
          {
            path: "communities/:slug/admin",
            element: <CommunityAdminPanel />,
          },
        ],
      },
      {
        path: "/:username",
        element: <Profile />,
      },
      {
        element: <ProtectedRoute />,
        children: [
          {
            path: "profile",
            element: (
              <Navigate to={`/${localStorage.getItem("username")}`} replace />
            ),
          },
          {
            path: "messages",
            element: <Messages />,
          },
        ],
      },
      {
        element: <ProtectedRoute allowedRoles={["SUPER_ADMIN"]} />,
        children: [{ path: "panel", element: <Panel /> }],
      },
      {
        path: "privacy",
        element: <Privacy />,
      },
      {
        path: "about-us",
        element: <About />,
      },
      {
        path: "saved-posts",
        element: <SavedPosts />,
      },
      {
        path: "post/:id",
        element: <PostDetail />,
      },
    ],
  },
  {
    path: "*",
    element: <Navigate to="/" replace />,
  },
]);
