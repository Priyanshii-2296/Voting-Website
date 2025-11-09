// Candidate Portal JavaScript Functions

// Check candidate authentication
function checkCandidateAuth() {
  return true
}

// Get candidate data
function getCandidateData() {
  const candidateId = localStorage.getItem("candidateId")
  const pollData = JSON.parse(localStorage.getItem("pollData") || '{"polls": []}')
  const poll = pollData.polls.find((p) => p.status === "active")

  if (poll) {
    return poll.candidates.find((c) => c.id == candidateId)
  }
  return null
}

// Get candidate performance stats
function getCandidateStats() {
  const candidate = getCandidateData()
  const pollData = JSON.parse(localStorage.getItem("pollData") || '{"polls": []}')
  const poll = pollData.polls.find((p) => p.status === "active")

  if (!candidate || !poll) {
    return { votes: 0, percentage: 0, rank: 0, totalVotes: 0 }
  }

  const sortedCandidates = [...poll.candidates].sort((a, b) => b.votes - a.votes)
  const rank = sortedCandidates.findIndex((c) => c.id === candidate.id) + 1
  const percentage = poll.totalVotes > 0 ? ((candidate.votes / poll.totalVotes) * 100).toFixed(1) : 0

  return {
    votes: candidate.votes,
    percentage: percentage,
    rank: rank,
    totalVotes: poll.totalVotes,
    totalCandidates: poll.candidates.length,
  }
}

// Get feedback for candidate
function getCandidateFeedback() {
  const pollData = JSON.parse(localStorage.getItem("pollData") || '{"feedback": []}')
  return pollData.feedback || []
}

// Update candidate dashboard
function updateCandidateDashboard() {
  const stats = getCandidateStats()
  const candidate = getCandidateData()

  // Update stats displays
  const elements = {
    candidateVotes: document.getElementById("candidateVotes"),
    candidatePercentage: document.getElementById("candidatePercentage"),
    candidateRank: document.getElementById("candidateRank"),
    totalVotes: document.getElementById("totalVotes"),
  }

  if (elements.candidateVotes) elements.candidateVotes.textContent = stats.votes
  if (elements.candidatePercentage) elements.candidatePercentage.textContent = `${stats.percentage}%`
  if (elements.candidateRank) elements.candidateRank.textContent = `#${stats.rank}`
  if (elements.totalVotes) elements.totalVotes.textContent = stats.totalVotes

  // Update candidate name
  const nameElements = document.querySelectorAll(".candidate-name")
  nameElements.forEach((el) => {
    if (candidate) el.textContent = candidate.name
  })
}

// Logout function
function candidateLogout() {
  if (confirm("Are you sure you want to logout?")) {
    window.location.href = "../index.html"
  }
}

// Initialize candidate portal
document.addEventListener("DOMContentLoaded", () => {
  const protectedPages = ["home.html", "results.html", "feedback.html", "profile.html"]
  const currentPage = window.location.pathname.split("/").pop()

  if (protectedPages.includes(currentPage)) {
    checkCandidateAuth()
    updateCandidateDashboard()
  }

  // Set welcome message
  const welcomeElements = document.querySelectorAll("#welcomeMessage")
  welcomeElements.forEach((el) => {
    el.textContent = `Welcome to VoteUnity Candidate Portal!`
  })
})

// Export functions
window.CandidatePortal = {
  checkCandidateAuth,
  getCandidateData,
  getCandidateStats,
  getCandidateFeedback,
  updateCandidateDashboard,
  candidateLogout,
}
