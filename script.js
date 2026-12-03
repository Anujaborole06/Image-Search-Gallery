
async function searchImages() {

    const query = document.getElementById("searchInput").value.trim();

    const gallery = document.getElementById("gallery");
    const message = document.getElementById("message");

    if (query === "") {
        message.innerText = "Please enter an image name!";
        gallery.innerHTML = "";
        return;
    }

    gallery.innerHTML = "";
    message.innerText = "Loading images...";

    try {

        const response = await fetch(
            `https://api.pexels.com/v1/search?query=${encodeURIComponent(query)}&per_page=12`,
            {
                headers: {
                    Authorization: "rMhKaJAN6KtNQlHleQmXT0qnq3Qgpt4aoHmLRAA1in6poZOIeiXlSDdD"
                }
            }
        );

        if (!response.ok) {
            throw new Error("Unable to fetch images. Check your API key.");
        }

        const data = await response.json();

        gallery.innerHTML = "";

        if (data.photos.length === 0) {
            message.innerText = "No images found!";
            return;
        }

        message.innerText = data.photos.length + " images found";

        data.photos.forEach(photo => {

            const card = document.createElement("div");
            card.className = "image-card";

            const img = document.createElement("img");
            img.src = photo.src.medium;
            img.alt = photo.alt || query;

            const photographer = document.createElement("p");
            photographer.innerText = "Photo by " + photo.photographer;

            card.appendChild(img);
            card.appendChild(photographer);

            gallery.appendChild(card);

        });

    } catch (error) {

        message.innerText = error.message;
        gallery.innerHTML = "";

    }
}

// Search using Enter key
document.getElementById("searchInput").addEventListener("keypress", function(event) {

    if (event.key === "Enter") {
        searchImages();
    }

});
