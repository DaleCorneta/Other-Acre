import { Navigate, useLocation } from "react-router-dom";

function ListingsAliasPage() {
  const location = useLocation();
  return <Navigate to={`/listings${location.search}`} replace />;
}

export default ListingsAliasPage;
