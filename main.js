let words = [];
let currentIndex = 0;
let showingTranslation = false;
let currentModule = "";

// Fetch JSON based on module selection
async function loadModule(module) {
  try {
    const response = await fetch(`data/${module}.json`);
    words = await response.json();
    currentIndex = 0;
    currentModule = module;

    // Update flashcard color and caption
    const flashcard = document.getElementById("flashcard");
    flashcard.className = module; // Apply module-specific color class

    const caption = document.getElementById("module-caption");
    caption.textContent = `Start learning the ${module.replace("_", " ")}!`;

    showWord();
  } catch (error) {
    console.error("Error loading module:", error);
    document.getElementById("word").textContent = "Failed to load module.";
    document.getElementById("module-caption").textContent = "";
  }
}

// Called when user clicks a module button
function selectModule(module) {
  loadModule(module);
}

// Display the current word in German
function showWord() {
  const wordElement = document.getElementById("word");
  showingTranslation = false;
  if (words.length > 0) {
    wordElement.textContent = words[currentIndex].de;
  } else {
    wordElement.textContent = "No words in this module.";
  }
}

// Toggle between German and English
function toggleTranslation() {
  const wordElement = document.getElementById("word");
  if (words.length === 0) return;

  showingTranslation = !showingTranslation;
  wordElement.textContent = showingTranslation
    ? words[currentIndex].en
    : words[currentIndex].de;
}

// Move to the next word
function nextWord() {
  if (words.length === 0) return;

  currentIndex = (currentIndex + 1) % words.length;
  showWord();
}

// Event listeners for flashcard buttons
document.getElementById("toggle").addEventListener("click", toggleTranslation);
document.getElementById("next").addEventListener("click", nextWord);
