import { useEffect, useState, useRef } from "react";
import ChatGPT from "../lib/chatgpt";
import { getElementByQuerySelector } from "../uitls/path";

const Background = () => {
  const [elementValue, setElementValue] = useState("");
  const [response, setResponse] = useState({
    classification: "",
    reasons: [],
  });
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [animateButton, setAnimateButton] = useState(false);
  const chatGPTRef = useRef(null);

  // Initialize ChatGPT
  useEffect(() => {
    const initializeChatGPT = async () => {
      chatGPTRef.current = new ChatGPT();
      await chatGPTRef.current.init();
      console.log("ChatGPT initialized:", chatGPTRef.current.apiKey);
    };
    initializeChatGPT();

    return () => {
      // Cleanup if necessary
      chatGPTRef.current = null;
    };
  }, []);

  // Function to handle button click
  const handleButtonClick = async () => {
    setIsLoading(true);
    setAnimateButton(true);

    const seeMoreButtons = document.querySelectorAll(
      ".x193iq5w.xeuugli.x13faqbe.x1vvkbs.x1xmvt09.x6prxxf.xvq8zen.x1s688f.xzsf02u"
    );

    let clicked = false;
    seeMoreButtons.forEach((btn) => {
      if (btn.innerText.trim() === "See more") {
        btn.click();
        clicked = true;
      }
    });

    if (!clicked) {
      setElementValue("See More button not found");
      setIsLoading(false);
      setAnimateButton(false);
      console.error(
        'See More button not found or does not contain "See more" text'
      );
      return;
    }

    // Use MutationObserver to detect DOM changes
    const descriptionElement = getElementByQuerySelector(
      ".xb57i2i.x1q594ok.x5lxg6s.x78zum5.xdt5ytf.x6ikm8r.x1ja2u2z.x1pq812k.x1rohswg.xfk6m8.x1yqm8si.xjx87ck.x1l7klhg.x1iyjqo2.xs83m0k.x2lwn1j.xx8ngbg.xwo3gff.x1oyok0e.x1odjw0f.x1e4zzel.x1n2onr6.xq1qtft.xh8yej3"
    );

    if (descriptionElement) {
      setElementValue(descriptionElement.innerText);
    } else {
      setElementValue("Element not found");
      console.error("Element not found");
    }

    setAnimateButton(false);
  };

  useEffect(() => {
    const fetchData = async () => {
      if (!elementValue || !chatGPTRef.current) return;

      try {
        const resp = await chatGPTRef.current.getCompletion(elementValue);
        const cleanText = resp.replace(/^```json\n|```$/g, "");
        setResponse(JSON.parse(cleanText));
        setIsModalOpen(true);
      } catch (error) {
        setResponse({
          classification: "Error",
          reasons: [error.message || "An unknown error occurred"],
        });
        setIsModalOpen(true);
      } finally {
        setIsLoading(false);
      }
    };

    fetchData();
  }, [elementValue]);

  const isLegitimate =
    response.classification?.toLowerCase() === "probably legitimate";

  return (
    <div>
      {/* Floating Button with Pulse Animation */}
      <div className="fixed bottom-8 right-8 z-50">
        <button
          className={`bg-gray-800 cursor-pointer px-6 py-3 text-white rounded-full shadow-xl flex items-center justify-center transition-all duration-300 ${
            animateButton ? "scale-95" : "transform hover:scale-105"
          } ${isLoading ? "opacity-80" : ""}`}
          onClick={handleButtonClick}
          disabled={isLoading}
          aria-label="Verify Post"
        >
          {isLoading ? (
            <div className="flex items-center">
              <svg
                className="animate-spin -ml-1 mr-3 h-5 w-5 text-white"
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
              >
                <circle
                  className="opacity-25"
                  cx="12"
                  cy="12"
                  r="10"
                  stroke="currentColor"
                  strokeWidth="4"
                ></circle>
                <path
                  className="opacity-75"
                  fill="currentColor"
                  d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                ></path>
              </svg>
              <span className="font-medium">Analyzing Post...</span>
            </div>
          ) : (
            <div className="flex items-center space-x-2">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
                />
              </svg>
              <span className="font-medium">Verify Post</span>
            </div>
          )}
        </button>
      </div>

      {/* Modal with Backdrop Blur */}
      {isModalOpen && (
        <div
          className="fixed inset-0 flex justify-center items-center bg-black/80 z-[60] transition-opacity duration-300 ease-in-out"
          onClick={() => setIsModalOpen(false)}
          role="dialog"
          aria-labelledby="modal-title"
        >
          <div
            className="flex overflow-y-auto flex-col gap-2 bg-white dark:bg-gray-800 rounded-xl shadow-2xl p-8 max-w-md w-full mx-4 transition-all transform duration-300 ease-out"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button
              className="absolute cursor-pointer top-4 right-4 text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 focus:outline-none"
              onClick={() => setIsModalOpen(false)}
              aria-label="Close modal"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-6 w-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                strokeWidth="2"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </button>

            {/* Result Header */}
            <div className="flex flex-col items-center justify-center text-center overflow-y-auto">
              {isLegitimate ? (
                <div className="relative">
                  {/* <div className="absolute inset-0 bg-green-400 opacity-20 rounded-full animate-pulse"></div> */}
                  <div className="flex items-center justify-center h-18 w-18 bg-green-100 rounded-full mb-4 z-10">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="h-12 w-12 text-green-600"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2.5}
                        d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                      />
                    </svg>
                  </div>
                </div>
              ) : (
                <div className="relative">
                  {/* <div className="absolute inset-0 bg-red-400 opacity-20 rounded-full animate-pulse"></div> */}
                  <div className="flex items-center justify-center h-18 w-18 bg-red-100 rounded-full mb-4 z-10">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="h-12 w-12 text-red-600"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2.5}
                        d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
                      />
                    </svg>
                  </div>
                </div>
              )}
              <h2
                id="modal-title"
                style={{
                  fontSize: "1.5rem",
                  margin: "10px 0 5px 0",
                  fontWeight: "bold",
                  color: isLegitimate ? "#16a34a" : "#dc2626",
                }}
              >
                {response.classification}
              </h2>
              <p className="text-gray-600 text-base" style={{ marginTop: 0 }}>
                {isLegitimate
                  ? "This post appears to be trustworthy based on our analysis"
                  : "This post contains several warning signs"}
              </p>
            </div>

            {/* Divider */}
            <div className="border-t border-gray-200 dark:border-gray-700"></div>

            {/* Reasons */}
            <div className="overflow-y-auto max-h-60">
              <div
                className={`rounded-xl p-6 mb-3 ${
                  isLegitimate ? "bg-green-50" : "bg-red-50"
                }`}
              >
                <p
                  className="text-lg font-semibold text-gray-800 mb-4 mt-0 flex items-center"
                  style={{ marginTop: 0 }}
                >
                  {isLegitimate ? (
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="h-5 w-5 mr-2 text-green-600"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2pa2 2 0 002-2M9 5a2 2 0 012-2pa2 2 0 012 2"
                      />
                    </svg>
                  ) : (
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="h-5 w-5 mr-2 text-red-600"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                      />
                    </svg>
                  )}
                  Analysis Summary
                </p>

                <div className="space-y-4">
                  {response.reasons?.map((reason, index) => (
                    <div
                      key={index}
                      className={`flex items-start p-4 bg-white rounded-lg border-l-4 shadow-sm ${
                        isLegitimate ? "border-green-500" : "border-red-500"
                      }`}
                    >
                      {isLegitimate ? (
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          className="h-5 w-5 mr-3 text-green-600 flex-shrink-0 mt-0.5"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M5 13l4 4L19 7"
                          />
                        </svg>
                      ) : (
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          className="h-5 w-5 mr-3 text-red-600 flex-shrink-0 mt-0.5"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M6 18L18 6M6 6l12 12"
                          />
                        </svg>
                      )}
                      <span className="text-gray-700 text-sm">{reason}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Safety Tips */}
            <div className="bg-blue-50 rounded-lg p-4 mb-3">
              <div className="flex items-start">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-5 w-5 mr-2 text-blue-600 flex-shrink-0 mt-0.5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
                <span className="text-sm text-blue-800">
                  Always meet in a public place and inspect the item before
                  purchasing.
                </span>
              </div>
            </div>

            {/* Action Button */}
            <button
              onClick={() => setIsModalOpen(false)}
              className={`mt-2 w-full py-3 rounded-lg font-medium transition-colors duration-200 ${
                isLegitimate
                  ? "bg-green-500 hover:bg-green-700 text-white"
                  : "bg-red-500 hover:bg-red-700 text-white"
              }`}
            >
              {isLegitimate ? "Continue Safely" : "Return to Safety"}
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Background;
