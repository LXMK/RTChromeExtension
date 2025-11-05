// Copyright (c) 2025 Maik Luxa. All rights reserved.


/**
 * Handles context menu clicks to open a Rotten Tomatoes search in a new tab.
 * Validates the selected text and handles any errors during tab creation.
 */
chrome.contextMenus.onClicked.addListener((info, tab) => {
  if (info.menuItemId === "search_rotten_tomatoes") {
    // Validate that selection text exists and is not empty after trimming
    const selectedText = info.selectionText?.trim();
    if (!selectedText) {
      console.warn("RottenTomatoes.com Context Menu: Empty selection text, skipping search.");
      return;
    }

    const searchUrl = `https://www.rottentomatoes.com/search?search=${encodeURIComponent(selectedText)}`;

    // Create new tab with error handling
    chrome.tabs.create({ url: searchUrl }, (tab) => {
      if (chrome.runtime.lastError) {
        console.error("RottenTomatoes.com Context Menu: Failed to create tab:", chrome.runtime.lastError.message);
      }
    });
  }
});

/**
 * Creates a context menu item that appears when text is selected.
 * This runs once when the extension is installed or updated.
 */
chrome.runtime.onInstalled.addListener(() => {
  chrome.contextMenus.create({
    id: "search_rotten_tomatoes",
    title: "Search on RottenTomatoes.com",
    contexts: ["selection"]
  });
});
