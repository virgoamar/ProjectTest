import { Outlet, useLocation, useParams } from "react-router-dom";
import PageLoader from "./PageLoader";

const ContentArea: React.FC = () => {
  const location = useLocation();
  const { url } = useParams();
  const isExternalPage = location.pathname.startsWith('/page/');

  return (
    <div className="flex-1 flex flex-col bg-gray-100 overflow-hidden">
      {isExternalPage && url ? <PageLoader /> : (
        <div className="flex-1 overflow-auto p-6">
          <Outlet />
        </div>
      )}
    </div>
  );
};

export default ContentArea;