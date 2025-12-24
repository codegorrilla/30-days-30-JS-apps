import { marked } from "marked";

const editor = document.getElementById("editor");
const preview = document.getElementById("preview");

editor.addEventListener("input", (e) => {
	const markdownText = e.target.value;
	//preview.innerHTML = convertMarkdown(markdownText);
	preview.innerHTML = marked.parse(markdownText);
});

function convertMarkdown(text) {
	let html = text
		.replace(/^### (.*$)/gim, "<h3>$1</h3>") // H3
		.replace(/^## (.*$)/gim, "<h2>$1</h2>") // H2
		.replace(/^# (.*$)/gim, "<h1>$1</h1>") // H1
		.replace(/\*\*(.*)\*\*/gim, "<strong>$1</strong>") // Bold
		.replace(/\*(.*)\*/gim, "<em>$1</em>") // Italic
		.replace(/\[(.*?)\]\((.*?)\)/gim, "<a href='$2'>$1</a>") // Links
		.replace(/\n/gim, "<br />"); // Line breaks

	return html.trim();
}
