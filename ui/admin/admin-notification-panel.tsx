"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { sendNotification } from "../../app/actions/actions";

export default function AdminNotificationPanel({
  numberOfSubscriptions,
}: {
  numberOfSubscriptions?: number;
}) {
  // console.log("numberOfSubscriptions in client:", numberOfSubscriptions);
  const [title, setTitle] = useState(""); 
  const [message, setMessage] = useState("");
  const [url, setUrl] = useState("");
  const [status, setStatus] = useState<null | string>(null);

  const router = useRouter();

  async function handleSend() {
    const result = await sendNotification(title, message, url);
    if (result.sent > 0) {
      setStatus(
        result.failed > 0
          ? `Sent to ${result.sent} subscription(s); ${result.failed} failed.`
          : `Sent to ${result.sent} subscription(s).`,
      );
    } else {
      setStatus(
        "error" in result
          ? (result.error ?? "Failed to send notification.")
          : `Failed to send to ${result.failed} subscription(s).`,
      );
    }
    setTitle("");
    setMessage("");
    setUrl("");
    router.refresh();
  }

  return (
    <div className="p-2">
      <h3 className="text-center font-bold mb-2">notification admin</h3>
      <p>
        {numberOfSubscriptions === 1
          ? `there is currently ${numberOfSubscriptions} person subscribed to notifications.`
          : `There are currently ${
              numberOfSubscriptions ?? "Loading..."
            } people subscribed to notifications.`}
      </p>
      <br />
      <p>send a new notification:</p>
      <input
        type="text"
        placeholder="enter notification title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        className="border p-1 rounded-md my-2 w-full max-w-md"
      />
      <br />
      <input
        type="text"
        placeholder="enter notification message"
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        className="border p-1 rounded-md my-2 w-full max-w-md"
      />
      <br />
      <input
        type="text"
        placeholder="enter url to open on click"
        value={url}
        onChange={(e) => setUrl(e.target.value)}
        className="border p-1 rounded-md my-2 w-full max-w-md"
      />
      <br />
      <button
        onClick={handleSend}
        className="mt-2 px-4 py-1 bg-blue-500 text-white rounded-md hover:bg-blue-600 border">
        send notification
      </button>
      {status && <p>{status}</p>}
    </div>
  );
}
