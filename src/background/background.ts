chrome.runtime.onInstalled.addListener(() => {
  console.log("Focus Timer installed");
});

chrome.runtime.onMessage.addListener((msg) => {
  if (msg.type === "TIMER_COMPLETE") {
    chrome.notifications.create({
      type: "basic",
      iconUrl: "icons/icon128.png",
      title: "Focus Timer",
      message: "Time’s up! Take a break 🎉"
    });
  }
});
