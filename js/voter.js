// Voter Portal JavaScript Functions

// Enhanced Voter Portal JavaScript Functions

// Check if user is logged in
function checkAuth() {
  return true
}

// Logout function
function logout() {
  if (confirm("Are you sure you want to logout?")) {
    window.location.href = "../index.html"
  }
}

// Initialize demo data if not exists
function initializeDemoData() {
  if (!localStorage.getItem("demoInitialized")) {
    const sampleData = {
      polls: [
        {
          id: "POLL001",
          title: "Presidential Election 2024",
          description: "Choose your preferred candidate for President",
          status: "active",
          candidates: [
            {
              id: 1,
              name: "Alice Johnson",
              party: "Progressive Party",
              votes: 45,
              bio: "Experienced leader focused on education and healthcare reform.",
            },
            {
              id: 2,
              name: "Robert Smith",
              party: "Unity Party",
              votes: 38,
              bio: "Business leader committed to economic growth and job creation.",
            },
            {
              id: 3,
              name: "Sarah Davis",
              party: "Green Alliance",
              votes: 22,
              bio: "Environmental advocate promoting sustainable development.",
            },
          ],
          totalVotes: 105,
        },
      ],
      voters: 892,
      feedback: [
        {
          id: 1,
          voter: "Anonymous",
          rating: 5,
          comment: "Great voting experience!",
          timestamp: new Date().toISOString(),
        },
        {
          id: 2,
          voter: "Anonymous",
          rating: 4,
          comment: "Easy to use interface.",
          timestamp: new Date().toISOString(),
        },
      ],
    }

    localStorage.setItem("pollData", JSON.stringify(sampleData))
    localStorage.setItem("demoInitialized", "true")
  }
}

// Load poll data
function loadPollData() {
  const data = JSON.parse(localStorage.getItem("pollData") || '{"polls": []}')
  return data.polls
}

// Load votes data
function loadVotes() {
  const votes = JSON.parse(localStorage.getItem("votes") || "[]")
  return votes
}

// Load current poll
function getCurrentPoll() {
  const polls = loadPollData()
  return polls.find((poll) => poll.status === "active") || polls[0]
}

// Check if current user has voted
function hasUserVoted() {
  return localStorage.getItem("hasVoted") === "true"
}

// Cast vote
function castVote(candidateId) {
  if (hasUserVoted()) {
    showNotification("You have already voted!", "error")
    return false
  }

  const pollData = JSON.parse(localStorage.getItem("pollData"))
  const poll = pollData.polls.find((p) => p.status === "active")

  if (poll) {
    const candidate = poll.candidates.find((c) => c.id === Number.parseInt(candidateId))
    if (candidate) {
      candidate.votes += 1
      poll.totalVotes += 1
      localStorage.setItem("pollData", JSON.stringify(pollData))
      localStorage.setItem("hasVoted", "true")
      localStorage.setItem("votedFor", candidateId)
      showNotification(`Vote cast for ${candidate.name}!`, "success")
      return true
    }
  }
  return false
}

// Get vote statistics
function getVoteStats() {
  const poll = getCurrentPoll()
  if (!poll) return { total: 0, breakdown: {} }

  const breakdown = {}
  poll.candidates.forEach((candidate) => {
    breakdown[candidate.id] = {
      name: candidate.name,
      votes: candidate.votes,
      percentage: poll.totalVotes > 0 ? ((candidate.votes / poll.totalVotes) * 100).toFixed(1) : 0,
    }
  })

  return {
    total: poll.totalVotes,
    breakdown: breakdown,
  }
}

// Submit feedback
function submitFeedback(rating, comment) {
  const pollData = JSON.parse(localStorage.getItem("pollData"))
  const feedback = {
    id: Date.now(),
    voter: "Anonymous",
    rating: Number.parseInt(rating),
    comment: comment,
    timestamp: new Date().toISOString(),
  }

  pollData.feedback.push(feedback)
  localStorage.setItem("pollData", JSON.stringify(pollData))
  showNotification("Feedback submitted successfully!", "success")
}

