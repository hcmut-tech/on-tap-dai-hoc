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
  main.innerHTML = `<section class="intro"><h1>Chọn môn ôn tập</h1><p>Chọn môn để mở đề luyện tập và lời giải.</p></section>
    <div class="grid">${cards.map(([url, title, topics, color]) =>
      `<a class="tile" style="--accent:${color}" href="${url}"><h2>${escapeText(title)}</h2><p class="sub">${escapeText(topics)}</p><b>Vào học →</b></a>`).join("")}</div>`;
}

function home() {
  quiz = null;
  if (key === "be-tong-cot-thep") return writtenCourse();
  main.innerHTML = `<section class="intro"><a href="./">← Các môn</a><h1>${escapeText(course.name)}</h1><p>${escapeText(course.topics)}</p></section>
    <section class="panel"><h2>Luyện trắc nghiệm</h2><p>${course.questions.length} câu. Mỗi câu có lời giải sau khi bạn chọn đáp án.</p>
    <div class="actions"><button class="primary" data-do="start">Làm bài</button>
    <button data-do="retry" ${wrong.size ? "" : "disabled"}>Ôn câu sai (${wrong.size})</button></div></section>
    ${course.guides.length ? "<h2>Cách giải bài tập</h2>" : ""}${course.guides.map(([title, prompt, ...steps]) =>
      `<details><summary>${title}</summary><p>${prompt}</p><ol>${steps.map(s => `<li>${s}</li>`).join("")}</ol></details>`).join("")}
    ${course.resource ? `<a class="button" href="${course.resource}" target="_blank" rel="noopener">Mở thư mục bài tập Nền móng ↗</a>` : ""}`;
}

function writtenCourse() {
  const papers = window.STUDY_UPDATES?.writtenConcrete ?? [];
  const steps = items => `<ol>${items.map(s => `<li>${escapeText(s)}</li>`).join("")}</ol>`;
  main.innerHTML = `<section class="intro"><a href="./">← Các môn</a><h1>${escapeText(course.name)}</h1>
    <p>Giải từng ý trên giấy, sau đó mở lời giải để đối chiếu phép tính và hình vẽ.</p></section>
    ${papers.map(p => `<article><h2>${escapeText(p.title)}</h2><p>${escapeText(p.note)}</p>
      ${p.problems.map((problem, problemIndex) => `<section class="panel"><h3>${escapeText(problem.title)}</h3>
        ${problem.givens.map(s => `<p>${escapeText(s)}</p>`).join("")}
        ${problem.parts.map((part, partIndex) => `<section><h4>${escapeText(part.title)}</h4><p>${escapeText(part.task)}</p>
          <details><summary>Xem lời giải từng bước</summary>${steps(part.steps)}${examFigure(p.id, problemIndex, partIndex)}</details></section>`).join("")}</section>`).join("")}</article>`).join("")}
    <h2>Bài tập cơ bản</h2>${course.guides.map(([title, prompt, ...solution]) =>
      `<section class="panel"><h3>${escapeText(title)}</h3><p>${escapeText(prompt)}</p><details><summary>Xem lời giải từng bước</summary>${steps(solution)}</details></section>`).join("")}`;
}

function examFigure(id, problem, part) {
  if (id !== "ci2139-hk1-2025-2026-01") return "";
  if (problem === 0 && part === 2) {
    const ties = Array.from({length: 41}, (_, i) =>
      `<path d="M${28 + i * 8.6} 65v32" stroke="#548479"/>`).join("");
    return `<svg viewBox="0 0 410 157" role="img" aria-label="Mặt cắt dọc dầm, tải giữa nhịp và đai đều">
      <rect x="24" y="60" width="352" height="42" fill="#f4f1e7" stroke="#34554a"/>
      ${ties}<path d="M25 65h350 M25 97h350" stroke="#944b31" stroke-width="2"/>
      <path d="M200 22v33m-5-8 5 8 5-8 M25 113l6-10 6 10z M364 113l6-10 6 10z" fill="none" stroke="currentColor"/>
      <g fill="currentColor" font-size="13"><text x="211" y="35">63 kN</text><text x="110" y="131">8.000 mm · Ø8@200</text>
      <text x="24" y="151">Đai đầu cách mép gối 50 mm · Hình minh họa</text></g></svg>`;
  }
  if (problem !== 1 || part !== 2) return "";
  const x = m => 55 + 1.4 * m;
  const y = n => 252 - .085 * n;
  const points = [[0,2504],[139.2,1641],[203.9,906],[164.8,386.5],[95.1,0],[0,-563]];
  return `<svg viewBox="0 0 422 322" role="img" aria-label="Đường bao M–N và điểm kiểm tra tại M bằng 37 kN·m và N bằng 2200 kN">
    <g stroke="currentColor" fill="none"><path d="M55 19v289 M46 252h337"/>
    <polyline stroke="#21644e" stroke-width="2.5" points="${points.map(([m,n]) => x(m)+","+y(n)).join(" ")}"/>
    <path stroke-dasharray="3 3" d="M55 ${y(2200)}H${x(49.1)}"/></g>
    <g font-size="12" fill="currentColor"><text x="8" y="18">N (kN)</text><text x="349" y="276">M (kN·m)</text>
    ${[0,500,1000,1500,2000,2500,-500].map(n => `<text x="48" text-anchor="end" y="${y(n)+4}">${n}</text>`).join("")}
    ${[50,100,150,200].map(m => `<text x="${x(m)}" text-anchor="middle" y="273">${m}</text>`).join("")}
    ${points.map(([m,n], i) => `<circle cx="${x(m)}" cy="${y(n)}" r="3"/><text x="${x(m)+7}" y="${y(n)-4}">${i === 5 ? 6 : i}</text>`).join("")}
    <circle cx="${x(37)}" cy="${y(2200)}" r="4" fill="#a74325"/><text x="${x(49.1)+8}" y="${y(2200)+3}">(37; 2.200)</text></g></svg>`;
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
