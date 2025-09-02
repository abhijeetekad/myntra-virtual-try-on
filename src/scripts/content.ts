// Function to find Myntra product images
const findProductImages = (): HTMLImageElement[] => {
  // Debug: Log the current URL
  console.log('Current URL:', window.location.href);

  // More specific selectors for Myntra's structure
  const selectors = [
    // Main product image selectors
    '.image-grid-col img',
    '.image-grid-col picture img',
    '.image-grid-col source',
    // Backup selectors
    'img[src*="assets.myntassets.com"]',
    'img[src*="myntra"]'
  ];

  const images: HTMLImageElement[] = [];
  
  // Debug: Log all images on page first
  const allImages = document.querySelectorAll('img');
  console.log('Debug - All images found:', allImages.length);
  allImages.forEach(img => {
    console.log('Image src:', (img as HTMLImageElement).src);
  });

  // Try each selector
  selectors.forEach(selector => {
    const found = Array.from(document.querySelectorAll(selector));
    console.log(`Selector "${selector}" found ${found.length} images`);
    images.push(...found as HTMLImageElement[]);
  });

  // Filter out duplicates
  const uniqueImages = Array.from(new Set(images.map(img => img.src)))
    .map(src => images.find(img => img.src === src)!);

  // Filter out tiny images and icons
  const validImages = uniqueImages.filter(img => {
    const rect = img.getBoundingClientRect();
    const isLargeEnough = rect.width > 100 && rect.height > 100;
    const hasValidSrc = img.src && img.src.includes('myntassets.com');
    console.log(`Image ${img.src} - size: ${rect.width}x${rect.height}, valid: ${isLargeEnough && hasValidSrc}`);
    return isLargeEnough && hasValidSrc;
  });

  console.log('Found Myntra images:', validImages.length);
  return validImages;
};

// Function to process an image
const processImage = async (img: HTMLImageElement) => {
  if (img.dataset.processed) return; // Skip if already processed
  
  const originalSrc = img.src;
  if (!originalSrc || originalSrc.includes('data:image')) return; // Skip invalid images
  
  console.log('Processing image:', originalSrc);
  
  // Mark as processed
  img.dataset.processed = 'true';
  
  // Send message to background script
  try {
    const response = await chrome.runtime.sendMessage({
      type: 'PROCESS_IMAGE',
      data: {
        productImage: originalSrc
      }
    });

    if (response.success && response.generatedImage) {
      // Create container for smooth transition
      const container = document.createElement('div');
      container.style.position = 'relative';
      container.style.width = '100%';
      container.style.height = '100%';
      img.parentNode?.insertBefore(container, img);
      container.appendChild(img);

      // Apply generated image
      img.src = response.generatedImage;
      
      // Add hover effect
      container.addEventListener('mouseenter', () => img.src = originalSrc);
      container.addEventListener('mouseleave', () => img.src = response.generatedImage);
      
      // Add indicator that image is processed
      const indicator = document.createElement('div');
      indicator.style.position = 'absolute';
      indicator.style.top = '10px';
      indicator.style.right = '10px';
      indicator.style.background = '#ff3f6c';
      indicator.style.color = 'white';
      indicator.style.padding = '4px 8px';
      indicator.style.borderRadius = '4px';
      indicator.style.fontSize = '12px';
      indicator.textContent = 'Virtual Try-On';
      container.appendChild(indicator);
    }
  } catch (error) {
    console.error('Error processing image:', error);
  }
};

// Function to initialize processing
const initialize = () => {
  console.log('Initializing Myntra Virtual Try-On...');
  // Wait for images to load
  window.addEventListener('load', () => {
    console.log('Page fully loaded, processing images...');
    const images = findProductImages();
    images.forEach(processImage);
  });
};

// Initialize observer to watch for new images
const initializeObserver = () => {
  const observer = new MutationObserver((mutations) => {
    mutations.forEach((mutation) => {
      if (mutation.addedNodes.length) {
        const images = findProductImages();
        images.forEach(processImage);
      }
    });
  });

  observer.observe(document.body, {
    childList: true,
    subtree: true
  });
};

// Start processing
initialize();
initializeObserver();

// Add a message listener for debugging
chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  if (message.type === 'CHECK_STATUS') {
    const images = findProductImages();
    sendResponse({
      active: true,
      imagesFound: images.length,
      url: window.location.href
    });
  }
  return true;
});