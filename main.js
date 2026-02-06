const data = [
  "HTML",
  "CSS",
  "JavaScript",
  "React",
  "Vue",
  "Node",
  "TypeScript",
  "Redux",
];

const input = document.getElementById("search");
const list = document.getElementById("list");

function render(items) {
  list.innerHTML = "";

  if (items.length === 0) {
    list.innerHTML = "<li>Topilmadi</li>";
    return;
  }

  items.forEach((item) => {
    const li = document.createElement("li");
    li.textContent = item;
    list.appendChild(li);
  });
}

render(data);

input.addEventListener("input", () => {
  const value = input.value.toLowerCase();
  const filtered = data.filter((item) =>
    item.toLocaleLowerCase().includes(value),
  );
  render(filtered);
});
