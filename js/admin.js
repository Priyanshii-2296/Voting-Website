function checkAdminAuth() {
  return true
}

function getAdminStats() {
  const pollData = JSON.parse(localStorage.getItem("pollData") || '{"polls": [], "feedback": []}')
  const poll = pollData.polls.find((p) => p.status === "active")

  if (!poll) {
    return {
      totalPolls: pollData.polls.length,
      totalCandidates: 0,
      totalVoters: 0,
      totalVotes: 0,
      votingPercentage: 0,
      feedback: pollData.feedback || [],
    }
  }

  const totalVoters = Number.parseInt(localStorage.getItem("totalVoters") || "892")
  const votingPercentage = totalVoters > 0 ? ((poll.totalVotes / totalVoters) * 100).toFixed(1) : 0

  return {
    totalPolls: pollData.polls.length,
    totalCandidates: poll.candidates.length,
    totalVoters: totalVoters,
    totalVotes: poll.totalVotes,
    votingPercentage: votingPercentage,
    feedback: pollData.feedback || [],
  }
}

function declareResults() {
  if (confirm("Are you sure you want to declare the results? This action cannot be undone.")) {
    const pollData = JSON.parse(localStorage.getItem("pollData"))
    const poll = pollData.polls.find((p) => p.status === "active")

    if (poll) {
      poll.status = "completed"
      poll.declaredAt = new Date().toISOString()
      localStorage.setItem("pollData", JSON.stringify(pollData))

      showAdminNotification("Results declared successfully!", "success")
      updateAdminDashboard()
    }
  }
}

function updateAdminDashboard() {
  const stats = getAdminStats()

  const elements = {
    totalPolls: document.getElementById("totalPolls"),
    totalCandidates: document.getElementById("totalCandidates"),
    totalVoters: document.getElementById("totalVoters"),
    totalVotes: document.getElementById("totalVotes"),
    votingPercentage: document.getElementById("votingPercentage"),
  }

  Object.keys(elements).forEach((key) => {
    if (elements[key]) {
      elements[key].textContent = stats[key] + (key === "votingPercentage" ? "%" : "")
    }
  })

  const feedbackCount = document.getElementById("feedbackCount")
  if (feedbackCount) {
    feedbackCount.textContent = stats.feedback.length
  }
}

function showAdminNotification(message, type = "info") {
  const notification = document.createElement("div")
  notification.className = `fixed top-4 right-4 z-50 p-4 rounded-lg shadow-lg max-w-sm ${
    type === "success"
      ? "bg-green-500 text-white"
      : type === "error"
        ? "bg-red-500 text-white"
        : "bg-blue-500 text-white"
  }`
  notification.textContent = message

  document.body.appendChild(notification)
  setTimeout(() => notification.remove(), 5000)
}

function adminLogout() {
  if (confirm("Are you sure you want to logout?")) {
    window.location.href = "../index.html"
  }
}

document.addEventListener("DOMContentLoaded", () => {
  const protectedPages = [
    "home.html",
    "manage-voters.html",
    "manage-candidates.html",
    "manage-polls.html",
    "results.html",
    "profile.html",
    "feedback.html",
  ]
  const currentPage = window.location.pathname.split("/").pop()

  if (protectedPages.includes(currentPage)) {
    checkAdminAuth()
    updateAdminDashboard()
  }
})

window.AdminPortal = {
  checkAdminAuth,
  getAdminStats,
  declareResults,
  updateAdminDashboard,
  showAdminNotification,
  adminLogout,
}
