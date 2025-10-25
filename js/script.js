let words = [
  { id: 1, word: "arouse" },
  { id: 2, word: "pretty" },
  { id: 3, word: "grand" },
  { id: 4, word: "volume" },
  { id: 5, word: "draw" },
  { id: 6, word: "coach" },
  { id: 7, word: "provide" },
  { id: 8, word: "cope with" },
  { id: 9, word: "condition" },
  { id: 10, word: "land" },
  { id: 11, word: "scope" },
  { id: 12, word: "pack" },
  { id: 13, word: "craft" },
  { id: 14, word: "worth" },
  { id: 15, word: "urban" },
  { id: 16, word: "pond" },
  { id: 17, word: "familiar" },
  { id: 18, word: "tap" },
  { id: 19, word: "column" },
  { id: 20, word: "guilt" },
  { id: 21, word: "arm" },
  { id: 22, word: "chamber" },
  { id: 23, word: "owe" },
  { id: 24, word: "include" },
  { id: 25, word: "appoint" },
  { id: 26, word: "celebrate" },
  { id: 27, word: "abuse" },
  { id: 28, word: "dig" },
  { id: 29, word: "behavior" },
  { id: 30, word: "cable" },
];

const list = document.querySelector("#list");

function showList(arr) {
  list.innerHTML = "";

  arr.forEach((element) => {
    list.innerHTML += `
    <li>
        <span>${element.word}</span>
        <button data-id="${element.id}">Delete</button>
    </li>
    `;
  });
}

showList(words);

list.addEventListener("click", (event) => {
  if (event.target.tagName !== "BUTTON") return;

  const index = words.findIndex((element) => {
    return element.id === +event.target.getAttribute("data-id");
  });
  words.splice(index, 1);

  event.target.parentElement.remove();
  //   showList(words);
});

const inputAdd = document.querySelector("#add-wrap input");
const buttonAdd = document.querySelector("#add-wrap button");

buttonAdd.addEventListener("click", () => {
  const newWord = inputAdd.value.trim().toLowerCase();
  if (newWord) {
    const isExist = words.findIndex((element) => {
      return element.word === newWord;
    });
    if (isExist === -1) {
      words.push({ id: words.length + 1, word: newWord });

      showList(words);

      inputAdd.value = "";
      inputAdd.focus();
    } else {
      alert(`${newWord} sözü siyahıda mövcutdur`);
    }
  } else {
    alert("Daxil etmə sahəsi boşdur");
  }
});

const search = document.querySelector("#search-wrap input");

search.addEventListener("input", () => {
  const isExist = words.filter((element) => {
    return element.word.startsWith(search.value.trim().toLowerCase());
  });
  showList(isExist);
});
