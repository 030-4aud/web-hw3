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
    for (const m of list) {
        if (m.title.toLowerCase().includes(keyword)) {
            list_dic.push({ ...m })
        }
    }
    return list_dic;
};

const posterUrl = (path, size) => {
    return "https://image.tmdb.org/t/p/" + size + path;
}

function openDetail(title){
    const finded = movies.find(m => m.title === title);
    if (!finded) {
        return;
    }
    
    document.getElementById("detailBody").innerHTML = `
      <img src="${posterUrl(finded.poster, "w500")}" alt="${finded.title} 포스터">
      <h2>${finded.title}</h2>
      <p>개봉일 ${finded.date}, 평점 ${finded.rating}</p>
      <p>${finded.overview}</p>
    `;

    dialog.showModal();
}

const renderCards = (list) => {
    const board = document.querySelector(".board");
    board.innerHTML = "";
    for (const m of list) {
        const card = document.createElement("article");
        card.className = "card";
        card.setAttribute("data-type", m.type);
        card.setAttribute("data-title", m.title);
        if (m.rating >= 8) {
            card.classList.add("hot");
        }
        let posterimg;
        if (m.poster === null) {
            card.classList.add("no-poster");
            posterimg = `<div class="poster-fallback">${m.title[0]}</div>`;
        } else {
            posterimg = `<img class="poster" src="${posterUrl(m.poster, "w342")}" alt="${m.title} 포스터">`;
        }

        card.innerHTML = ` 
      ${posterimg}
      ${m.type === "boxoffice" ? `<span class="rank">${m.rank}</span>` : ""}
      <span class="badge">${m.rating}</span> 
      <div class="info"> 
        <h3>${m.title}</h3> 
        <p class="year">${m.year}</p>
        <button class="like" type="button">♥</button>
      </div>`;
        board.appendChild(card);
        if (liked.includes(m.title)) {
            card.querySelector(".like").className = "like liked";
        } else {
            card.querySelector(".like").className = "like";
        }
    }

    document.querySelector("#count").textContent = "총 " + list.length + "편";
    document.getElementById("likeCount").textContent = liked.length;

    if (list.length === 0) {
        board.classList.add("is-empty");
    } else {
        board.classList.remove("is-empty");
    }

};

function saveLiked() {
    localStorage.setItem("liked", JSON.stringify(liked));
}

function getView() {
    const keyword = document.querySelector("#q").value;
    const type = document.querySelector('input[name="type"]:checked').value; // 전체 or 내영화 or 박스오피스
    const sortKey = document.querySelector("#sort").value;

    let result = search(movies, keyword); // movies의 타이틀 중 키워드가 포함된 타이틀만 반환한 것이 result(리스트 내부 객체 리터럴 형태)

    if (type !== "all") { // 타입이 전체가 아니면
        result = result.filter((m) => m.type === type); // 해당 타입의 영화만 result에
    }

    const desc = sortKey !== "title";
    result = sortBy(result, sortKey, desc);

    return result;
}

function refresh() { renderCards(getView()); }

document.querySelector(".board").addEventListener("click", (e) => {
    const card = e.target.closest(".card");
    if (!card) {
        return;
    }

    const title = card.getAttribute("data-title")

    if (e.target.closest(".like")) {
        const i = liked.indexOf(title);
        if (i === -1) {
            liked.push(title);
        } else {
            liked.splice(i, 1);
        }
        saveLiked();
        refresh();
        return;
    }
    openDetail(title)
})
document.querySelector("#q").addEventListener("input", refresh);
document.querySelector("#sort").addEventListener("change", refresh);
document.querySelector("#typeFilter").addEventListener("change", refresh);
document.getElementById("closeDetail").addEventListener("click", () => {
    dialog.close();
});

refresh();