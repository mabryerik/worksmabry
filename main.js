document.querySelectorAll("article").forEach(article => {
	article.addEventListener("click", e => {
		e.stopPropagation();

		const img = article.querySelector("img");
		const embed = article.querySelector(".embed");

		if (img) img.style.display = "none";
		if (embed) embed.style.display = "block";
	});
});