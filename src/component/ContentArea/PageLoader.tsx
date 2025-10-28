import { useEffect, useState } from "react";
import { useLocation, useParams, useSearchParams } from "react-router-dom";
import IframeWrapper from "../IframeWrapper/IframeWrapper";

interface LocationState {
  title?: string;
  pageType?: string;
}

const PageLoader = () => {
  const { url } = useParams();
  const [searchParams] = useSearchParams();
  const location = useLocation();
  const state = location.state as LocationState;

  const [decodedUrl, setDecodeUrl] = useState<string | null>(null);
  const [title, setTitle] = useState<string>("Loading");

  useEffect(() => {
    if (url) {
      try {
        const decoded = decodeURIComponent(url);
        setDecodeUrl(decoded);
      } catch (error) {
        console.error("Error decoding URL:", error);
        setDecodeUrl(null);
      }
    } else {
      setDecodeUrl(null);
    }

    const titleParam = searchParams.get("title");
    if (titleParam) {
      setTitle(decodeURIComponent(titleParam));
    } else if (state?.title) {
      setTitle(state.title);
    }
  }, [url, searchParams, state]);

  if (!decodedUrl) {
    return (
      <div className="flex flex-col h-full bg-white rounded-lg shadow-md overflow-hidden">
        <div className="flex items-center justify-center h-full">
          <div className="text-center">
            <h2 className="text-2xl font-bold text-gray-800 mb-2">No Page URL</h2>
            <p className="text-gray-600">Please select a menu item to load a page.</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-full bg-white rounded-lg shadow-md overflow-hidden m-6">
      <div className="px-6 py-4 border-b border-gray-200 bg-gradient-to-r from-indigo-600 to-purple-600 text-white">
        <h2 className="text-xl font-semibold">{title}</h2>
      </div>
      <div className="flex-1 overflow-hidden">
        <IframeWrapper url={decodedUrl} title={title} />
      </div>
    </div>
  );
};
export default PageLoader;
