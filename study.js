const main = document.querySelector("#study");
for (const [id, extra] of Object.entries(window.STUDY_UPDATES?.subjects ?? {})) {
  if (Object.hasOwn(subjects, id)) {
    subjects[id].questions.push(...extra.questions);
  } else {
    subjects[id] = { accent: "#28624c", guides: [], ...extra };
  }
}
let quiz;
let course;
let key;
let wrong;
const escapeText = value => String(value).replace(/[&<>"']/g, char => ({
  "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
})[char]);

function shuffle(items) {
  const shuffled = items.slice();
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}

function catalog() {
  document.title = "Ôn tập đại học · Các môn xây dựng";
  const cards = [
    ["co-hoc-dat/", "Cơ học đất", "Chương 4–7 · Lún và cố kết, sức chịu tải, mái dốc và tường chắn", "#246549"],
    ...Object.entries(subjects).map(([id, s]) => ["#" + id, s.name, s.topics, s.accent])
  ];
  main.innerHTML = `<section class="intro"><h1>Chọn môn ôn tập</h1><p>Luyện trắc nghiệm, xem lời giải và làm lại câu sai.</p></section>
    <div class="grid">${cards.map(([url, title, topics, color]) =>
      `<a class="tile" style="--accent:${color}" href="${url}"><h2>${escapeText(title)}</h2><p class="sub">${escapeText(topics)}</p><b>Vào học →</b></a>`).join("")}</div>`;
}

function home() {
  quiz = null;
  main.innerHTML = `<section class="intro"><a href="./">← Các môn</a><h1>${escapeText(course.name)}</h1><p>${escapeText(course.topics)}</p></section>
    <section class="panel"><h2>Luyện trắc nghiệm</h2><p>${course.questions.length} câu. Mỗi câu có lời giải sau khi bạn chọn đáp án.</p>
    <div class="actions"><button class="primary" data-do="start">Làm bài</button>
    <button data-do="retry" ${wrong.size ? "" : "disabled"}>Ôn câu sai (${wrong.size})</button></div></section>
    ${course.guides.length ? "<h2>Cách giải bài tập</h2>" : ""}${course.guides.map(([title, prompt, ...steps]) =>
      `<details><summary>${title}</summary><p>${prompt}</p><ol>${steps.map(s => `<li>${s}</li>`).join("")}</ol></details>`).join("")}
    ${course.resource ? `<a class="button" href="${course.resource}" target="_blank" rel="noopener">Mở thư mục bài tập Nền móng ↗</a>` : ""}`;
}

function renderQuestion() {
  const id = quiz.order[quiz.index];
  const [topic, prompt, correct, , , , explanation] = course.questions[id];
  const answered = quiz.answer !== null;
  const isRight = quiz.answer === correct;
  main.innerHTML = `<button data-do="home">← ${escapeText(course.name)}</button>
    <section class="panel"><p class="tag">Câu ${quiz.index + 1}/${quiz.order.length} · ${escapeText(topic)}</p>
    <h2>${escapeText(prompt)}</h2>${quiz.options.map((o, i) =>
      `<button class="option" data-do="answer" data-index="${i}" aria-pressed="${quiz.answer === o}" ${answered ? "disabled" : ""}>${"ABCD"[i]}. ${escapeText(o)}</button>`).join("")}
    ${answered ? `<div role="status" class="${isRight ? "right" : "wrong"}"><h3>${isRight ? "Chính xác" : "Đáp án đúng là " + escapeText(correct)}</h3><p>${escapeText(explanation)}</p></div>
      <button class="primary" data-do="next">${quiz.index + 1 === quiz.order.length ? "Xem kết quả" : "Câu tiếp theo"}</button>` : ""}</section>`;
}

function openQuestion() {
  quiz.answer = null;
  quiz.options = shuffle(course.questions[quiz.order[quiz.index]].slice(2, 6));
  renderQuestion();
}

function route() {
  key = location.hash.slice(1);
  quiz = null;
  if (!Object.hasOwn(subjects, key)) return catalog();
  course = subjects[key];
  document.title = course.name + " · Ôn tập đại học";
  wrong = new Set();
  try {
    const saved = JSON.parse(localStorage.getItem("on-tap-wrong:" + key));
    if (Array.isArray(saved)) wrong = new Set(saved.filter(id => Number.isInteger(id) && course.questions[id]));
  } catch { /* Có thể học tiếp khi bộ nhớ trình duyệt bị tắt. */ }
  home();
}

main.addEventListener("click", e => {
  const button = e.target.closest("button[data-do]");
  if (!button || button.disabled) return;
  switch (button.dataset.do) {
    case "home": home(); break;
    case "start":
    case "retry": {
      const ids = button.dataset.do === "retry" ? [...wrong] : course.questions.map((_, i) => i);
      quiz = { order: shuffle(ids), index: 0, score: 0 };
      openQuestion();
      break;
    }
    case "answer": {
      if (!quiz || quiz.answer !== null) return;
      const id = quiz.order[quiz.index];
      quiz.answer = quiz.options[Number(button.dataset.index)];
      if (quiz.answer === course.questions[id][2]) {
        quiz.score++;
        wrong.delete(id);
      } else wrong.add(id);
      try { localStorage.setItem("on-tap-wrong:" + key, JSON.stringify([...wrong])); } catch {}
      renderQuestion();
      break;
    }
    case "next":
      if (++quiz.index < quiz.order.length) openQuestion();
      else {
        const total = quiz.order.length;
        const grade = (quiz.score * 10 / total).toLocaleString("vi", {maximumFractionDigits: 2});
        main.innerHTML = `<section class="panel"><p class="tag">${escapeText(course.name)}</p><h1>${grade}/10</h1><p>Bạn chọn đúng ${quiz.score}/${total} câu.</p>
          <div class="actions"><button data-do="home">Về môn học</button>${wrong.size ? '<button class="primary" data-do="retry">Ôn câu sai</button>' : ""}</div></section>`;
      }
      break;
  }
});
window.addEventListener("hashchange", route);
route();
