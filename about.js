// About page paragraph content
export const aboutParagraph = `Hello! I am a passionate software developer with expertise in building modern web applications using Next.js and React. I also have strong backend development skills with C#. I enjoy creating efficient, scalable solutions and continuously learning new technologies to enhance my craft.`;

// Function to render the about paragraph into a given DOM element
export const renderAbout = (containerId) => {
  const container = document.getElementById(containerId);
  if (container) {
    const p = document.createElement('p');
    p.textContent = aboutParagraph;
    p.className = 'about-text';
    container.appendChild(p);
  }
};

