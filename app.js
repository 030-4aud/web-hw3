const dialog = document.getElementById("detail");
const liked = JSON.parse(localStorage.getItem("liked") || "[]");

const sortBy = (list, key, desc) => {
    const sign = desc ? -1 : 1;
    return [...list].sort((a, b) => {
        if (typeof a[key] === "string") {
            return a[key].localeCompare(b[key]) * sign;
        }
        return (a[key] - b[key]) * sign;
    });
};

const search = (list, keyword) => {
    let list_dic = [];
    keyword = keyword.trim().toLowerCase()
    for(const m of list){
        if(m.title.toLowerCase().includes(keyword)){
            list_dic.push({...m})
        }
    }
    return list_dic;
};

const posterUrl = (path, size) => {
    return "https://image.tmdb.org/t/p/" + size + path;
}

function renderCards(list) {
    const board = document.querySelector("#board");
    board.innerHTML = "";
    for (const m of list) {
        const card = document.createElement("article");
        card.className = "card";
        if (m.rating >= 8) {
            card.classList.add("hot");
        }
        card.innerHTML = `
                <img class="poster" src="${posterUrl(m.poster, "w342")}" alt="${m.title} 포스터">
                <span class="badge">${m.rating.toFixed(1)}</span>
                <div class="info">
                <h2>${m.title}</h2>
                <p class="year">${m.year}</p>
                <button class="like" type="button">♥</button>
                </div>`;
        board.appendChild(card);
        card.dataset.id = m.id;
        card.onclick = function () { alert(m.overview); };
    }
    if (list.length === 0) { board.classList.add("is-empty"); } else { board.classList.remove("is-empty"); }
    updateLikeCount();
}

function saveLiked() {
    localStorage.setItem("liked", JSON.stringify(liked));
}