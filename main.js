// Image Submission Form Handling
const imageForm = document.getElementById('image-form');
const imageUrlInput = document.getElementById('image-url');
const errorMessage = document.getElementById('error-message');
const galleryContainer = document.getElementById('gallery-container');

// Message Board Form Handling
const messageForm = document.getElementById('message-form');
const messageInput = document.getElementById('message-input');
const messageError = document.getElementById('message-error');
const messagesContainer = document.getElementById('messages-container');

// Validate Image URL
function validateImageUrl(url) {
    // Check if URL is empty
    if (!url.trim()) {
        return 'Please enter an image URL.';
    }
    // Check if URL starts with http:// or https://
    if (!url.match(/^https?:\/\/.+/)) {
        return 'URL must start with http:// or https://';
    }
    // Check if URL ends with a common image extension
    if (!url.match(/\.(jpg|jpeg|png|gif)$/i)) {
        return 'URL must point to a valid image (jpg, jpeg, png, or gif).';
    }
    return '';
}

// Interactive Feature 1: Add Image to Gallery
imageForm.addEventListener('submit', (e) => {
    e.preventDefault(); // Prevent form submission
    const url = imageUrlInput.value;
    const error = validateImageUrl(url);
    
    if (error) {
        errorMessage.textContent = error;
        return;
    }
    
    // Clear error and add image to gallery
    errorMessage.textContent = '';
    const img = document.createElement('img');
    img.src = url;
    img.alt = 'Community shared image';
    img.classList.add('gallery-image');
    
    // Handle image load errors
    img.onerror = () => {
        errorMessage.textContent = 'Failed to load image. Please check the URL.';
        img.remove();
    };
    
    galleryContainer.appendChild(img);
    imageUrlInput.value = ''; // Clear input
});

// Interactive Feature 2: Post Message to Community Board
messageForm.addEventListener('submit', (e) => {
    e.preventDefault(); // Prevent form submission
    const message = messageInput.value.trim();
    
    // Validate message
    if (!message) {
        messageError.textContent = 'Please enter a message.';
        return;
    }
    if (message.length > 100) {
        messageError.textContent = 'Message must be 100 characters or less.';
        return;
    }
    
    // Clear error and add message to board
    messageError.textContent = '';
    const messageElement = document.createElement('p');
    messageElement.textContent = message;
    messageElement.classList.add('message');
    messagesContainer.appendChild(messageElement);
    messageInput.value = ''; // Clear input
});