(() => {
  "use strict";

  class HouseOwner {
    constructor(secretPrice) {
      this.secretPrice = secretPrice;
    }

    giveHint(guess) {
      if (guess === this.secretPrice) return "Correct!";
      return guess < this.secretPrice ? "Higher" : "Lower";
    }
  }

  class Bot {
    constructor(name, strategy, min, max) {
      this.name = name;
      this.strategy = strategy;
      this.low = min;
      this.high = max;
      this.lastGuess = null;
      this.lastHint = "Waiting";
    }

    makeGuess() {
      const span = this.high - this.low;
      if (this.strategy === "smart") {
        return this.low + Math.floor(span / 2);
      }

      let low = this.low;
      let high = this.high;
      if (this.strategy === "greedy") low += Math.ceil(span * 0.8);
      if (this.strategy === "cautious") high = low + Math.floor(span * 0.2);
      return low + Math.floor(Math.random() * (high - low + 1));
    }

    learn(guess, hint) {
      if (this.strategy !== "smart") return;
      if (hint === "Higher") this.low = guess + 1;
      if (hint === "Lower") this.high = guess - 1;
    }
  }

  const definitions = [
    { name: "Random Bot", strategy: "random", description: "Guesses anywhere in the remaining price range." },
    { name: "Greedy Bot", strategy: "greedy", description: "Favors the high end of the price range." },
    { name: "Cautious Bot", strategy: "cautious", description: "Favors the low end of the price range." },
    { name: "Smart Bot", strategy: "smart", description: "Uses binary search and updates its bounds from each hint." },
  ];

  const $ = (selector) => document.querySelector(selector);
  const minInput = $("#guessMin");
  const maxInput = $("#guessMax");
  const status = $("#guessStatus");
  const botsContainer = $("#guessBots");
  const log = $("#guessLog");
  const nextButton = $("#guessNext");
  let owner = null;
  let bots = [];
  let attempt = 0;
  let finished = true;

  function formatPrice(price) {
    return price.toLocaleString("en-US") + " EGP";
  }

  function showBots() {
    botsContainer.replaceChildren();
    bots.forEach((bot) => {
      const card = document.createElement("div");
      card.className = "guess-bot";
      const name = document.createElement("strong");
      name.textContent = bot.name;
      const detail = document.createElement("span");
      detail.textContent = bot.lastGuess === null
        ? bot.description
        : "Last guess: " + formatPrice(bot.lastGuess) + " · " + bot.lastHint;
      card.append(name, detail);
      botsContainer.appendChild(card);
    });
  }

  function startSimulation() {
    const min = Number(minInput.value);
    const max = Number(maxInput.value);
    if (!Number.isSafeInteger(min) || !Number.isSafeInteger(max) || min < 1 || max <= min) {
      status.textContent = "Enter whole-number prices with a minimum above zero and a maximum greater than the minimum.";
      return;
    }

    const secretPrice = min + Math.floor(Math.random() * (max - min + 1));
    owner = new HouseOwner(secretPrice);
    bots = definitions.map((bot) => new Bot(bot.name, bot.strategy, min, max));
    attempt = 0;
    finished = false;
    log.replaceChildren();
    showBots();
    status.textContent = "A secret price has been chosen. Run an attempt to see the bots guess.";
    nextButton.disabled = false;
  }

  function runAttempt() {
    if (finished || !owner) return;
    attempt += 1;
    let winner = null;

    bots.forEach((bot) => {
      if (winner) return;
      const guess = bot.makeGuess();
      const hint = owner.giveHint(guess);
      bot.lastGuess = guess;
      bot.lastHint = hint;
      bot.learn(guess, hint);

      const entry = document.createElement("li");
      entry.textContent = "Attempt " + attempt + " — " + bot.name + " guessed " +
        formatPrice(guess) + " · " + hint;
      log.appendChild(entry);
      if (hint === "Correct!") winner = bot;
    });

    showBots();
    if (winner) {
      status.textContent = winner.name + " found the secret price: " + formatPrice(owner.secretPrice) + ".";
      finished = true;
    } else if (attempt === 5) {
      status.textContent = "No bot found it in five attempts. The secret price was " + formatPrice(owner.secretPrice) + ".";
      finished = true;
    } else {
      status.textContent = "Attempt " + attempt + " complete. Run the next attempt to continue.";
    }
    nextButton.disabled = finished;
  }

  $("#guessGameOpen").addEventListener("click", () => {
    document.querySelectorAll(".drawer.open").forEach((drawer) => drawer.classList.remove("open"));
    $("#guessDrawer").classList.add("open");
  });
  $("#guessStart").addEventListener("click", startSimulation);
  nextButton.addEventListener("click", runAttempt);
  showBots();
})();
