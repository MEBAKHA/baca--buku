
function showPage(page) {
  document.querySelectorAll(".page").forEach(p => p.style.display = "none");
  document.getElementById(page).style.display = "block";
}

function saveNovel() {
  let title = document.getElementById("titleInput").value;
  let content = document.getElementById("contentInput").value;

  if (title && content) {
    let novels = JSON.parse(localStorage.getItem("novels")) || [];
    novels.push({ title, content });
    localStorage.setItem("novels", JSON.stringify(novels));
    alert("Novel berhasil disimpan!");
    document.getElementById("titleInput").value = "";
    document.getElementById("contentInput").value = "";
    showNovels();
    showPage('read');
  } else {
    alert("Judul dan isi novel tidak boleh kosong! pokok nya harus isi dong!!");
  }
}

function showNovels() {
  let novels = JSON.parse(localStorage.getItem("novels")) || [];
  let list = document.getElementById("novelList");
  list.innerHTML = "";

  novels.forEach((novel, index) => {
    let div = document.createElement("div");
    div.innerHTML = `<h3>${novel.title}</h3><p>${novel.content}</p>`;
    list.appendChild(div);
  });
}

// Tampilkan novel saat pertama kali load
window.onload = showNovels;






       



   

   

    
