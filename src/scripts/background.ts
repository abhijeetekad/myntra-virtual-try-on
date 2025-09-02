import { CONFIG } from '../../config/config';

// Function to fetch image as blob and convert to base64
async function fetchImageAsBase64(url: string): Promise<string> {
  try {
    const response = await fetch(url);
    const blob = await response.blob();
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onloadend = () => resolve(reader.result as string);
      reader.onerror = reject;
      reader.readAsDataURL(blob);
    });
  } catch (error) {
    console.error('Error fetching image:', error);
    throw error;
  }
}

// Function to call Gemini API
async function callGeminiAPI(userPhoto: string, productImageUrl: string): Promise<string> {
  console.log('Calling Gemini API...');
  
  try {
    // Convert product image URL to base64
    const productImage = await fetchImageAsBase64(productImageUrl);
    
    const url = CONFIG.API_ENDPOINT;
    const headers = {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${CONFIG.GEMINI_API_KEY}`
    };

    // Convert base64 URLs to proper format
    const userPhotoBase64 = userPhoto.split(',')[1]; // Remove data URL prefix
    const productImageBase64 = productImage.split(',')[1];

    const body = {
      contents: [{
        parts: [{
          text: "Replace the model in the product image with the person in the user's photo while keeping the outfit and product details intact. Maintain high quality and realism."
        }, {
          inline_data: {
            mime_type: "image/jpeg",
            data: userPhotoBase64
          }
        }, {
          inline_data: {
            mime_type: "image/jpeg",
            data: productImageBase64
          }
        }]
      }],
      generationConfig: {
        temperature: 0.4,
        topK: 32,
        topP: 1,
        maxOutputTokens: 2048,
      },
      safetySettings: [{
        category: "HARM_CATEGORY_DANGEROUS_CONTENT",
        threshold: "BLOCK_MEDIUM_AND_ABOVE"
      }]
    };

    console.log('Making API request...');
    const response = await fetch(url, {
      method: 'POST',
      headers,
      body: JSON.stringify(body)
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error('API Error:', response.status, errorText);
      throw new Error(`API call failed: ${response.status} ${errorText}`);
    }

    const data = await response.json();
    console.log('API Response:', data);

    // Extract the generated image from the response
    const generatedImage = data.candidates[0].content.parts[0].inlineData.data;
    return generatedImage;
  } catch (error) {
    console.error('Error calling Gemini API:', error);
    throw error;
  }
}

// Handle messages from content script
chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  if (message.type === 'PROCESS_IMAGE') {
    console.log('Received process image request');
    
    // Get user photo from storage
    chrome.storage.local.get(['userPhoto'], async (result) => {
      if (!result.userPhoto) {
        console.error('No user photo found in storage');
        sendResponse({ success: false, error: 'No user photo found' });
        return;
      }

      try {
        console.log('Found user photo, processing...');
        const generatedImage = await callGeminiAPI(
          result.userPhoto,
          message.data.productImage
        );

        console.log('Successfully generated image');
        sendResponse({
          success: true,
          generatedImage: `data:image/jpeg;base64,${generatedImage}`
        });
      } catch (error) {
        console.error('Error processing image:', error);
        sendResponse({ success: false, error: 'Failed to process image' });
      }
    });

    // Return true to indicate we'll send response asynchronously
    return true;
  }
});