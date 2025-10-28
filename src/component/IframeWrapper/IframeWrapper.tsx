import { HtmlHTMLAttributes, useCallback, useRef, useState } from "react";

interface IframeWrapperProps {
  url: string;
  title?: string;
  onLoad?: () => void;
  onError?: () => void;
}

const IframeWrapper = ({
  url,
  title = "Embedded Content",   
    onLoad,
    onError
}: IframeWrapperProps) => {

const iframeRef  = useRef<HTMLIFrameElement>(null);
const [loading,setloading] = useState(true);
const [error,setError] = useState<string| null>(null);

const handleIframeLoad  = useCallback(()=>{
    setloading(true);
    onLoad?.();

},[onLoad])

const handleIframeError = useCallback(()=>{
    setError("Failed to load iframe content");
    setloading(false);
    onError?.();
},[onError])

return (
    <div className="relative w-full h-full">
      {loading && (
        <div className="absolute inset-0 flex flex-col items-center justify-center bg-gradient-to-br from-indigo-50 to-purple-50 z-10">
          <div className="w-10 h-10 border-4 border-gray-300 border-t-indigo-600 rounded-full animate-spin mb-4"></div>
          <p className="text-indigo-600 font-medium">Loading {title}...</p>
        </div>
      )}
      {error && (
        <div className="absolute inset-0 flex flex-col items-center justify-center bg-gradient-to-br from-red-50 to-orange-50 p-10 z-10 overflow-y-auto">
          <h3 className="text-2xl font-bold text-red-600 mb-4">⚠ {error}</h3>
          <p className="text-gray-700 mb-4 font-medium">The external page failed to load. This may be due to:</p>
          <ul className="list-disc list-inside text-gray-600 mb-6 text-left max-w-md">
            <li>CORS (Cross-Origin Resource Sharing) restrictions</li>
            <li>Network connectivity issues</li>
            <li>The URL being unavailable</li>
          </ul>
          <div className="bg-blue-100 border-l-4 border-blue-500 p-4 text-sm text-gray-800 max-w-md">
            <strong>Solution:</strong> Use a backend proxy to load external pages
          </div>
        </div>
      )}
      <iframe
        ref={iframeRef}
        src={url}
        title={title}
        className="w-full h-full border-0"
        onLoad={handleIframeLoad}
        onError={handleIframeError}
        sandbox="allow-same-origin allow-scripts allow-popups allow-forms allow-presentation allow-modals"
        allow="geolocation; microphone; camera; payment"
      />
    </div>
  );
};

export default IframeWrapper;