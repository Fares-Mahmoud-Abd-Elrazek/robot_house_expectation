// =====================================
// GUESS THE HOUSE PRICE - GAME RULES
// =====================================

// Difficulty levels
const DIFFICULTY = {
  easy: {
    maxRange: 500000,
    pointsMultiplier: 1,
  },
  medium: {
    maxRange: 1000000,
    pointsMultiplier: 1.5,
  },
  normal: {
    maxRange: 1000000,
    pointsMultiplier: 1.5,
  },
  hard: {
    maxRange: 2000000,
    pointsMultiplier: 2,
  },
};

// Calculate score based on guessing accuracy
function calculateScore(guess, actualPrice, difficulty = "easy") {
  if (
    guess < 0 ||
    actualPrice <= 0 ||
    !Number.isFinite(guess) ||
    !Number.isFinite(actualPrice)
  ) {
    return 0;
  }

  const difference = Math.abs(guess - actualPrice);
  const percentageError = (difference / actualPrice) * 100;

  let score = 0;
  if (percentageError <= 2) {
    score = 100;
  } else if (percentageError <= 5) {
    score = 80;
  } else if (percentageError <= 10) {
    score = 60;
  } else if (percentageError <= 20) {
    score = 40;
  } else if (percentageError <= 30) {
    score = 20;
  } else {
    score = 0;
  }

  return Math.round(score * (DIFFICULTY[difficulty]?.pointsMultiplier || 1));
}

// Calculate coins earned
function calculateCoins(score) {
  if (score >= 100) return 50;
  if (score >= 80) return 40;
  if (score >= 60) return 30;
  if (score >= 40) return 20;
  if (score >= 20) return 10;
  return 5;
}

// Available upgrades
const UPGRADES = {
  hint: {
    name: "Price Hint",
    cost: 20,
    description: "Get a hint about the house price.",
  },
  extraTime: {
    name: "Extra Time",
    cost: 15,
    description: "Get more time to guess.",
  },
  removeOptions: {
    name: "Price Range",
    cost: 30,
    description: "Show a possible price range.",
  },
};

// Purchase an upgrade
function buyUpgrade(player, upgradeName) {
  const upgrade = UPGRADES[upgradeName];

  if (!upgrade) {
    return {
      success: false,
      message: "Upgrade not found.",
    };
  }

  if (!player || !Number.isFinite(player.coins) || player.coins < 0) {
    return {
      success: false,
      message: "Invalid player balance.",
    };
  }

  if (player.coins < upgrade.cost) {
    return {
      success: false,
      message: "Not enough coins!",
    };
  }

  player.coins -= upgrade.cost;

  return {
    success: true,
    message: "Upgrade purchased successfully!",
    coins: player.coins,
    upgrade: upgrade,
  };
}

// Check guessing result
function getGuessResult(guess, actualPrice) {
  if (
    !Number.isFinite(guess) ||
    guess < 0 ||
    !Number.isFinite(actualPrice) ||
    actualPrice <= 0
  ) {
    return "Enter valid prices.";
  }

  const difference = Math.abs(guess - actualPrice);
  const percentageError = (difference / actualPrice) * 100;

  if (percentageError <= 2) {
    return "Excellent! Almost perfect guess!";
  }
  if (percentageError <= 10) {
    return "Great guess!";
  }
  if (percentageError <= 20) {
    return "Good try!";
  }
  return "Not quite! Try again!";
}

window.GameRules = Object.freeze({
  DIFFICULTY,
  UPGRADES,
  calculateScore,
  calculateCoins,
  buyUpgrade,
  getGuessResult,
});
