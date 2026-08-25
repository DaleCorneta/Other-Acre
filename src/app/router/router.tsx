import { createBrowserRouter } from "react-router-dom";

import { aboutLoader } from "../../features/about/loaders/aboutLoader";
import AboutPage from "../../features/about/pages/AboutPage";
import AdminLayout from "../../features/admin/components/AdminLayout";
import { adminLoader } from "../../features/admin/loaders/adminLoader";
import AdminNotFoundPage from "../../features/admin/pages/AdminNotFoundPage";
import { collectionsLoader } from "../../features/collections/loaders/collectionsLoader";
import CollectionsPage from "../../features/collections/pages/CollectionsPage";
import { homeLoader } from "../../features/home/loaders/homeLoader";
import HomePage from "../../features/home/pages/HomePage";
import { journalLoader } from "../../features/journal/loaders/journalLoader";
import JournalPage from "../../features/journal/pages/JournalPage";
import { listingsLoader } from "../../features/listings/loaders/listingsLoader";
import ListingsPage from "../../features/listings/pages/ListingsPage";
import { placesLoader } from "../../features/places/loaders/placesLoader";
import PlacesPage from "../../features/places/pages/PlacesPage";
import { propertyDetailsLoader } from "../../features/property-details/loaders/propertyDetailsLoader";
import PropertyDetailsPage from "../../features/property-details/pages/PropertyDetailsPage";
import { savedLoader } from "../../features/saved/loaders/savedLoader";
import SavedPage from "../../features/saved/pages/SavedPage";
import { showcaseLoader } from "../../features/showcase/loaders/showcaseLoader";
import ListingsAliasPage from "../../features/showcase/pages/ListingsAliasPage";
import NotFoundPage from "../../features/showcase/pages/NotFoundPage";
import ShowcaseDestinationPage from "../../features/showcase/pages/ShowcaseDestinationPage";

export const router = createBrowserRouter([
  {
    path: "/admin",
    element: <AdminLayout />,
    loader: adminLoader,
    children: [
      { index: true, lazy: async () => ({ Component: (await import("../../features/admin/pages/AdminOverviewPage")).default }) },
      { path: "listings", lazy: async () => ({ Component: (await import("../../features/admin/pages/AdminListingsPage")).default }) },
      { path: "listings/new", lazy: async () => ({ Component: (await import("../../features/admin/pages/AdminListingEditorPage")).default }) },
      { path: "listings/:propertyId/edit", lazy: async () => ({ Component: (await import("../../features/admin/pages/AdminListingEditorPage")).default }) },
      { path: "inquiries", lazy: async () => ({ Component: (await import("../../features/admin/pages/AdminInquiriesPage")).default }) },
      { path: "viewings", lazy: async () => ({ Component: (await import("../../features/admin/pages/AdminViewingsPage")).default }) },
      { path: "content", lazy: async () => ({ Component: (await import("../../features/admin/pages/AdminContentPage")).default }) },
      { path: "settings", lazy: async () => ({ Component: (await import("../../features/admin/pages/AdminSettingsPage")).default }) },
      { path: "*", element: <AdminNotFoundPage /> },
    ],
  },
  {
    path: "/",
    element: <HomePage />,
    loader: homeLoader,
  },
  {
    path: "/listings",
    element: <ListingsPage />,
    loader: listingsLoader,
  },
  {
    path: "/listings/:propertyId",
    element: <PropertyDetailsPage />,
    loader: propertyDetailsLoader,
    errorElement: <NotFoundPage />,
  },
  {
    path: "/listings/:propertyId/:detailView",
    element: <ShowcaseDestinationPage />,
    loader: showcaseLoader,
  },
  {
    path: "/collections",
    element: <CollectionsPage />,
    loader: collectionsLoader,
  },
  { path: "/collections/:collectionId", element: <ShowcaseDestinationPage />, loader: showcaseLoader },
  {
    path: "/places",
    element: <PlacesPage />,
    loader: placesLoader,
  },
  { path: "/places/:placeId", element: <ShowcaseDestinationPage />, loader: showcaseLoader },
  {
    path: "/journal",
    element: <JournalPage />,
    loader: journalLoader,
  },
  { path: "/journal/:articleId", element: <ShowcaseDestinationPage />, loader: showcaseLoader },
  {
    path: "/about",
    element: <AboutPage />,
    loader: aboutLoader,
  },
  {
    path: "/saved",
    element: <SavedPage />,
    loader: savedLoader,
  },
  { path: "/services/:serviceId", element: <ShowcaseDestinationPage />, loader: showcaseLoader },
  { path: "/stories/:storyId", element: <ShowcaseDestinationPage />, loader: showcaseLoader },
  { path: "/advisors", element: <ShowcaseDestinationPage />, loader: showcaseLoader },
  { path: "/advisors/:advisorId", element: <ShowcaseDestinationPage />, loader: showcaseLoader },
  { path: "/contact", element: <ShowcaseDestinationPage />, loader: showcaseLoader },
  { path: "/careers", element: <ShowcaseDestinationPage />, loader: showcaseLoader },
  { path: "/privacy", element: <ShowcaseDestinationPage />, loader: showcaseLoader },
  { path: "/terms", element: <ShowcaseDestinationPage />, loader: showcaseLoader },
  { path: "/accessibility", element: <ShowcaseDestinationPage />, loader: showcaseLoader },
  { path: "/fair-housing", element: <ShowcaseDestinationPage />, loader: showcaseLoader },
  { path: "/residences", element: <ListingsAliasPage /> },
  { path: "*", element: <NotFoundPage /> },
]);
