// ===== THEME TOGGLE =====
function toggleTheme() {
    document.body.classList.toggle('dark-mode');
    localStorage.setItem('theme', document.body.classList.contains('dark-mode') ? 'dark' : 'light');
    
    // Achievement: unlock if using dark mode
    if (document.body.classList.contains('dark-mode')) {
        unlockAchievement("🌙 Use dark mode");
    }
}

// Load saved theme
window.addEventListener('DOMContentLoaded', () => {
    const savedTheme = localStorage.getItem('theme') || 'light';
    if (savedTheme === 'dark') {
        document.body.classList.add('dark-mode');
    }
});

// ===== NAVIGATION =====
function navigateTo(screenId) {
    document.querySelectorAll(".screen").forEach(s => s.classList.remove("active"));
    document.getElementById(screenId).classList.add("active");
}

// ===== FLASHCARDS =====
function flipCard(card) {
    card.classList.toggle("flipped");
    updateFlashcardsProgress();
}

function updateFlashcardsProgress() {
    const total = document.querySelectorAll(".flashcard").length;
    const flipped = document.querySelectorAll(".flashcard.flipped").length;
    document.getElementById("flashcards-mastered").innerText = `${flipped}/${total}`;
    
    // Achievement: Master all 5
    if (flipped === total) {
        unlockAchievement("🎯 Master all 5 flashcards");
    }
}

// ===== QUIZZES =====
let quizScore = 0;

function checkAnswer(qName, correctAnswer) {
    const selected = document.querySelector(`input[name="${qName}"]:checked`);
    const resultDiv = document.getElementById(`result-${qName}`);

    if (!selected) {
        resultDiv.innerHTML = "❌ Please select an option.";
        resultDiv.className = "result incorrect";
        return;
    }

    if (selected.value === correctAnswer) {
        resultDiv.innerHTML = "✅ Correct!";
        resultDiv.className = "result correct";
        quizScore++;
    } else {
        resultDiv.innerHTML = "❌ Incorrect!";
        resultDiv.className = "result incorrect";
    }
    updateProfile();
    
    // Achievement: Score 5/5
    if (quizScore === 5) {
        unlockAchievement("🧠 Score 5/5 on quiz");
    }
}

// ===== BUDGET TRACKER =====
function updateBudget() {
    const income = Number(document.getElementById("income").value) || 0;
    const expense = Number(document.getElementById("expense").value) || 0;
    const savings = income - expense;

    document.getElementById("display-income").innerText = income.toLocaleString();
    document.getElementById("display-expense").innerText = expense.toLocaleString();
    document.getElementById("display-savings").innerText = savings.toLocaleString();

    const max = Math.max(income, expense, 1);
    const incomeHeight = (income / max) * 100;
    const expenseHeight = (expense / max) * 100;

    document.querySelector(".income-bar").style.height = `${incomeHeight}%`;
    document.querySelector(".expense-bar").style.height = `${expenseHeight}%`;

    const ratio = income > 0 ? Math.round((savings / income) * 100) : 0;
    document.getElementById("savings-ratio").innerText = `Savings Ratio: ${ratio}%`;

    // Achievement: Save 20%
    if (ratio >= 20) {
        unlockAchievement("💰 Save 20% of income");
    }

    updateProfile();
}

// ===== SAVINGS GOAL =====
function updateGoal() {
    const goalName = document.getElementById("goal-name").value || "Your Goal";
    const target = Number(document.getElementById("goal-target").value) || 0;
    const saved = Number(document.getElementById("goal-saved").value) || 0;

    document.getElementById("goal-title").innerText = goalName;

    const percentage = target > 0 ? Math.min((saved / target) * 100, 100) : 0;
    document.getElementById("progress-fill").style.width = `${percentage}%`;
    document.getElementById("progress-text").innerText = `${Math.round(percentage)}% Complete`;

    // Badges
    const badgeContainer = document.getElementById("badges-container");
    badgeContainer.innerHTML = "";
    if (percentage >= 25) badgeContainer.innerHTML += `<span class="badge">🥉</span>`;
    if (percentage >= 50) badgeContainer.innerHTML += `<span class="badge">🥈</span>`;
    if (percentage >= 75) badgeContainer.innerHTML += `<span class="badge">🥇</span>`;
    if (percentage >= 100) {
        badgeContainer.innerHTML += `<span class="badge">🏆</span>`;
        unlockAchievement("🏆 Reach 100% savings goal");
    }

    updateProfile(goalName, percentage);
}

// ===== TIPS =====
const tips = [
    "The 50/30/20 rule: 50% needs, 30% wants, 20% savings.",
    "Automate savings — pay yourself first before spending.",
    "Compound interest is called the 8th wonder of the world!",
    "Track your expenses daily to avoid overspending.",
    "Small savings add up — even ₱50/day becomes ₱18,250/year.",
    "Avoid debt for depreciating assets (like phones or clothes).",
    "Emergency fund = 3–6 months of living expenses.",
    "Review your budget every Sunday.",
    "Use cash envelopes for discretionary spending.",
    "Invest in knowledge — it pays the best interest."
];

function showRandomTip() {
    const randomTip = tips[Math.floor(Math.random() * tips.length)];
    alert("💡 " + randomTip);
}

// ===== PROFILE & ACHIEVEMENTS =====
let unlockedAchievements = new Set();

function updateProfile(goalName = "Not Set", percentage = 0) {
    document.getElementById("quiz-score").innerText = `${quizScore}/5`;
    document.getElementById("savings-status").innerText =
        goalName === "Your Goal" || goalName === "Not Set"
            ? "Not Set"
            : `${goalName} - ${Math.round(percentage)}%`;
}

function unlockAchievement(title) {
    if (unlockedAchievements.has(title)) return;
    unlockedAchievements.add(title);
    
    // Show achievement popup
    const popup = document.createElement('div');
    popup.innerHTML = `<div class="achievement-popup">🎉 ${title}</div>`;
    document.body.appendChild(popup);
    
    setTimeout(() => {
        popup.remove();
    }, 3000);
    
    // Add to achievements list visually
    const achievementsList = document.getElementById('achievements-list');
    const items = achievementsList.querySelectorAll('p');
    items.forEach(item => {
        if (item.textContent.includes(title.replace(/^[^ ]+ /, ''))) {
            item.style.opacity = "1";
            item.style.textDecoration = "none";
        }
    });
}

// Initialize achievements list
document.addEventListener('DOMContentLoaded', () => {
    const achievementsList = document.getElementById('achievements-list');
    achievementsList.querySelectorAll('p').forEach(p => {
        p.style.opacity = "0.6";
        p.style.textDecoration = "line-through";
    });
});