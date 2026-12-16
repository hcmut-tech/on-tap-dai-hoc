(() => {
  "use strict";
  const main = document.querySelector("#main");
  const bank = window.CI2137_BANK;
  if (!bank) {
    main.innerHTML = "<h1>Chưa mở được ngân hàng câu hỏi</h1><p>Hãy mở lại trang từ thư mục chứa đầy đủ các tệp của web.</p>";
    return;
  }
  const {chapters, cases, exercises} = bank;
  const questions = [...bank.questions, ...(window.STUDY_UPDATES?.soil ?? [])];
  const questionById = new Map(questions.map(question => [question.id, question]));
  const caseById = new Map(cases.map(scenario => [scenario.id, scenario]));
  const chapterById = new Map(chapters.map(chapter => [chapter.id, chapter]));
  const storeKey = "ci2137-study-v1";
  const routes = {
    "tong-quan":["Tổng quan","home"], "luyen-de":["Luyện & thi thử","quiz"],
    "ngan-hang":["Ngân hàng câu hỏi","library"], "cau-sai":["Câu làm sai","wrong"],
    "cach-giai":["Cách giải","guide"], "tai-lieu":["Tài liệu","files"],
  };
  const paths = {
    home:'<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>',
    quiz:'<path d="M9 6h11M9 12h11M9 18h11M4 6h.01M4 12h.01M4 18h.01" stroke-linecap="round"/>',
    library:'<path d="M4 6h15v15H4zM4 6l2-3h14M8 10h7m-7 4h7" stroke-linecap="round" stroke-linejoin="round"/>',
    wrong:'<path d="M20 8a8 8 0 1 0 0 8M20 3v5h-5M12 8v4l3 2" stroke-linecap="round" stroke-linejoin="round"/>',
    guide:'<path d="M5 3h10a3 3 0 0 1 3 3v15H7a3 3 0 0 1-3-3V5a2 2 0 0 1 1-2Zm0 14h13M8 7h6m-6 4h6" stroke-linecap="round" stroke-linejoin="round"/>',
    files:'<path d="M3 7a2 2 0 0 1 2-2h5l2 2h7a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" stroke-linejoin="round"/>'
  };
  const icon = name => `<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" aria-hidden="true">${paths[name]}</svg>`;
  const escape = value => String(value ?? "").replace(/[&<>"']/g, char => ({
    "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;"
  })[char]);
  const fold = value => String(value).toLocaleLowerCase("vi").normalize("NFD").replace(/\p{Diacritic}/gu,"").replace(/đ/g,"d");
  const numberFormat = new Intl.NumberFormat("vi-VN", {maximumFractionDigits:2});
  const n = value => numberFormat.format(value);
  const abc = index => "ABCD"[index] || "–";
  const load = () => {
    try { return JSON.parse(localStorage.getItem(storeKey)) || {}; }
    catch { return {}; }
  };
  const saved = load();
  const state = {
    history:saved.history || {}, session:saved.session?.ids?.every(id => questionById.has(id)) ? saved.session : null,
    config:{chapter:"all", topic:"all", kind:"all", mode:"practice", count:"20", minutes:"45", ...saved.config},
    bankChapter:"all", query:"", page:0, guideChapter:4, wrongChapter:"all", quizView:false,
  };
  function persist() {
    try {
      localStorage.setItem(storeKey,JSON.stringify({history:state.history, session:state.session, config:state.config}));
    } catch (_) { /* The current session still works if browser storage is disabled. */ }
  }
  function route() {
    const key = location.hash.slice(1);
    return Object.hasOwn(routes,key) ? key : "tong-quan";
  }
  function navigate(target, renderNow = false) {
    if (route() === target || renderNow) {
      if (location.hash !== "#" + target) location.hash = target;
      render();
    } else location.hash = target;
  }
  function pageHeading(title, description) {
    return `<div class="page-head"><h1>${title}</h1><p>${description}</p></div>`;
  }
  function optionTag(value, title, current) {
    return `<option value="${escape(value)}" ${String(value) === String(current) ? "selected" : ""}>${escape(title)}</option>`;
  }
  function chapterOptions(current, all = true) {
    return (all ? optionTag("all","Tất cả chương",current) : "") +
      chapters.map(c => optionTag(c.id,`Chương ${c.id} · ${c.title}`,current)).join("");
  }
  function chapterPills(active, action, all) {
    const items = all ? [{id:"all",title:"Tất cả"},...chapters] : chapters;
    return `<div class="pills" aria-label="Chọn chương">${items.map(c =>
      `<button class="pill" data-action="${action}" data-value="${c.id}" aria-pressed="${String(active)===String(c.id)}">${c.id === "all" ? c.title : "Chương "+c.id}</button>`
    ).join("")}</div>`;
  }
  const source = (chapter, page, text = "Xem trang trong PDF") =>
    `<span class="pill">${escape(text === "Xem trang trong PDF" ? "Tài liệu gốc" : text)} · Ch. ${chapter}, tr. ${page}</span>`;
  const wrongQuestions = () => questions.filter(q => state.history[q.id]?.last === "wrong");
  const triedCount = () => questions.filter(q => state.history[q.id]).length;
  const correctCount = () => questions.filter(q => state.history[q.id]?.last === "correct").length;
  function renderChrome() {
    const current = route();
    document.querySelector("#navigation").innerHTML = Object.entries(routes).map(([key,[name,symbol]]) =>
      `<a class="nav-item" href="#${key}" ${current === key ? 'aria-current="page"' : ""}>${icon(symbol)}${name}</a>`
    ).join("");
    document.querySelector("#breadcrumb").textContent = routes[current][0];
    document.querySelector("#top-status").textContent = `${n(triedCount())} / ${n(questions.length)} câu đã làm`;
  }
  function stat(value, label) {
    return `<div class="stat"><strong>${value}</strong><span>${label}</span></div>`;
  }
  function resumeCard() {
    const session=state.session;
    if (!session) return "";
    return `<div class="card resume"><div><strong>${session.result?"Lượt vừa hoàn thành":"Phiên đang làm"}</strong><p class="meta">${session.mode === "exam" ? "Thi thử" : "Luyện tập"} · ${Object.keys(session.picks).length}/${session.ids.length} câu đã chọn</p></div>
    <button class="btn quiet small" data-action="resume">${session.result?"Xem kết quả":"Tiếp tục"}</button></div>`;
  }
  function dashboard() {
    const terrain = `<svg class="terrain" viewBox="0 0 450 320" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <g fill="none" stroke="#c8e989" stroke-width="1">
      <path opacity=".7" d="M450 31C321 19 295 95 234 90S123 29 80 107s105 161 54 225"/>
      <path opacity=".75" d="M452 57C313 45 311 111 238 112S126 59 107 123s99 143 58 205"/>
      <path opacity=".8" d="M452 81C332 66 326 130 239 135s-106-43-107 4 85 110 57 189"/>
      <path opacity=".85" d="M450 103C331 91 337 150 241 157s-97-24-83 16 57 82 54 153"/>
      <path opacity=".9" d="M450 126C349 106 350 169 250 182s-82 3-65 28 56 51 54 119"/>
      <path d="M450 152C365 132 356 199 262 208s-18 46 1 118M450 177c-74-19-87 47-163 58s-9 34 6 94M450 204c-64-15-77 44-133 53s-29 39 1 66M450 231c-58-7-75 37-105 43s-23 29 8 51M450 260c-41-8-59 28-80 33s-5 20 17 33"/>
      </g>
      <g fill="#d4ef8b"><circle cx="243" cy="157" r="3"/><circle cx="318" cy="257" r="3"/><circle cx="378" cy="109" r="3"/></g>
    </svg>`;
    return `<section class="hero">${terrain}<div class="hero-content"><span class="kicker">Cơ học đất · CI2137</span>
      <h1>Mục tiêu 10</h1><p>Luyện trắc nghiệm theo chương, hiểu cách tính và làm lại các câu sai trước khi thi.</p>
      <div class="button-row"><button class="btn light" data-action="quick">Luyện nhanh 20 câu</button><button class="btn hero-quiet" data-action="exam-config">Thi thử</button></div>
      </div></section>
      <div class="stats" aria-label="Tổng quan tiến độ">${stat(n(questions.length),"Câu trắc nghiệm")}${stat(n(correctCount()),"Câu đã làm đúng")}${stat(n(wrongQuestions().length),"Câu cần làm lại")}</div>
      ${resumeCard()}
      <section class="section">
      <div class="section-head"><div><h2>Luyện theo chương</h2><p class="muted">Chọn chương hoặc nhóm kiến thức bạn muốn luyện.</p></div></div>
      <div class="chapter-grid">${chapters.map(chapter => {
        const pool=questions.filter(q => q.chapter === chapter.id);
        const count=pool.filter(q => state.history[q.id]?.last === "correct").length;
        return `<button class="card chapter" data-action="choose-chapter" data-value="${chapter.id}">
          <span class="chapter-label">Chương ${chapter.id}</span><strong>${escape(chapter.title)}</strong>
          <span class="meta">${pool.length} câu · ${count} đúng</span>
          <span class="track" aria-hidden="true"><span style="width:${Math.round(count/pool.length*100)}%"></span></span></button>`;
      }).join("")}</div>
      </section>
      <section class="section grid">
       <article class="card"><h2>Cách giải bài tập</h2><p class="muted">Công thức, trình tự giải và ${exercises.length} bài mẫu có lời giải theo từng bước.</p><a class="btn quiet small" href="#cach-giai">Xem cách giải</a></article>
       <article class="card"><h2>Sổ câu sai</h2><p class="muted">Làm lại các câu đang sai. Khi trả lời đúng, câu đó rời khỏi sổ.</p><a class="btn quiet small" href="#cau-sai">Mở sổ câu sai</a></article>
      </section>`;
  }
  function eligible(config = state.config) {
    return questions.filter(q => (config.chapter === "all" || q.chapter === Number(config.chapter))
      && (config.topic === "all" || q.topic === config.topic)
      && (config.kind === "all" || (config.kind === "core" ? q.core : q.kind === config.kind)));
  }
  function setup() {
    const config = state.config;
    const topics = config.chapter === "all" ? [] : [...new Set(questions.filter(q => q.chapter === Number(config.chapter) && q.kind === "mc").map(q => q.topic))];
    const available = eligible().length;
    return `${pageHeading("Luyện & thi thử","Luyện để xem lời giải ngay, hoặc thi có đồng hồ và xem đáp án sau khi nộp.")}
      ${resumeCard()}
      <form class="card section" id="quiz-config">
        <fieldset class="mode-picker"><legend class="field-label">Hình thức làm bài</legend><div class="grid">
          <label class="mode"><input name="mode" type="radio" value="practice" ${config.mode==="practice"?"checked":""}><strong>Luyện từng câu</strong><small>Kiểm tra đáp án và lời giải sau mỗi câu.</small></label>
          <label class="mode"><input name="mode" type="radio" value="exam" ${config.mode==="exam"?"checked":""}><strong>Thi thử</strong><small>Làm đề có thời gian, chấm trên thang điểm 10.</small></label>
        </div></fieldset>
        <div class="field-grid">
         <div class="field"><label for="chapter">Chương</label><select id="chapter" name="chapter">${chapterOptions(config.chapter)}</select></div>
         <div class="field"><label for="topic">Nhóm kiến thức</label><select id="topic" name="topic" ${topics.length?"":"disabled"}>${optionTag("all","Tất cả nhóm",config.topic)}${topics.map(t => optionTag(t,t,config.topic)).join("")}</select></div>
         <div class="field"><label for="kind">Loại câu hỏi</label><select id="kind" name="kind">${[["all","Tất cả"],["mc","Câu theo chủ đề"],["case","Câu tình huống"],["core","Câu cốt lõi có dấu ★"]].map(([id,title]) => optionTag(id,title,config.kind)).join("")}</select></div>
         <div class="field"><label for="count">Số câu</label><select id="count" name="count">${[10,20,30,40,60].map(count => optionTag(count,count+" câu",config.count)).join("")}</select></div>
         ${config.mode === "exam" ? `<div class="field"><label for="minutes">Thời gian</label><select id="minutes" name="minutes">${[15,30,45,60,90].map(m => optionTag(m,m+" phút",config.minutes)).join("")}</select></div>` : ""}
        </div>
        <div class="button-row form-tail"><button class="btn" type="submit" ${available?"":"disabled"}>Bắt đầu làm bài</button>
        <p class="meta">${n(available)} câu phù hợp${available > 0 && available < Number(config.count) ? " · Lượt này dùng toàn bộ số câu phù hợp." : ""}</p></div>
        ${available ? "" : '<p class="alert">Không có câu phù hợp. Hãy chọn nhóm hoặc loại câu khác.</p>'}
      </form>`;
  }
  function shuffle(input) {
    const items = input.slice();
    for (let i=items.length-1;i>0;i--) {
      const j = Math.floor(Math.random()*(i+1));
      [items[i],items[j]] = [items[j],items[i]];
    }
    return items;
  }
  function start(input, mode="practice", count=20, minutes=45, preserveOrder=false) {
    if (!input.length) return;
    if (state.session && !state.session.result && Object.keys(state.session.picks).length > 0 &&
      !window.confirm("Bạn muốn thay lượt đang làm bằng lượt mới? Các câu đã được chấm vẫn lưu trong tiến độ.")) return;
    const picked = (preserveOrder ? input : shuffle(input)).slice(0,count);
    state.session = {
      mode, ids:picked.map(q=>q.id), index:0, picks:{}, graded:{}, result:null,
      deadline:mode === "exam" ? Date.now()+minutes*60000 : null,
    };
    state.quizView = true;
    persist();
    navigate("luyen-de");
  }
  function grade(question, pick) {
    const previous = state.history[question.id] || {attempts:0,correct:0};
    const correct = pick === question.answer;
    state.history[question.id] = {
      attempts:previous.attempts+1, correct:previous.correct+(correct?1:0),
      last:correct?"correct":"wrong", lastPick:pick ?? null,
    };
  }
  function check() {
    const s = state.session;
    if (!s || s.result || s.mode !== "practice") return;
    const id = s.ids[s.index];
    if (s.graded[id] || !Object.hasOwn(s.picks,id)) return;
    s.graded[id] = true;
    grade(questionById.get(id),s.picks[id]);
    persist();
    render();
    document.querySelector("#answer-feedback")?.focus();
  }
  function finish(timedOut=false) {
    const s = state.session;
    if (!s || s.result) return;
    for (const id of s.ids) {
      if (!s.graded[id]) grade(questionById.get(id),s.picks[id]);
    }
    s.result = {timedOut};
    persist();
    render();
    window.scrollTo(0,0);
  }
  function displayTimer() {
    const s = state.session;
    if (!s || s.result || !s.deadline) return;
    const remaining = Math.max(0,Math.ceil((s.deadline-Date.now())/1000));
    if (remaining === 0) {
      finish(true);
      return;
    }
    const node = document.querySelector("#timer");
    if (node) {
      node.textContent = `${String(Math.floor(remaining/60)).padStart(2,"0")}:${String(remaining%60).padStart(2,"0")}`;
      node.classList.toggle("low",remaining<120);
    }
  }
  const answerDetails = q => {
    const text = escape(q.explanation || "Xem đáp án và lời giải trong tài liệu gốc của chương.");
    return `<p>${text}</p>${q.page ? source(q.chapter,q.page) : ""}`;
  };
  function quiz() {
    const s = state.session;
    if (s.result) return result();
    const q = questionById.get(s.ids[s.index]);
    const pick = s.picks[q.id];
    const checked = Boolean(s.graded[q.id]);
    const answered = Object.keys(s.picks).length;
    const caseInfo = caseById.get(q.caseId);
    const title = s.mode === "exam" ? "Thi thử" : "Luyện từng câu";
    return `<div class="activity-head"><div><h1>${title}</h1><p class="meta">Câu ${s.index+1}/${s.ids.length} · ${answered} đã chọn</p></div>
      <div class="button-row">${s.deadline?'<span id="timer" class="timer" aria-label="Thời gian còn lại"></span>':""}<button class="btn quiet small" data-action="end">Nộp bài</button></div></div>
      <div class="track" aria-hidden="true"><span style="width:${answered/s.ids.length*100}%"></span></div>
      <div class="section quiz-layout">
      <section class="card quiz-card" aria-label="Câu hỏi hiện tại">
        <div class="meta">Chương ${q.chapter} · ${escape(q.code)}${q.core?" · ★ Cốt lõi":""}</div>
        ${caseInfo ? `<div class="context"><strong>${escape(caseInfo.title)}</strong><p>${escape(caseInfo.text)}</p></div>` : ""}
        ${q.context ? `<details class="context"><summary>Quy ước của nhóm câu</summary><p>${escape(q.context)}</p></details>` : ""}
        <h2>${escape(q.prompt)}</h2>
        <div class="options" aria-label="Các lựa chọn">${q.options.map((option,i) => `<button class="option ${checked && i===q.answer?"correct":checked && i===pick?"incorrect":""}" data-action="pick" data-value="${i}" aria-pressed="${pick===i}" ${checked?"disabled":""}>
          <span class="letter">${abc(i)}</span><span>${escape(option)}</span></button>`).join("")}</div>
        ${checked ? `<div class="feedback ${pick===q.answer?"":"wrong"}" id="answer-feedback" tabindex="-1"><strong>${pick===q.answer?"Chính xác":"Chưa đúng"} · Đáp án ${abc(q.answer)}</strong>${answerDetails(q)}</div>` : ""}
        <div class="quiz-actions"><button class="btn quiet small" data-action="previous" ${s.index===0?"disabled":""}>Câu trước</button><div class="button-row">
        ${s.mode==="practice"&&!checked?`<button class="btn" data-action="check" ${pick===undefined?"disabled":""}>Kiểm tra đáp án</button>`:""}
        ${s.index+1<s.ids.length?`<button class="btn ${s.mode==="practice"&&!checked?"quiet":""}" data-action="next">Câu tiếp</button>`:`<button class="btn" data-action="end">Xem kết quả</button>`}</div></div>
      </section>
      <aside class="card map"><h3>Phiếu trả lời</h3>
      <div class="number-grid">${s.ids.map((id,i) => {
        const marked=Object.hasOwn(s.picks,id);
        const status=s.graded[id] && s.picks[id]!==questionById.get(id).answer ? "wrong":marked?"answered":"";
        return `<button class="${status} ${s.index===i?"current":""}" aria-label="Câu ${i+1}${marked?", đã chọn":""}" ${i===s.index?'aria-current="step"':""} data-action="jump" data-value="${i}">${i+1}</button>`;
      }).join("")}</div><p class="meta">${answered}/${s.ids.length} câu đã chọn</p></aside>
      </div>`;
  }
  function result() {
    const s = state.session;
    const all = s.ids.map(id=>questionById.get(id));
    const correct = all.filter(q => s.picks[q.id]===q.answer);
    const wrong = all.filter(q=>s.picks[q.id]!==q.answer);
    const unanswered = all.filter(q=>!Object.hasOwn(s.picks,q.id)).length;
    return `${pageHeading("Kết quả lượt làm bài",s.result.timedOut?"Đã hết thời gian. Bài thi được chấm theo các lựa chọn đã lưu.":"Xem lại lời giải và luyện tiếp những câu bạn chưa làm đúng.")}
     <div class="card result-card"><div class="result-score">${n(10*correct.length/all.length)} <small>/ 10</small></div>
      <p>${correct.length} đúng · ${wrong.length-unanswered} sai · ${unanswered} bỏ trống</p>
      <div class="button-row">${wrong.length?'<button class="btn" data-action="retry-result">Làm lại câu sai</button>':""}<button class="btn quiet" data-action="new-config">Đổi cấu hình đề</button><a class="btn quiet" href="#tong-quan">Về tổng quan</a></div>
     </div><section class="section"><h2>Lời giải chi tiết</h2><div class="list">
     ${all.map((q,i) => {
       const pick=s.picks[q.id];
       const verdict=pick===q.answer?"Đúng":pick===undefined?"Bỏ trống":"Sai";
       const info=caseById.get(q.caseId);
       return `<details class="card"><summary>Câu ${i+1} · ${verdict} · ${escape(q.code)}</summary><div>
         ${info?`<div class="context"><strong>${escape(info.title)}</strong><p>${escape(info.text)}</p></div>`:""}
         <p>${escape(q.prompt)}</p><p>Lựa chọn: <strong>${pick===undefined?"Bỏ trống":abc(pick)+". "+escape(q.options[pick])}</strong><br>Đáp án: <strong>${abc(q.answer)}. ${escape(q.options[q.answer])}</strong></p>
         ${answerDetails(q)}</div></details>`;
     }).join("")}</div></section>`;
  }
  function questionRows(list) {
    return list.map(q => `<button class="list-row" data-action="one-question" data-value="${q.id}"><span>
      <span class="meta">Chương ${q.chapter} · Câu ${q.number} · ${escape(q.code)}${q.core?" · ★":""}</span>
      <strong>${escape(q.prompt)}</strong></span><span class="chev" aria-hidden="true">›</span></button>`).join("");
  }
  function libraryResults() {
    const query = fold(state.query.trim());
    const matches=questions.filter(q=>{
      if(state.bankChapter!=="all" && q.chapter!==Number(state.bankChapter)) return false;
      return !query || fold(`${q.code} ${q.number} ${q.topic} ${q.prompt}`).includes(query);
    });
    const maxPage=Math.max(0,Math.ceil(matches.length/18)-1);
    state.page=Math.min(state.page,maxPage);
    const offset=state.page*18;
    return `<div class="section-head"><p class="meta">${n(matches.length)} câu tìm thấy</p></div>
      <div class="list">${matches.length?questionRows(matches.slice(offset,offset+18)):'<div class="card empty">Không tìm thấy câu phù hợp.</div>'}</div>
      ${maxPage?`<div class="pager"><button class="btn quiet small" data-action="bank-prev" ${state.page===0?"disabled":""}>Trang trước</button><span class="meta">Trang ${state.page+1}/${maxPage+1}</span><button class="btn quiet small" data-action="bank-next" ${state.page===maxPage?"disabled":""}>Trang sau</button></div>`:""}`;
  }
  function library() {
    return `${pageHeading("Ngân hàng câu hỏi","Tìm theo từ khóa hoặc mã câu trong PDF, rồi chọn một câu để luyện.")}
    ${chapterPills(state.bankChapter,"bank-chapter",true)}
    <div class="field"><label for="bank-search">Tìm câu hỏi</label><input type="search" id="bank-search" placeholder="Ví dụ: cố kết, Bishop, OT7.1.01" value="${escape(state.query)}"></div>
    <div class="section" id="bank-results">${libraryResults()}</div>`;
  }
  function wrongPage() {
    const list=wrongQuestions().filter(q=>state.wrongChapter==="all"||q.chapter===Number(state.wrongChapter));
    return `${pageHeading("Sổ câu sai","Những câu sai hoặc bỏ trống trong lượt nộp bài được lưu trên trình duyệt này.")}
    ${chapterPills(state.wrongChapter,"wrong-chapter",true)}
    ${list.length ? `<div class="section-head"><p class="muted">${list.length} câu cần ôn</p><button class="btn small" data-action="retry-wrong">Luyện lại ${Math.min(20,list.length)} câu</button></div><div class="list">${questionRows(list)}</div>` :
    '<div class="card empty"><h2>Chưa có câu cần làm lại</h2><p class="muted">Làm một lượt trắc nghiệm để tạo sổ ôn cá nhân.</p><a class="btn" href="#luyen-de">Luyện trắc nghiệm</a></div>'}`;
  }
  function guide() {
    const chapter = chapterById.get(Number(state.guideChapter));
    const methods=window.CI2137_METHODS?.[chapter.id] || [];
    const examples=exercises.filter(ex=>ex.chapter===chapter.id);
    return `${pageHeading("Cách giải bài tập","Học cách nhận ra dạng bài, chọn công thức và kiểm tra kết quả trước khi làm trắc nghiệm.")}
    ${chapterPills(state.guideChapter,"guide-chapter",false)}
    <h2>${escape(chapter.title)}</h2><div class="list">
    ${methods.map(method=>`<article class="card method"><h3>${escape(method.title)}</h3><p class="formula">${escape(method.formula)}</p>
       <ol>${method.steps.map(step=>`<li>${escape(step)}</li>`).join("")}</ol>
       <p><strong>Ví dụ.</strong> ${escape(method.example)}</p>
       <p class="trap"><strong>Dễ mất điểm.</strong> ${escape(method.trap)}</p>
       ${method.problem?`<button class="btn quiet small" data-action="goto-exercise" data-value="${chapter.id}-d${method.problem}">Xem lời giải bài ${method.problem}</button>`:""}</article>`).join("")}</div>
    <section class="section"><h2>${examples.length} bài mẫu · Chương ${chapter.id}</h2><div class="list">
    ${examples.map(ex=>`<details class="card" id="ex-${ex.id}"><summary>Bài ${ex.number} · ${escape(ex.title)}${ex.core?" ★":""}</summary><div>
       <h3>Đề bài</h3><p>${escape(ex.prompt)}</p><h3>Lời giải từng bước</h3><p>${escape(ex.solution)}</p>
       <div class="sources">${source(ex.chapter,ex.page,"Đề bài · trang "+ex.page)}${source(ex.chapter,ex.solutionPage,"Lời giải · trang "+ex.solutionPage)}</div></div></details>`).join("")}</div></section>`;
  }
  function files() {
    return `${pageHeading("Tra cứu tài liệu gốc","Dùng số chương và số trang dưới đây để tra trong bộ PDF CI2137 của bạn.")}
      <div class="grid">${chapters.map(ch=>`<article class="card"><span class="chapter-label">Chương ${ch.id}</span><h2 class="section">${escape(ch.title)}</h2>
        <div class="sources">${ch.references.map(ref=>source(ch.id,ref.page,ref.title)).join("")}</div></article>`).join("")}</div>`;
  }
  function render() {
    renderChrome();
    const selected=route();
    if (selected==="tong-quan") main.innerHTML=dashboard();
    if (selected==="luyen-de") main.innerHTML=state.quizView && state.session ? quiz() : setup();
    if (selected==="ngan-hang") main.innerHTML=library();
    if (selected==="cau-sai") main.innerHTML=wrongPage();
    if (selected==="cach-giai") main.innerHTML=guide();
    if (selected==="tai-lieu") main.innerHTML=files();
    displayTimer();
  }
  function configure(chapter="all",mode="practice") {
    state.quizView=false;
    Object.assign(state.config,{chapter,topic:"all",kind:"all",mode,count:mode==="exam"?"40":"20"});
    persist();
    navigate("luyen-de");
  }
  function move(index) {
    const s=state.session;
    if(index<0||index>=s.ids.length) return;
    s.index=index;
    persist();
    render();
    document.querySelector(".quiz-card")?.scrollIntoView({block:"nearest"});
  }
  document.addEventListener("click", event => {
    if (event.target.closest(".skip")) {
      event.preventDefault();
      main.focus();
      return;
    }
    const button = event.target.closest("[data-action]");
    if (!button || button.disabled) return;
    const {action,value}=button.dataset;
    const s=state.session;
    switch(action) {
      case "quick": start(questions.filter(q=>q.kind==="mc")); break;
      case "exam-config": configure("all","exam"); break;
      case "choose-chapter": configure(value); break;
      case "resume": state.quizView=true; navigate("luyen-de"); break;
      case "new-config": state.quizView=false; render(); window.scrollTo(0,0); break;
      case "pick": {
        const id=s.ids[s.index];
        if(s.graded[id]) break;
        s.picks[id]=Number(value);
        persist();
        render();
        document.querySelector(`[data-action="pick"][data-value="${value}"]`)?.focus({preventScroll:true});
        break;
      }
      case "check": check(); break;
      case "previous": move(s.index-1); break;
      case "next": move(s.index+1); break;
      case "jump": move(Number(value)); break;
      case "end": {
        const left=s.ids.length-Object.keys(s.picks).length;
        if (s.mode==="exam" && left>0 && !window.confirm(`Còn ${left} câu chưa trả lời. Bạn muốn nộp bài?`)) break;
        finish(); break;
      }
      case "retry-result": start(s.ids.filter(id=>s.picks[id]!==questionById.get(id).answer).map(id=>questionById.get(id)),"practice",s.ids.length,45,true); break;
      case "retry-wrong": start(wrongQuestions().filter(q=>state.wrongChapter==="all"||q.chapter===Number(state.wrongChapter))); break;
      case "one-question": start([questionById.get(value)],"practice",1,45,true); break;
      case "wrong-chapter": state.wrongChapter=value;render();break;
      case "bank-chapter": state.bankChapter=value;state.page=0;render();break;
      case "bank-prev": state.page=Math.max(0,state.page-1);render();document.querySelector("#bank-results")?.scrollIntoView();break;
      case "bank-next": state.page++;render();document.querySelector("#bank-results")?.scrollIntoView();break;
      case "guide-chapter": state.guideChapter=Number(value);render();break;
      case "goto-exercise": {
        const detail=document.getElementById("ex-"+value);
        if(detail){detail.open=true;detail.scrollIntoView({block:"start"});detail.querySelector("summary")?.focus({preventScroll:true});}
        break;
      }
    }
  });
  main.addEventListener("input", event => {
    if(event.target.id!=="bank-search") return;
    state.query=event.target.value;
    state.page=0;
    document.querySelector("#bank-results").innerHTML=libraryResults();
  });
  main.addEventListener("change", event => {
    if(!event.target.closest("#quiz-config")) return;
    const {name,value}=event.target;
    state.config[name]=value;
    if(name==="chapter") state.config.topic="all";
    if(name==="mode" && value==="exam") state.config.count="40";
    persist();
    render();
    document.querySelector(name==="mode" ? `input[name="mode"][value="${value}"]` : `#${name}`)?.focus({preventScroll:true});
  });
  main.addEventListener("submit", event => {
    if(event.target.id!=="quiz-config") return;
    event.preventDefault();
    const config=state.config;
    start(eligible(config),config.mode,Number(config.count),Number(config.minutes));
  });
  window.addEventListener("hashchange", () => {
    render();
    window.scrollTo(0,0);
    main.focus({preventScroll:true});
  });
  if (route()==="luyen-de" && state.session && !state.session.result) state.quizView=true;
  render();
  window.setInterval(displayTimer,1000);
})();
