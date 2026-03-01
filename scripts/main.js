async function loadDocument(id,file) {
    const response = await fetch(file);
    let html = await response.text()
    document.getElementById(id).innerHTML = html
}