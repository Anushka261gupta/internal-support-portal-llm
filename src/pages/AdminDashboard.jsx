import { useEffect, useState } from "react";
import TicketTable from "../components/TicketTable";

export default function AdminDashboard() {
  const [tickets, setTickets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedTicket, setSelectedTicket] = useState(null);
  const [replyText, setReplyText] = useState("");

  const fetchTickets = () => {
    fetch("http://127.0.0.1:8000/admin/tickets")
      .then((res) => res.json())
      .then((data) => {
        setTickets(data.reverse());
        setLoading(false);
      })
      .catch(() => setLoading(false));
  };

  useEffect(() => {
    fetchTickets();
  }, []);

  const sendReply = async () => {
    if (!selectedTicket || !replyText) return;

    await fetch("http://127.0.0.1:8000/admin/reply", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        ticket_id: selectedTicket.ticket_id,
        reply: replyText,
      }),
    });

    setReplyText("");
    setSelectedTicket(null);
    fetchTickets();
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <h1 className="text-3xl font-bold mb-6">
         Admin Support Dashboard
      </h1>

      {loading ? (
        <p className="text-gray-600">Loading tickets...</p>
      ) : (
        <TicketTable
          tickets={tickets}
          onReply={(ticket) => setSelectedTicket(ticket)}
        />
      )}

      {selectedTicket && (
        <div className="fixed bottom-6 right-6 bg-white shadow-xl rounded-lg p-4 w-96">
          <h3 className="font-semibold mb-2">
            Reply to Ticket
          </h3>

          <textarea
            value={replyText}
            onChange={(e) => setReplyText(e.target.value)}
            className="w-full border rounded p-2 mb-3"
            rows="3"
            placeholder="Type admin reply..."
          />

          <button
            onClick={sendReply}
            className="bg-indigo-600 text-white px-4 py-2 rounded"
          >
            Send Reply
          </button>
        </div>
      )}
    </div>
  );
}
