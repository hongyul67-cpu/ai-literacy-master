/* 학교 16차시 설명 장에서 원래 활동지와 그 활동지의 인쇄본을 연다. */
(() => {
  'use strict';
  // 실제 슬라이드의 제목으로 묶는다. 다음 적용의 사례명은 원래 예시와 따로 표시한다.
  const materials = {
    '기존 AI vs 생성형 AI': ['포장 라인 P · 두 도구가 만든 결과', 1],
    'SenGPT 첫 대화': [],
    '오늘의 실습': ['포장 라인 P · 가~라 네 응답 검토', 2],
    'RCIF 4요소': ['포장 라인 P · 교대 보고 요청 쓰기', 3],
    '한 번에 완성되지 않아도 괜찮다': ['포장 라인 P · 후속 질문으로 출처 확인', 4],
    '교차 검증 4단계': ['포장 라인 P · 숫자와 원인 대조', 5],
    '코딩을 AI에게 맡기면 프로그래머가 필요 없을까?': ['흠집 4개 이상 · 조건식 시험', 6],
    'AI와 아이디어 탐색': ['보급 표시 장치 · 재료 후보 비교', 7],
    'AI 초안 → 비판 → 우리 손으로': ['나사 상자 · 기획 범위 고치기', 8],
    '“안녕하세요 견적 빨리 보내주세요”': ['부저 2개 · 견적 요청', 9],
    '회의록은 사실 기록': ['부저 구매 회의 · 결정과 할 일', 9],
    '옆 팀과 교차 검토': ['상자 잔량 2개 · AI 조건식 검토', 10],
    '중간 보고서 — 진행률 몇 %?': ['잔량 1·2·3개 · 시험한 범위 쓰기', 11],
    '부분 시연': ['보급 표시 장치 · 전후 시험 기록', 12],
    '제출 전 마지막 점검': ['보급 표시 장치 · 동료의 반례 검토', 13],
    '리허설 — 팀당 5분': ['보급 표시 장치 · 1분 발표 장면 고르기', 14],
    '최종 발표': ['가상 시험표 P1 · 발표의 근거 찾기', 15],
    '한 학기를 돌아보며': ['동료 발표 F·G·H · 성찰문 고치기', 16]
  };
  // 같은 발문·상황을 쓰는 제출 과제(실습과제 도구 모음). 화면 캡처를 붙여 파일로 내는 응용 활동이다.
  const TOOLS = 'https://hongyul67-cpu.github.io/ai-task-tools/';
  const tasks = {
    'SenGPT 첫 대화': ['SenGPT 접속하고 첫 대화 나누기','실습Ⅱ-1-01_SenGPT_접속하기'],
    '오늘의 실습': ['네 가지 AI에게 같은 질문 던지기','실습Ⅱ-1-02_네가지AI_비교'],
    '“이력서 써줘” — 뭔가 부족하지 않나요?': ['RCIF로 프롬프트 업그레이드하기','실습Ⅱ-1-03_RCIF_프롬프트업그레이드'],
    '한 번에 완성되지 않아도 괜찮다': ['실전 팁으로 프롬프트 다듬기','실습Ⅱ-1-04_실전팁_프롬프트다듬기'],
    'AI에게 비판받기': ['내 기획안, AI에게 비판받기','실습Ⅱ-4-03_기획안_AI비판받기'],
    '체험 — 팀별로 하나 골라 입력': ['할루시네이션 체험하기','실습Ⅱ-1-05_할루시네이션체험'],
    '“안녕하세요 견적 빨리 보내주세요”': ['이메일 구성 요소 점검하기','실습Ⅱ-2-03_이메일구성요소점검'],
    '회의록은 사실 기록': ['메모를 회의록으로 정리하기','실습Ⅱ-3-03_메모_회의록정리']
  };
  const taskURL = t => TOOLS + encodeURIComponent('AI실습과제_제출도구.html') + '?form=' + encodeURIComponent('assignments/' + tasks[t][1] + '.json');
  const params = new URLSearchParams(location.search);
  const mode = params.get('material');
  const idx = Number(params.get('slide'));
  const unit = window.LESSON_UNITS.find(u => u.slides.some(s => s.t === window.LESSON[idx]?.t));
  const slide = window.LESSON[idx];
  const session = unit && SESS.find(s => s.n === unit.n);
  const useForm = slide && Object.hasOwn(materials,slide.t);
  const unmask = t => String(t).replace(/\{\{(.*?)\}\}/g, '$1');
  const style = document.createElement('style');
  style.textContent = `
    /* 낮은 교실 화면에서도 그림 아래 자료 메뉴는 학생 활동에 필요하다. */
    #bp-in .bp-cap:has(.ai-material-links){display:block!important}
    #bp-in:is(.compact,.tight,.tighter) .ai-material-links{gap:2px 12px;padding:1px 0}
    #bp-in:is(.compact,.tight,.tighter) .ai-material-links a{display:inline-flex;align-items:center;min-height:26px;font-size:14px;line-height:1.3}
    .ai-material-links{display:flex;flex-wrap:wrap;gap:.35rem .75rem;padding:.35rem 0;justify-content:center}.ai-material-links a{font-size:.92rem;color:#105b6c;text-decoration:underline}
    .ai-material-dialog{width:min(900px,95vw);height:min(850px,93dvh);box-sizing:border-box;padding:0;border:1px solid #719495;border-radius:9px;color:#19383e}.ai-material-dialog::backdrop{background:#152d38b8}
    .ai-material-dialog[open]{display:flex;flex-direction:column}.ai-material-dialog header{display:flex;gap:.6rem;align-items:center;justify-content:space-between;padding:.5rem .75rem}.ai-material-dialog button,.ai-print{font:inherit;padding:.45em .7em;cursor:pointer}.ai-material-dialog iframe{width:100%;border:0;flex:1}
    body.ai-resource{background:#fff;color:#182d32}.ai-resource .wrap{max-width:820px;margin:auto}.ai-resource .wrap>.top,.ai-resource .lbox,.ai-resource .lnav{display:none!important}
    .ai-resource #view>.card{padding:1em}.ai-resource #view>:not(.ai-visible){display:none!important}.ai-resource [data-copy],.ai-resource #rcAnchor{display:none!important}
    .ai-sheet{font:16px/1.45 "Malgun Gothic",sans-serif;max-width:780px;margin:auto;padding:1rem;color:#17353a}.ai-sheet h1{font-size:1.35em}.ai-sheet figure,.ai-visible figure{margin:.45em auto}.ai-sheet figure svg,.ai-visible figure svg{max-width:100%;height:auto;max-height:230px}.ai-response{display:block;font-weight:600;margin:.5em 0}.ai-response textarea,.ai-response .line{display:block;box-sizing:border-box;width:100%;margin:.2em 0}.ai-response textarea{font:inherit}.ai-sheet figcaption{font-size:.9em}.ai-sheet h2{font-size:1.05em}.ai-sheet h3{font-size:1em;margin:.7em 0 .15em}.ai-sheet table{border-collapse:collapse;width:100%;font-size:.9em}.ai-sheet th,.ai-sheet td{border:1px solid #7c9294;padding:.2em .35em}.ai-sheet tr{break-inside:avoid}.ai-sheet .line{border-bottom:1px solid #829697;height:1.25em}
    @media print{@page{size:A4 portrait;margin:13mm}.ai-resource:has(>.ai-sheet)> :not(.ai-sheet){display:none!important}.ai-resource:not(:has(>.ai-sheet))> :not(.wrap){display:none!important}.ai-resource .card{break-inside:auto}.ai-resource textarea,.ai-resource tr{break-inside:avoid}.ai-resource>.ai-sheet{display:block!important;margin:0;padding:0;color:black;font-size:10pt}.ai-sheet .ai-print,.ai-material-links{display:none!important}.ai-sheet h3{break-after:avoid}.ai-sheet .line{height:5mm}.ai-sheet .ai-response .line{height:20mm;border-bottom:1px solid #77898e}.ai-sheet .ai-response{break-inside:avoid}.ai-sheet th,.ai-sheet td{padding:1.3mm}.ai-sheet p,.ai-sheet ul{margin:.35em 0}} `;
  document.head.append(style);

  function contextHTML() {
    const diagram = slide.svg ? '<figure>'+slide.svg+'<figcaption>'+esc(slide.cap || '')+'</figcaption></figure>' : '';
    return '<p>' + session.n + '차시 · ' + esc(unit.title) + '</p><h2>' + esc(slide.t) + '</h2>' + diagram + '<ul>' +
      slide.pts.map(p => '<li>' + esc(unmask(p)) + '</li>').join('') + '</ul>';
  }
  function slideTask(paper) {
    const questions=[unmask(slide.ask || '이 장에서 이해한 점을 예로 설명해 보세요.'),'짝이 확인한 근거 · 같은 그림이나 설명에서 짚은 부분'];
    return questions.map((q,n) => '<label class="ai-response">'+esc(q)+(paper ? '<span class="line"></span>' : '<textarea rows="2" data-slide-answer="'+n+'"></textarea>')+'</label>').join('');
  }
  function saveSlideTask() {
    document.querySelectorAll('[data-slide-answer]').forEach(field => {
      const key='ai-literacy-slide-'+unit.n+'-'+slide.t+'-'+field.dataset.slideAnswer;
      try { field.value=localStorage.getItem(key)||''; } catch (_) {}
      field.addEventListener('input',()=>{try {localStorage.setItem(key,field.value);} catch (_) {}});
    });
  }
  function paperField(f) {
    const title = '<h3>' + esc(f.label) + '</h3>';
    if (f.type === 'table') {
      const heads = (f.rowLabels ? ['대상'] : []).concat(f.cols.map(c => c.h), f.sum ? ['합계'] : []);
      const rows = Array.from({length:Math.max(f.rows || 1,(f.rowLabels || []).length)}, (_,r) =>
        '<tr>' + heads.map((_,c) => '<td>' + (f.rowLabels && c === 0 ? esc(f.rowLabels[r] || '') : '&nbsp;') + '</td>').join('') + '</tr>');
      return title + '<table><thead><tr>' + heads.map(h => '<th>' + esc(h) + '</th>').join('') +
        '</tr></thead><tbody>' + rows.join('') + '</tbody></table>';
    }
    if (f.type === 'choice' || f.type === 'checks') return title + '<p>' + f.opts.map(o => '□ ' + esc(o)).join('　') + '</p>';
    return title + '<div class="line"></div>'.repeat(f.type === 'area' ? 2 : 1);
  }
  function showMaterial() {
    document.body.classList.add('ai-resource');
    if (mode === 'form' && useForm) {
      const paper = document.createElement('article'); paper.className='ai-sheet';
      paper.innerHTML='<button type="button" class="ai-print">A4 인쇄</button><h1>'+esc(session.out)+'</h1><p>'+session.n+'차시 · 응용 · 반 ______ 번호 ______ 이름 __________ 짝 __________</p>'+session.sheet.map(paperField).join('');
      document.body.replaceChildren(paper); paper.querySelector('button').onclick=()=>window.print(); return;
    }
    if (mode === 'paper') {
      const a = document.createElement('article'); a.className = 'ai-sheet';
      a.innerHTML = '<button type="button" class="ai-print">A4 인쇄</button><h1>' + esc(slide.t + ' 활동지') + '</h1><p>반 ______ 번호 ______ 이름 __________ 짝 __________</p>' + contextHTML() +
        '<p>작업자는 첫 결과를 적고 짝은 설명 장에서 근거를 찾아 확인합니다. 다음 항목에서 역할을 바꿉니다.</p>' +
        slideTask(true);
      document.body.replaceChildren(a); a.querySelector('button').onclick = () => window.print(); return;
    }
    if (mode === 'help') {
      const list = document.createElement('article'); list.className = 'ai-sheet';
      list.innerHTML = '<h1>' + esc(slide.t) + ' · 보충 설명</h1>' + (session.learn || []).map(id => LEARN.find(l => l.id === id)).filter(Boolean).map(l =>
        '<h2>' + esc(l.t) + '</h2>' + (l.fig && window.FIG?.has(l.fig) ? FIG.figure(l.fig) : '') +
        '<ul>' + l.body.map(t => '<li>' + t + '</li>').join('') + '</ul>').join('');
      document.body.replaceChildren(list); return;
    }
    go('sess',session.n,false);
    const sheet = document.querySelector('#sheet');
    const c = document.createElement('section'); c.className = 'card ai-visible';
    c.innerHTML = contextHTML() + '<p>작업자가 첫 결과를 쓰면 짝이 근거를 짚어 확인합니다. 다음 항목에서 역할을 바꿉니다.</p>';
    c.insertAdjacentHTML('beforeend',slideTask(false));
    if (tasks[slide.t]) c.insertAdjacentHTML('beforeend','<p class="noprint">응용 · <a href="' + esc(taskURL(slide.t)) + '" target="_blank" rel="noopener">제출 과제 · ' + esc(tasks[slide.t][0]) + '</a> (화면 캡처를 붙여 파일로 냅니다)</p>');
    if (useForm) {
      sheet.classList.add('ai-visible');
      const label = document.createElement('h2');
      label.textContent='응용 · '+session.n+'차시 기록지';
      sheet.prepend(label);
    }
    sheet.before(c); saveSlideTask();
  }
  if (params.has('slide') && mode && ['pc','paper','help','form'].includes(mode) && session) { showMaterial(); return; }

  function resourceLink(label,url) {
    return '<a class="ai-material-open" href="' + esc(url) + '">' + esc(label) + '</a>';
  }
  window.LESSON.forEach((s,i) => {
    const info = SESS.find(row => s.u.startsWith(row.n + '차시 · '));
    const address = 'index.html?slide=' + i + '&material=';
    const links = [resourceLink('같은 사례 PC 활동지',address+'pc'),resourceLink('같은 사례 A4 활동지',address+'paper')];
    if (Object.hasOwn(materials,s.t)) links.push(resourceLink('응용 · 차시 기록지 인쇄',address+'form'));
    if (info.learn?.length) links.push(resourceLink('보충 설명',address+'help'));
    const [name,week] = materials[s.t] || [];
    if (week) links.push(resourceLink('응용 · '+name,'handout/class-w'+String(week).padStart(2,'0')+'.html#practice'));
    if (tasks[s.t]) links.push(resourceLink('응용 · 제출 과제 · '+tasks[s.t][0],taskURL(s.t)),resourceLink('채점 도구(교사용)',TOOLS+encodeURIComponent('과제채점_도구_교사용.html')));
    if (s.t === '회의록은 사실 기록') links.push(resourceLink('교사 시범용 응용 · 클로드 실습 도우미 「회의록 정리」','https://hongyul67-cpu.github.io/claude-practice/#s2'));
    s.cap = (s.cap || '') + '<nav class="ai-material-links noprint" aria-label="이 설명 장 자료">' + links.join('') + '</nav>';
  });
  const teacherUnit = Number(params.get('teacherUnit'));
  if (SESS.some(row => row.n === teacherUnit)) openBoard(teacherUnit);
  else if (params.get('bp-sheet')) openBoard();
  document.addEventListener('click',e => {
    const a = e.target.closest('a.ai-material-open');
    if (!a || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    const dialog = document.createElement('dialog'); dialog.className = 'ai-material-dialog';
    const bar = document.createElement('header'), title = document.createElement('b'), close = document.createElement('button');
    title.textContent = a.textContent; close.type='button'; close.textContent='닫고 보던 설명 장으로';
    const frame = document.createElement('iframe'); frame.title=a.textContent; frame.src=a.href;
    bar.append(title,close); dialog.append(bar,frame); document.body.append(dialog); dialog.showModal();
    close.onclick=()=>dialog.close(); dialog.onclose=()=>{dialog.remove();a.focus();};
    dialog.addEventListener('keydown',ev=>ev.stopPropagation());
  });
})();
