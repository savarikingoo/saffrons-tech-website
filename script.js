// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      e.preventDefault();
      document.querySelector(this.getAttribute('href')).scrollIntoView({
        behavior: 'smooth'
      });
    });
  });
  
  // Toggle live chat (example)
  const chatButton = document.createElement('button');
  chatButton.textContent = 'Live Chat';
  chatButton.style.position = 'fixed';
  chatButton.style.bottom = '20px';
  chatButton.style.right = '20px';
  chatButton.style.backgroundColor = '#FF9933';
  chatButton.style.color = 'white';
  chatButton.style.border = 'none';
  chatButton.style.padding = '10px 20px';
  chatButton.style.borderRadius = '5px';
  chatButton.style.cursor = 'pointer';
  document.body.appendChild(chatButton);
  
  chatButton.addEventListener('click', () => {
    alert('Live chat is not implemented yet.');
  });
  // Add a live chat button to the footer
const chatButton = document.createElement('button');
chatButton.textContent = 'Live Chat';
chatButton.classList.add('chat-button');
document.querySelector('footer').appendChild(chatButton);

// Style the chat button
const chatButtonStyle = `
  .chat-button {
    position: fixed;
    bottom: 20px;
    right: 20px;
    background-color: #FF9933;
    color: white;
    border: none;
    padding: 10px 20px;
    border-radius: 5px;
    cursor: pointer;
    z-index: 1000;
  }
  .chat-button:hover {
    background-color: #e68a00;
  }
`;
const styleSheet = document.createElement('style');
styleSheet.innerText = chatButtonStyle;
document.head.appendChild(styleSheet);

// Chat button functionality
chatButton.addEventListener('click', () => {
  alert('Live chat is not implemented yet.');
});