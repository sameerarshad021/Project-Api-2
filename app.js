const container = document.getElementById("container");
    const message = document.getElementById("message");

    fetch("https://jsonplaceholder.typicode.com/posts")
      .then(response => {
        if (!response.ok) {
          throw new Error("Error fetching posts");
        }
        return response.json();
      })
      .then(data => {
        message.style.display = "none";

        data.forEach(post => {
          container.innerHTML += `
            <div class="card">
              <h3>Post #${post.id}</h3>
              <h4>${post.title}</h4>
              <p>${post.body}</p>
            </div>
          `;
        });
      })
      .catch(error => {
        message.innerHTML = "Failed to load posts!";
      });