// Load blog posts from blog.json
async function loadBlog() {
  try {
    const response = await fetch("./blog.json"); // Must be same folder as blog.html
    if (!response.ok) throw new Error("Network response was not ok");
    const blogPosts = await response.json();

    const container = document.getElementById("blogList");
    container.innerHTML = blogPosts.map(post => `
      <div class="blog-card">
        <img src="${post.image}" alt="${post.title}">
        <div class="blog-content">
          <h3>${post.title}</h3>
          <p>${post.excerpt}</p>
          <a href="${post.link}" target="_blank" class="blog-readmore">Read More</a>
        </div>
      </div>
    `).join("");

  } catch (error) {
    console.error("Error loading blog posts:", error);
    document.getElementById("blogList").innerHTML =
      "<p>Failed to load blog posts. Make sure blog.json is in the same folder and you run on a local server.</p>";
  }
}

document.addEventListener("DOMContentLoaded", loadBlog);
