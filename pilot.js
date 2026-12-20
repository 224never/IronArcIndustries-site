(() => {
  "use strict";
  const picker = document.getElementById("pilot-topic");
  const email = document.getElementById("pilot-email");
  if (!picker || !email) return;
  const topics = new Map([
    ["general", "General / technical partnership"],
    ["infrastructure", "Infrastructure inspection"],
    ["humanitarian-response", "Humanitarian response"],
    ["agriculture", "Agricultural observation"],
    ["site-safety", "Security and site safety"]
  ]);
  function refresh() {
    const topic = topics.get(picker.value) || topics.get("general");
    const subject = "IronArc pilot: " + topic;
    const body = [
      "Hello IronArc,", "", "Pilot area: " + topic,
      "Site or setting (high level only):", "Question we want to answer:",
      "Who will review the observations:", "What a useful result would look like:", "", "Thanks,"
    ].join("\r\n");
    email.href = "mailto:contact@ironarcindustries.uk?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(body);
  }
  picker.addEventListener("change", refresh);
  for (const link of document.querySelectorAll("[data-pilot-topic]")) {
    link.addEventListener("click", () => {
      const key = link.dataset.pilotTopic;
      if (topics.has(key)) { picker.value = key; refresh(); }
    });
  }
  refresh();
  picker.parentElement.hidden = false;
})();
