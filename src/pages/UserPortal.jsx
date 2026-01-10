import { useEffect, useState } from "react";

function UserPortal() {
  const [category, setCategory] = useState("");
  const [text, setText] = useState("");
  const [loading, setLoading] = useState(false);
  const [response, setResponse] = useState(null);
  const [retryIn, setRetryIn] = useState(null);

  useEffect(() => {
    if (retryIn === null) return;
    if (retryIn === 0) {
      setRetryIn(null);
      return;
    }

    const timer = setTimeout(() => {
      setRetryIn((prev) => prev - 1);
    }, 1000);

    return () => clearTimeout(timer);
  }, [retryIn]);

  const submitTicket = async (e) => {
    e.preventDefault();
    setLoading(true);
    setResponse(null);

    try {
      const res = await fetch("http://127.0.0.1:8000/ticket", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ category, text }),
      });

      const data = await res.json();
      setResponse(data);

      if (data.retry_after) {
        setRetryIn(data.retry_after);
      }
    } catch {
      setResponse({ error: "Backend not reachable" });
    }

    setLoading(false);
    setCategory("");
    setText("");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 to-blue-100 flex items-center justify-center p-4">
      <div className="w-full max-w-lg bg-white rounded-2xl shadow-xl p-8">
        <h1 className="text-3xl font-bold text-center text-indigo-600 mb-4">
          Internal Support Portal
        </h1>

        <form onSubmit={submitTicket} className="space-y-4">
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            required
            className="w-full border rounded-lg px-4 py-2"
          >
            <option value="">Select Category</option>
            <option value="IT">IT</option>
            <option value="HR">HR</option>
            <option value="Finance">Finance</option>
          </select>

          <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            required
            rows="4"
            placeholder="Describe your issue..."
            className="w-full border rounded-lg px-4 py-2"
          />

          <button
            type="submit"
            disabled={loading || retryIn !== null}
            className="w-full bg-indigo-600 text-white py-2 rounded-lg disabled:opacity-50"
          >
            {loading
              ? "Processing..."
              : retryIn !== null
              ? `Retrying in ${retryIn}s`
              : "Submit Ticket"}
          </button>
        </form>

        {response && (
          <div className="mt-6 space-y-3">
            {response.is_repetitive === 1 && (
              <div className="bg-green-100 border-l-4 border-green-500 p-4 rounded-lg">
                <h3 className="font-semibold text-green-700">
                  ✅ Auto-Resolved
                </h3>
                <p className="mt-1 text-gray-700">{response.answer}</p>
              </div>
            )}

            {response.is_repetitive === 0 && (
              <div className="bg-yellow-100 border-l-4 border-yellow-500 p-4 rounded-lg">
                <h3 className="font-semibold text-yellow-700">
                  👤 Human Support Required
                </h3>
                <p className="text-gray-700">
                  Your ticket has been sent to support.
                </p>
              </div>
            )}

            {response.admin_reply && (
              <div className="bg-blue-50 border-l-4 border-blue-500 p-4 rounded-lg">
                <h4 className="font-semibold text-blue-700">
                  Admin Reply
                </h4>
                <p className="text-gray-700">{response.admin_reply}</p>
              </div>
            )}

            {response.error && (
              <div className="bg-red-100 border-l-4 border-red-500 p-4 rounded-lg">
                <p className="text-red-700">{response.error}</p>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export default UserPortal;
