import React, { useState, useEffect } from "react";

function App() {
  const [apiKey, setApiKey] = useState("");
  const [isSaving, setIsSaving] = useState(false);
  const [saveStatus, setSaveStatus] = useState(null);
  const [isTokenSet, setIsTokenSet] = useState(false);
  const [showToken, setShowToken] = useState(false);

  useEffect(() => {
    chrome.storage.local.get(["gptApiKey"], (result) => {
      if (result.gptApiKey) {
        setApiKey(result.gptApiKey);
        setIsTokenSet(true);
      }
    });
  }, []);

  const handleApiKeyChange = (e) => {
    setApiKey(e.target.value);
    setSaveStatus(null);
  };

  const saveApiKey = () => {
    if (!apiKey.trim()) {
      setSaveStatus({
        success: false,
        message: "Please enter a valid API key",
      });
      return;
    }
    setIsSaving(true);
    chrome.storage.local.set({ gptApiKey: apiKey }, () => {
      setIsSaving(false);
      setIsTokenSet(true);
      setSaveStatus({ success: true, message: "API key saved successfully!" });
      setTimeout(() => setSaveStatus(null), 3000);
    });
  };

  const clearApiKey = () => {
    chrome.storage.local.remove(["gptApiKey"], () => {
      setApiKey("");
      setIsTokenSet(false);
      setSaveStatus({ success: true, message: "API key removed" });
      setTimeout(() => setSaveStatus(null), 3000);
    });
  };

  return (
    <div className="bg-gray-800 w-[320px] shadow-xl transition-all duration-300 hover:shadow-2xl border border-gray-700">
      <div className="p-5">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-xl font-semibold bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">
            Marketplace Shield
          </h1>
          <div className="bg-indigo-900/50 p-2 rounded-full">
            <svg
              className="h-5 w-5 text-indigo-400"
              fill="currentColor"
              viewBox="0 0 20 20"
            >
              <path
                fillRule="evenodd"
                d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                clipRule="evenodd"
              />
            </svg>
          </div>
        </div>

        <div className="space-y-4">
          <label className="block text-sm font-medium text-gray-300">
            OpenAI API Key
          </label>
          <div className="relative group">
            <input
              type={showToken ? "text" : "password"}
              className="w-full px-4 py-2 bg-gray-900 border border-gray-700 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all duration-200 text-sm text-gray-300 placeholder-gray-600"
              placeholder="sk-xxxxxxxxxxxxxxxxxxxxxxxx"
              value={apiKey}
              onChange={handleApiKeyChange}
            />
            <button
              className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-400 hover:text-indigo-400 transition-colors"
              onClick={() => setShowToken(!showToken)}
            >
              {showToken ? (
                <svg
                  className="h-4 w-4"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21"
                  />
                </svg>
              ) : (
                <svg
                  className="h-4 w-4"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                  />
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542-7z"
                  />
                </svg>
              )}
            </button>
          </div>
          <p className="text-xs text-gray-400 italic">
            Stored securely on your device
          </p>
        </div>

        {saveStatus && (
          <div
            className={`mt-4 p-3 rounded-lg text-sm transition-all duration-300 ${
              saveStatus.success
                ? "bg-green-900/50 text-green-300"
                : "bg-red-900/50 text-red-300"
            } animate-in fade-in slide-in-from-top-2`}
          >
            {saveStatus.message}
          </div>
        )}

        <div className="mt-6 flex gap-3">
          <button
            onClick={saveApiKey}
            disabled={isSaving}
            className={`flex-1 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
              isSaving
                ? "bg-gray-700 text-gray-400 cursor-not-allowed"
                : "bg-indigo-600 text-white hover:bg-indigo-700 active:scale-95"
            }`}
          >
            {isSaving ? (
              <span className="flex items-center justify-center">
                <svg
                  className="animate-spin h-4 w-4 mr-2 text-gray-400"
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
                  />
                  <path
                    className="opacity-75"
                    fill="currentColor"
                    d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
                  />
                </svg>
                Saving...
              </span>
            ) : (
              "Save Key"
            )}
          </button>
          {isTokenSet && (
            <button
              onClick={clearApiKey}
              className="px-4 py-2 text-sm text-indigo-400 hover:text-indigo-300 transition-colors"
            >
              Clear
            </button>
          )}
        </div>

        <div className="mt-6 pt-4 border-t border-gray-700">
          <div className="flex items-start gap-2 bg-indigo-900/30 p-3 rounded-lg">
            <svg
              className="h-5 w-5 text-indigo-400 flex-shrink-0"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
            <p className="text-xs text-indigo-300">
              When you choose a post from Facebook Marketplace and open it, look
              for a 'Verify Post' button in the bottom-right corner. Simply
              click this button to check if the post is genuine or possibly a
              scam.
            </p>
          </div>
        </div>

        <a
          href="https://platform.openai.com/account/api-keys"
          target="_blank"
          rel="noopener noreferrer"
          className="mt-4 flex items-center justify-center text-sm text-indigo-400 hover:text-indigo-300 transition-colors"
        >
          Get your API key
          <svg
            className="ml-1 h-4 w-4"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
            />
          </svg>
        </a>
      </div>
    </div>
  );
}

export default App;
