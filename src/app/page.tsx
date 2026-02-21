"use client";

import { useState, useEffect } from "react";

interface Notification {
  name: string;
  action: string;
  time: string;
  location?: string;
}

const SAMPLE_NOTIFICATIONS: Notification[] = [
  { name: "Marie L.", action: "just signed up", time: "2 minutes ago", location: "Paris, France" },
  { name: "Thomas K.", action: "purchased App Secrets", time: "5 minutes ago", location: "Lyon, France" },
  { name: "Sarah M.", action: "downloaded Shinobi", time: "8 minutes ago", location: "Tokyo, Japan" },
  { name: "Alex R.", action: "joined the community", time: "12 minutes ago", location: "Berlin, Germany" },
  { name: "Yuki T.", action: "completed lesson 5", time: "15 minutes ago", location: "Osaka, Japan" },
  { name: "Pierre D.", action: "left a 5-star review", time: "20 minutes ago", location: "Marseille, France" },
];

function NotificationPopup({ notification, visible }: { notification: Notification; visible: boolean }) {
  return (
    <div className={`fixed bottom-6 left-6 z-50 ${visible ? "animate-slide-in" : "animate-slide-out"}`}>
      <div className="bg-white dark:bg-gray-900 rounded-xl shadow-2xl border border-gray-200 dark:border-gray-800 p-4 flex items-center gap-3 max-w-sm">
        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center text-white font-bold text-sm">
          {notification.name.charAt(0)}
        </div>
        <div>
          <p className="text-sm">
            <span className="font-semibold">{notification.name}</span>{" "}
            {notification.action}
          </p>
          <p className="text-xs text-gray-400">
            {notification.time}
            {notification.location && ` - ${notification.location}`}
          </p>
        </div>
      </div>
    </div>
  );
}

