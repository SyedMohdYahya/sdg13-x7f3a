const links = document.querySelectorAll("nav a")

links.forEach(link =>{
	if (link.getAttribute("href") === location.pathname.split("/").pop()){
		link.classList.add("active");
	}
});