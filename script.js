function autoGrow(element) {
    element.style.height = "auto";
    element.style.height = element.scrollHeight + "px";
}

document.querySelectorAll(".auto-grow").forEach(textarea => {
    textarea.addEventListener("input", () => autoGrow(textarea));
});

function prepararImpressao() {
    // Sincroniza campos de texto longo
    const ids = ["title", "persona", "top", "middle", "bottom", "seo"];
    ids.forEach(id => {
        const input = document.getElementById(id);
        const display = document.getElementById("print-" + id);
        display.textContent = input.value || "(Campo vazio)";
    });

    window.print();
}
function limparFormulario() {
    // Limpa todos os campos do formulário
    document.getElementById("contentMapForm").reset();

    // Limpa também os campos de impressão (espelhos)
    const prints = document.querySelectorAll(".print-field");
    prints.forEach(div => div.textContent = "");

    // Reajusta a altura dos textareas
    document.querySelectorAll(".auto-grow").forEach(textarea => {
        textarea.style.height = "auto";
    });
}