export default function Home() {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [visible, setVisible] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [interval, setIntervalTime] = useState(5);
  const [duration, setDuration] = useState(4);

  // Custom notifications
  const [notifications, setNotifications] = useState(SAMPLE_NOTIFICATIONS);
  const [newName, setNewName] = useState("");
  const [newAction, setNewAction] = useState("");
  const [newLocation, setNewLocation] = useState("");

  useEffect(() => {
    if (!isPlaying) return;
    const show = () => {
      setVisible(true);
      setTimeout(() => setVisible(false), duration * 1000);
    };
    show();
    const timer = setInterval(() => {
      setCurrentIdx((prev) => (prev + 1) % notifications.length);
      show();
    }, interval * 1000);
    return () => clearInterval(timer);
  }, [isPlaying, interval, duration, notifications.length]);

  const addNotification = () => {
    if (!newName || !newAction) return;
    setNotifications([...notifications, { name: newName, action: newAction, time: "just now", location: newLocation || undefined }]);
    setNewName(""); setNewAction(""); setNewLocation("");
  };

  const generateScript = () => {
    return `<!-- Social Proof Widget -->
<script>
(function() {
  const notifications = ${JSON.stringify(notifications, null, 2)};
  let idx = 0;
  function show() {
    const n = notifications[idx];
    const div = document.createElement('div');
    div.innerHTML = \`<div style="position:fixed;bottom:24px;left:24px;z-index:9999;background:white;border-radius:12px;box-shadow:0 10px 40px rgba(0,0,0,0.15);padding:16px;display:flex;align-items:center;gap:12px;max-width:350px;animation:spSlideIn 0.5s ease-out;font-family:system-ui,sans-serif"><div style="width:40px;height:40px;border-radius:50%;background:linear-gradient(135deg,#3b82f6,#a855f7);display:flex;align-items:center;justify-content:center;color:white;font-weight:bold">\${n.name.charAt(0)}</div><div><p style="margin:0;font-size:14px"><strong>\${n.name}</strong> \${n.action}</p><p style="margin:2px 0 0;font-size:12px;color:#9ca3af">\${n.time}\${n.location ? ' - ' + n.location : ''}</p></div></div>\`;
    document.body.appendChild(div);
    setTimeout(() => div.remove(), ${duration * 1000});
    idx = (idx + 1) % notifications.length;
  }
  show();
  setInterval(show, ${interval * 1000});
  const style = document.createElement('style');
  style.textContent = '@keyframes spSlideIn{from{transform:translateX(-100%);opacity:0}to{transform:translateX(0);opacity:1}}';
  document.head.appendChild(style);
})();
</script>`;
  };

  return (
    <main className="min-h-screen p-6 md:p-10">
      <div className="max-w-4xl mx-auto space-y-6">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold">Social Proof Widget</h1>
            <p className="text-gray-500">Generate embeddable social proof notifications</p>
          </div>
          <button onClick={() => setIsPlaying(!isPlaying)}
            className={`px-4 py-2 rounded-lg text-white ${isPlaying ? "bg-red-600" : "bg-green-600"}`}>
            {isPlaying ? "⏹ Stop Preview" : "▶ Preview"}
          </button>
        </div>

        {/* Settings */}
        <div className="bg-white dark:bg-gray-900 rounded-xl p-6 border border-gray-200 dark:border-gray-800 grid grid-cols-2 gap-4">
          <div>
            <label className="text-sm text-gray-500">Show every (seconds)</label>
            <input type="number" value={interval} onChange={(e) => setIntervalTime(parseInt(e.target.value) || 5)}
              className="w-full rounded border px-3 py-2 dark:bg-gray-800" />
          </div>
          <div>
            <label className="text-sm text-gray-500">Display duration (seconds)</label>
            <input type="number" value={duration} onChange={(e) => setDuration(parseInt(e.target.value) || 4)}
              className="w-full rounded border px-3 py-2 dark:bg-gray-800" />
          </div>
        </div>

        {/* Notifications */}
        <div className="bg-white dark:bg-gray-900 rounded-xl p-6 border border-gray-200 dark:border-gray-800 space-y-4">
          <h2 className="font-semibold">Notifications ({notifications.length})</h2>
          <div className="space-y-2">
            {notifications.map((n, i) => (
              <div key={i} className="flex justify-between items-center p-2 bg-gray-50 dark:bg-gray-800 rounded-lg">
                <span className="text-sm"><strong>{n.name}</strong> {n.action} {n.location && `(${n.location})`}</span>
                <button onClick={() => setNotifications(notifications.filter((_, j) => j !== i))} className="text-xs text-red-500">✕</button>
              </div>
            ))}
          </div>
          <div className="grid grid-cols-4 gap-2">
            <input type="text" value={newName} onChange={(e) => setNewName(e.target.value)} placeholder="Name"
              className="rounded border px-2 py-1.5 text-sm dark:bg-gray-800" />
            <input type="text" value={newAction} onChange={(e) => setNewAction(e.target.value)} placeholder="Action"
              className="rounded border px-2 py-1.5 text-sm dark:bg-gray-800" />
            <input type="text" value={newLocation} onChange={(e) => setNewLocation(e.target.value)} placeholder="Location"
              className="rounded border px-2 py-1.5 text-sm dark:bg-gray-800" />
            <button onClick={addNotification} className="bg-blue-600 text-white rounded text-sm">Add</button>
          </div>
        </div>

        {/* Embed Code */}
        <div className="bg-white dark:bg-gray-900 rounded-xl p-6 border border-gray-200 dark:border-gray-800">
          <div className="flex justify-between items-center mb-3">
            <h2 className="font-semibold">Embed Code</h2>
            <button onClick={() => navigator.clipboard.writeText(generateScript())}
              className="text-xs bg-gray-100 dark:bg-gray-800 px-3 py-1 rounded">📋 Copy</button>
          </div>
          <pre className="bg-gray-900 text-green-400 rounded-lg p-4 text-xs overflow-x-auto max-h-60">
            {generateScript()}
          </pre>
          <p className="text-xs text-gray-400 mt-2">Paste this script before &lt;/body&gt; on your website.</p>
        </div>
      </div>

      {/* Live preview */}
      {isPlaying && <NotificationPopup notification={notifications[currentIdx]} visible={visible} />}
    </main>
  );
}