// Update dashboard with current data
function updateDashboard() {
  const hasVoted = hasUserVoted()
  const stats = getVoteStats()
  const poll = getCurrentPoll()

  // Update vote count display
  const voteCountElements = document.querySelectorAll("[data-vote-count]")
  voteCountElements.forEach((el) => {
    el.textContent = stats.total
  })

  // Update candidate count
  const candidateCountElements = document.querySelectorAll("#candidateCount")
  candidateCountElements.forEach((el) => {
    el.textContent = poll ? poll.candidates.length : 0
  })

  // Update votes cast
  const votesCastElements = document.querySelectorAll("#votesCast")
  votesCastElements.forEach((el) => {
    el.textContent = stats.total
  })

  // Disable voting if already voted
  if (hasVoted) {
    const voteButtons = document.querySelectorAll('a[href="vote.html"]')
    voteButtons.forEach((button) => {
      button.classList.add("opacity-50", "cursor-not-allowed")
      button.innerHTML = button.innerHTML.replace("Vote Now", "Already Voted")
      button.onclick = (e) => {
        e.preventDefault()
        showNotification("You have already voted in this poll.", "info")
      }
    })
  }
}

// Form validation utilities
function validateForm(formId) {
  const form = document.getElementById(formId)
  if (!form) return true

  const inputs = form.querySelectorAll("input[required], select[required], textarea[required]")
  let isValid = true

  inputs.forEach((input) => {
    const value = input.value.trim()
    const isInputValid = value !== ""

    if (!isInputValid) {
      input.classList.add("border-red-500", "bg-red-50")
      input.classList.remove("border-gray-300")
      isValid = false

      // Add error message if not exists
      if (!input.nextElementSibling?.classList.contains("error-message")) {
        const errorMsg = document.createElement("div")
        errorMsg.className = "error-message text-red-500 text-sm mt-1"
        errorMsg.textContent = `${input.placeholder || "This field"} is required`
        input.parentNode.insertBefore(errorMsg, input.nextSibling)
      }
    } else {
      input.classList.remove("border-red-500", "bg-red-50")
      input.classList.add("border-gray-300")

      // Remove error message if exists
      const errorMsg = input.nextElementSibling
      if (errorMsg?.classList.contains("error-message")) {
        errorMsg.remove()
      }
    }
  })

  return isValid
}

// Show notification
function showNotification(message, type = "info") {
  // Remove existing notifications
  const existingNotifications = document.querySelectorAll(".notification")
  existingNotifications.forEach((n) => n.remove())

  const notification = document.createElement("div")
  notification.className = `notification fixed top-4 right-4 z-50 p-4 rounded-lg shadow-lg max-w-sm transform transition-all duration-300 ${
    type === "success"
      ? "bg-green-500 text-white"
      : type === "error"
        ? "bg-red-500 text-white"
        : type === "warning"
          ? "bg-amber-500 text-white"
          : "bg-cyan-500 text-white"
  }`

  notification.innerHTML = `
    <div class="flex items-center">
      <div class="flex-1">${message}</div>
      <button onclick="this.parentElement.parentElement.remove()" class="ml-2 text-white hover:text-gray-200">
        <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path>
        </svg>
      </button>
    </div>
  `

  document.body.appendChild(notification)

  // Auto remove after 5 seconds
  setTimeout(() => {
    if (notification.parentNode) {
      notification.style.transform = "translateX(100%)"
      setTimeout(() => notification.remove(), 300)
    }
  }, 5000)
}

// Initialize page
document.addEventListener("DOMContentLoaded", () => {
  // Initialize demo data
  initializeDemoData()

  // Check authentication for protected pages
  const protectedPages = ["home.html", "candidates.html", "vote.html", "results.html", "profile.html", "feedback.html"]
  const currentPage = window.location.pathname.split("/").pop()

  if (protectedPages.includes(currentPage)) {
    checkAuth()
  }

  // Update UI based on current state
  if (currentPage === "home.html" || currentPage === "index.html" || currentPage === "") {
    updateDashboard()
  }

  // Set welcome message
  const welcomeElements = document.querySelectorAll("#welcomeMessage")
  welcomeElements.forEach((el) => {
    el.textContent = `Welcome to VoteUnity!`
  })
})

// Export functions for global use
window.VoterPortal = {
  checkAuth,
  logout,
  loadPollData,
  loadVotes,
  getCurrentPoll,
  hasUserVoted,
  castVote,
  getVoteStats,
  submitFeedback,
  validateForm,
  showNotification,
  updateDashboard,
  initializeDemoData,
}
