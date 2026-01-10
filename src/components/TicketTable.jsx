import { useState } from "react";
import Badge from "./Badge";

export default function TicketTable({ tickets, onReply }) {
  const [expandedRow, setExpandedRow] = useState(null);
  const [replyText, setReplyText] = useState("");

  const sendReply = (ticket) => {
    if (!replyText.trim()) return;

    onReply({
      ticket_id: ticket.ticket_id,
      reply: replyText,
    });

    setReplyText("");
    setExpandedRow(null);
  };

  return (
    <div className="overflow-x-auto">
      <table className="min-w-full bg-white rounded-lg shadow">
        <thead className="bg-gray-100 text-left text-sm uppercase text-gray-600">
          <tr>
            <th className="p-3">Category</th>
            <th className="p-3">Issue</th>
            <th className="p-3">Type</th>
            <th className="p-3">Status</th>
            <th className="p-3">Reason</th>
            <th className="p-3">Confidence</th>
            <th className="p-3">Time</th>
            <th className="p-3">Action</th>
          </tr>
        </thead>

        <tbody>
          {tickets.map((t, i) => {
            const isOpen = expandedRow === i;

            return (
              <>
                <tr key={i} className="border-t hover:bg-gray-50 text-sm">
                  <td className="p-3 font-medium">{t.category}</td>

                  <td className="p-3 max-w-xs truncate">{t.text}</td>

                  <td className="p-3">
                    <Badge
                      type={t.is_repetitive ? "repetitive" : "human"}
                    />
                  </td>

                  <td className="p-3 text-sm text-green-600">
                    {t.status || "OPEN"}
                  </td>

                  <td className="p-3 text-gray-600">
                    {t.explainability?.reason || "-"}
                  </td>

                  <td className="p-3">
                    {t.explainability?.confidence !== null &&
                    t.explainability?.confidence !== undefined
                      ? (t.explainability.confidence * 100).toFixed(1) + "%"
                      : "-"}
                  </td>

                  <td className="p-3">
                    {new Date(t.timestamp).toLocaleString()}
                  </td>

                  <td className="p-3">
                    {t.status !== "RESOLVED" && !t.is_repetitive && (
                      <button
                        onClick={() =>
                          setExpandedRow(isOpen ? null : i)
                        }
                        className="bg-indigo-600 text-white px-3 py-1 rounded text-xs hover:bg-indigo-700"
                      >
                        {isOpen ? "Close" : "Reply"}
                      </button>
                    )}
                  </td>
                </tr>

                {/* Expanded reply row */}
                {isOpen && t.status !== "RESOLVED" && !t.is_repetitive && (
                  <tr className="bg-gray-50 border-b">
                    <td colSpan="8" className="p-4">
                      <div className="bg-white border rounded-lg p-4">
                        <p className="text-sm text-gray-700 mb-2">
                          <strong>User Issue:</strong> {t.text}
                        </p>

                        <textarea
                          rows="3"
                          value={replyText}
                          onChange={(e) => setReplyText(e.target.value)}
                          placeholder="Type admin reply..."
                          className="w-full border rounded-lg px-3 py-2 text-sm"
                        />

                        <div className="mt-3 flex justify-end">
                          <button
                            onClick={() => sendReply(t)}
                            className="bg-indigo-600 text-white px-4 py-1 rounded text-sm hover:bg-indigo-700"
                          >
                            Send Reply
                          </button>
                        </div>
                      </div>
                    </td>
                  </tr>
                )}
              </>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
