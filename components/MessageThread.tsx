import { getMessages } from "@/lib/queries";
import { sendMessage } from "@/lib/actions";
import { getLocale } from "@/lib/locale";

export default async function MessageThread({
  applicationId,
  currentUserId,
}: {
  applicationId: string;
  currentUserId: string;
}) {
  const locale = getLocale();
  const messages = await getMessages(applicationId);

  const placeholder =
    locale === "ar" ? "اكتب رسالة…" : locale === "fr" ? "Écrire un message…" : "Write a message…";
  const sendLabel =
    locale === "ar" ? "إرسال" : locale === "fr" ? "Envoyer" : "Send";
  const emptyLabel =
    locale === "ar"
      ? "لا رسائل بعد."
      : locale === "fr"
      ? "Aucun message pour l'instant."
      : "No messages yet.";
  const threadLabel =
    locale === "ar" ? "رسائل" : locale === "fr" ? "Messages" : "Messages";

  return (
    <div className="space-y-3">
      <h3 className="text-xs font-semibold uppercase tracking-widest text-slate-500">
        {threadLabel}
      </h3>

      <div className="space-y-2 max-h-64 overflow-y-auto pr-1">
        {messages.length === 0 && (
          <p className="text-sm text-slate-500 py-2">{emptyLabel}</p>
        )}
        {messages.map(({ message, sender }) => {
          const mine = message.senderId === currentUserId;
          return (
            <div
              key={message.id}
              className={`flex ${mine ? "justify-end" : "justify-start"}`}
            >
              <div
                className={`max-w-[80%] rounded-2xl px-3.5 py-2 text-sm leading-relaxed ${
                  mine
                    ? "bg-gradient-to-br from-teal-500 to-cyan-500 text-white shadow-lg shadow-teal-500/20"
                    : "glass-inner text-slate-200"
                }`}
              >
                {!mine && (
                  <div className="mb-0.5 text-[10px] font-semibold text-slate-400">
                    {sender?.name ?? "?"}
                  </div>
                )}
                <div className="whitespace-pre-wrap break-words">{message.body}</div>
              </div>
            </div>
          );
        })}
      </div>

      <form action={sendMessage} className="flex gap-2">
        <input type="hidden" name="applicationId" value={applicationId} />
        <input
          name="body"
          className="input flex-1"
          placeholder={placeholder}
          autoComplete="off"
          required
        />
        <button className="btn-primary shrink-0" type="submit">
          {sendLabel}
        </button>
      </form>
    </div>
  );
}
