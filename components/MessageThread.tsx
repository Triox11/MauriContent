import { getMessages } from "@/lib/queries";
import { sendMessage } from "@/lib/actions";

// Simple in-app messaging thread for one accepted application (business ↔ creator).
export default async function MessageThread({
  applicationId,
  currentUserId,
}: {
  applicationId: string;
  currentUserId: string;
}) {
  const messages = await getMessages(applicationId);

  return (
    <div className="space-y-3">
      <h3 className="text-sm font-semibold text-slate-700">Messages</h3>

      <div className="space-y-2">
        {messages.length === 0 && (
          <p className="text-sm text-slate-400">
            No messages yet. Say hello and agree on the details.
          </p>
        )}
        {messages.map(({ message, sender }) => {
          const mine = message.senderId === currentUserId;
          return (
            <div
              key={message.id}
              className={`flex ${mine ? "justify-end" : "justify-start"}`}
            >
              <div
                className={`max-w-[80%] rounded-2xl px-3 py-2 text-sm ${
                  mine
                    ? "bg-brand text-white"
                    : "bg-slate-100 text-slate-800"
                }`}
              >
                {!mine && (
                  <div className="mb-0.5 text-xs font-semibold opacity-70">
                    {sender?.name ?? "Unknown"}
                  </div>
                )}
                <div className="whitespace-pre-wrap break-words">
                  {message.body}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <form action={sendMessage} className="flex items-center gap-2">
        <input type="hidden" name="applicationId" value={applicationId} />
        <input
          name="body"
          className="input"
          placeholder="Write a message…"
          autoComplete="off"
          required
        />
        <button className="btn-primary" type="submit">
          Send
        </button>
      </form>
    </div>
  );
}
