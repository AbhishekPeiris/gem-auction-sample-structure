// routeConfig.js

import HomePage from "../../features/home/pages/HomePage";
import LoginPage from "../../features/auth/pages/LoginPage";
import RegisterPage from "../../features/auth/pages/RegisterPage";

import AuctionListPage from "../../features/auctions/pages/AuctionListPage";
import AuctionDetailPage from "../../features/auctions/pages/AuctionDetailPage";
import StreamAuctionPage from "../../features/auctions/pages/StreamAuctionPage";

import ProductListPage from "../../features/fixedPrice/pages/ProductListPage";
import ProductDetailPage from "../../features/fixedPrice/pages/ProductDetailPage";

import ProfileCard from "../../features/users/components/ProfileCard";

export const publicRoutes = [
  { path: "/", element: <HomePage /> },
  { path: "/login", element: <LoginPage /> },
  { path: "/register", element: <RegisterPage /> },
  { path: "/auctions", element: <AuctionListPage /> },
  { path: "/auctions/:id", element: <AuctionDetailPage /> },
  { path: "/auctions/stream/:id", element: <StreamAuctionPage /> },
  { path: "/fixed", element: <ProductListPage /> },
  { path: "/fixed/:id", element: <ProductDetailPage /> },
];

export const protectedRoutes = [
  {
    path: "/profile",
    element: <ProfileCard />,
  },
];

export const companyRoutes = [
  {
    path: "/company/dashboard",
    element: <div>Company Dashboard (Coming Soon)</div>,
  },
];
