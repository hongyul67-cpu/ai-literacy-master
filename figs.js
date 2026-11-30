/* ══════════════════════════════════════════════════════════════
   AI 활용 리터러시 — 그림 모음 (공용 links/fig.js 로 그린다)
   배우기 카드와 수업 슬라이드가 같은 그림을 쓴다. 키는 LEARN 의 fig 와 같다.
   폭 480 기준 · 글자 16(보조 13 이상) · 강조색 3개 이하.
   ══════════════════════════════════════════════════════════════ */
var FIGS = {

promise: { cap:'AI에 넣지 않는 것 — 남에게 보여 주면 안 되는 것은 AI에게도 보여 주지 않는다',
  draw: function(){ var F=FIG, C=F.C, b='';
    b+=F.box(170,26,140,56,{fill:C.blueL,c:C.blue,label:'AI 대화창',b:1});
    var xs=[[16,'개인정보'],[130,'비밀번호'],[244,'친구 사진'],[358,'업체 자료']];
    xs.forEach(function(x){
      b+=F.box(x[0],150,106,48,{fill:C.redL,c:C.red,label:x[1],b:1,size:15});
      b+=F.arrow(x[0]+53,150,240,86,{c:C.line,w:1.4});
      b+=F.t(x[0]+53,122,'✕',{a:'m',size:22,c:C.red,b:1});
    });
    b+=F.t(240,234,'넣은 글은 회사 서버로 간다',{a:'m',size:15,c:C.sub});
    return F.svg(480,256,b); } },

gen: { cap:'기존 AI는 분류·판단하고, 생성형 AI는 새 결과물을 만든다',
  draw: function(){ var F=FIG, C=F.C, b='';
    b+=F.t(120,30,'기존 AI — 분류·판단',{a:'m',b:1,c:C.blue});
    b+=F.box(20,52,80,44,{label:'메일',fill:C.grayL});
    b+=F.arrow(100,74,140,74,{c:C.blue});
    b+=F.box(140,52,80,44,{label:'AI',fill:C.blueL,c:C.blue,b:1});
    b+=F.arrow(220,66,250,52,{c:C.blue}); b+=F.arrow(220,82,250,96,{c:C.blue});
    b+=F.t(256,48,'스팸',{size:15}); b+=F.t(256,100,'정상',{size:15});
    b+=F.line(16,136,464,136,{c:C.edge,w:1.4});
    b+=F.t(120,166,'생성형 AI — 창작·생성',{a:'m',b:1,c:C.orange});
    b+=F.box(20,188,100,48,{label:'“보고서\n써 줘”',size:14,fill:C.grayL});
    b+=F.arrow(120,212,160,212,{c:C.orange});
    b+=F.box(160,188,80,48,{label:'AI',fill:C.orangeL,c:C.orange,b:1});
    b+=F.arrow(240,212,280,212,{c:C.orange});
    b+=F.box(280,180,56,64,{fill:'#fff',label:'글'}); b+=F.box(344,180,56,64,{fill:'#fff',label:'코드'}); b+=F.box(408,180,56,64,{fill:'#fff',label:'그림'});
    b+=F.t(372,268,'새로 만든 결과물',{a:'m',size:14,c:C.sub});
    return F.svg(480,288,b); } },

three: { cap:'이 수업의 핵심 메시지 3가지',
  draw: function(){ var F=FIG, C=F.C, b='';
    var L=[['AI는 도구,','판단은 사람',C.blue,C.blueL],['프롬프트 질이','결과 질',C.green,C.greenL],['검증 습관이','실력',C.orange,C.orangeL]];
    L.forEach(function(x,i){ var cx=84+i*156;
      b+=F.circle(cx,110,68,{fill:x[3],c:x[2],w:2.2});
      b+=F.num(cx,28,i+1,{c:x[2]});
      b+=F.t(cx,98,x[0],{a:'m',size:16,b:1}); b+=F.t(cx,124,x[1],{a:'m',size:16,b:1,c:x[2]});
    });
    return F.svg(480,200,b); } },

diff: { cap:'같은 질문을 4개 AI에 넣고 4가지 기준으로 비교한다',
  draw: function(){ var F=FIG, C=F.C, b='';
    b+=F.box(170,16,140,40,{label:'같은 질문',fill:C.yellowL,b:1});
    var n=['ChatGPT','Gemini','Claude','선택 모델'];
    n.forEach(function(x,i){ var X=14+i*116;
      b+=F.arrow(240,56,X+52,96,{c:C.line,w:1.4});
      b+=F.box(X,96,104,40,{label:x,size:14,fill:C.blueL,c:C.blue});
      b+=F.box(X,146,104,[46,70,34,58][i],{fill:C.grayL,c:C.grayM});
    });
    b+=F.t(240,236,'답 길이 · 이해도 · 한국어 자연스러움 · 인상적인 점',{a:'m',size:14,c:C.sub});
    return F.svg(480,256,b); } },

rcif: { cap:'RCIF — 역할·맥락·지시·형식 4요소를 합쳐 한 프롬프트로',
  draw: function(){ var F=FIG, C=F.C, b='';
    var L=[['R','역할','너는 PLC 전문가야',C.blue,C.blueL],['C','맥락','우리 공장은 컨베이어 라인',C.green,C.greenL],
           ['I','지시','속도 제어 코드를 작성해 줘',C.orange,C.orangeL],['F','형식','주석 단 아두이노 코드로',C.purple,C.purpleL]];
    L.forEach(function(x,i){ var y=16+i*56;
      b+=F.box(16,y,48,46,{fill:x[3],label:x[0],c:x[3],lc:'#fff',size:22,b:1});
      b+=F.t(76,y+23,x[1],{b:1,c:x[3]});
      b+=F.box(124,y,232,46,{fill:x[4],c:x[3],label:x[2],size:14});
      b+=F.arrow(356,y+23,384,140,{c:C.line,w:1.2});
    });
    b+=F.box(384,104,82,72,{fill:C.yellowL,c:C.ink,label:'한\n프롬프트',size:14,b:1});
    return F.svg(480,248,b); } },

vague: { cap:'막연하게 물으면 평범한 답, RCIF로 물으면 나에게 맞는 답',
  draw: function(){ var F=FIG, C=F.C, b='';
    b+=F.box(16,20,210,52,{label:'“이력서 써줘”',fill:C.grayL,b:1});
    b+=F.arrow(121,72,121,104,{c:C.line});
    b+=F.box(16,104,210,92,{fill:'#fff',c:C.grayM});
    b+=F.t(121,136,'누구에게나 맞는',{a:'m',size:15,c:C.sub}); b+=F.t(121,162,'평범한 글',{a:'m',size:15,c:C.sub});
    b+=F.box(254,20,210,52,{label:'R · C · I · F 넣기',fill:C.blueL,c:C.blue,b:1});
    b+=F.arrow(359,72,359,104,{c:C.blue});
    b+=F.box(254,104,210,92,{fill:'#fff',c:C.blue,w:2.2});
    b+=F.t(359,136,'내 학과·직무에',{a:'m',size:15,c:C.blue,b:1}); b+=F.t(359,162,'맞춘 글',{a:'m',size:15,c:C.blue,b:1});
    b+=F.t(240,226,'먼저 막연한 버전 → RCIF 버전, 나란히 비교',{a:'m',size:14,c:C.sub});
    return F.svg(480,246,b); } },

multi: { cap:'멀티턴 4패턴 — 목차 → 상세화 → 말투·분량 → 자기 점검',
  draw: function(){ var F=FIG, C=F.C, b='';
    var L=['목차만','상세화','말투·분량','자기 점검'];
    L.forEach(function(x,i){ var X=14+i*118;
      b+=F.box(X,60,100,58,{fill:i===3?C.greenL:C.blueL,c:i===3?C.green:C.blue,label:x,b:1,size:15});
      b+=F.num(X+16,44,i+1,{c:C.blue});
      if(i<3) b+=F.arrow(X+100,89,X+118,89,{c:C.blue});
    });
    b+=F.t(64,150,'5줄 목차',{a:'m',size:13,c:C.sub}); b+=F.t(182,150,'3번만 자세히',{a:'m',size:13,c:C.sub});
    b+=F.t(300,150,'200자 이내',{a:'m',size:13,c:C.sub}); b+=F.t(418,150,'빠진 것 점검',{a:'m',size:13,c:C.sub});
    b+=F.path('M418 170 C418 214 64 214 64 170',{c:C.orange,w:1.6,dash:'6 4'});
    b+=F.t(240,222,'첫 결과 ↔ 3번째 결과 비교',{a:'m',size:14,c:C.orange,b:1});
    return F.svg(480,244,b); } },

critic: { cap:'AI의 지적은 사람이 판단해 받아들일 것과 버릴 것으로 나눈다',
  draw: function(){ var F=FIG, C=F.C, b='';
    b+=F.box(16,20,148,56,{label:'깐깐한\n현장 책임자 AI',size:14,fill:C.grayL,b:1});
    b+=F.arrow(164,48,196,48,{c:C.line});
    b+=F.box(196,16,112,64,{fill:'#fff',c:C.grayM});
    b+=F.t(210,36,'지적 ①',{size:14}); b+=F.t(210,58,'지적 ②  ③',{size:14});
    b+=F.arrow(252,80,252,110,{c:C.ink});
    b+=F.box(186,110,132,46,{label:'사람이 판단',fill:C.yellowL,c:C.ink,b:1});
    b+=F.arrow(220,156,110,196,{c:C.green}); b+=F.arrow(284,156,380,196,{c:C.red});
    b+=F.box(30,196,170,48,{label:'받아들임 → 반영',fill:C.greenL,c:C.green,b:1,size:15});
    b+=F.box(296,196,170,48,{label:'버림 → 까닭 적기',fill:C.redL,c:C.red,b:1,size:15});
    b+=F.t(381,266,'예산·기간 밖 · 근거 없음',{a:'m',size:13,c:C.sub});
    return F.svg(480,284,b); } },

hallu: { cap:'할루시네이션이 잘 생기는 곳 — 숫자·날짜·조항·출처·이름',
  draw: function(){ var F=FIG, C=F.C, b='';
    b+=F.box(16,16,448,124,{fill:'#fff',c:C.grayM});
    b+=F.t(32,40,'AI: 2025년 평균 초봉은',{size:15});
    b+=F.box(212,26,88,28,{fill:C.orangeL,c:C.orange,r:6}); b+=F.t(256,40,'287만 원',{a:'m',size:15,b:1,c:C.orange});
    b+=F.t(306,40,'이고,',{size:15});
    b+=F.t(32,76,'「운영 지침」',{size:15});
    b+=F.box(128,62,64,28,{fill:C.orangeL,c:C.orange,r:6}); b+=F.t(160,76,'제17조',{a:'m',size:15,b:1,c:C.orange});
    b+=F.t(198,76,'에 따르면 …',{size:15});
    b+=F.t(32,112,'말투가 자신 있어도 틀릴 수 있다',{size:14,c:C.sub});
    var L=['숫자·통계','날짜','법 조항','출처','이름'];
    L.forEach(function(x,i){ b+=F.box(16+i*90,162,82,40,{fill:C.orangeL,c:C.orange,label:x,size:14,b:1}); });
    b+=F.t(240,226,'→ 맞든 틀리든 먼저 확인',{a:'m',size:15,b:1,c:C.orange});
    return F.svg(480,246,b); } },

cross: { cap:'교차 검증 4단계 — 표시 → 출처 캐묻기 → 공식 자료 → 판정',
  draw: function(){ var F=FIG, C=F.C, b='';
    var L=[['숫자·출처','표시'],['출처','캐묻기'],['공식 자료','직접 확인'],['판정하고','고치기']];
    L.forEach(function(x,i){ var X=14+i*118;
      b+=F.box(X,30,100,70,{fill:C.blueL,c:C.blue});
      b+=F.t(X+50,56,x[0],{a:'m',size:15,b:1}); b+=F.t(X+50,80,x[1],{a:'m',size:15,b:1,c:C.blue});
      b+=F.num(X+14,30,i+1,{c:C.blue});
      if(i<3) b+=F.arrow(X+100,65,X+118,65,{c:C.blue});
    });
    b+=F.t(16,130,'통계 → 통계청(KOSIS)·교육부',{size:14}); b+=F.t(16,156,'법·지침 → 국가법령정보센터',{size:14});
    b+=F.t(16,182,'부품 → 데이터시트',{size:14});
    b+=F.box(284,124,180,70,{fill:'#fff',c:C.grayM});
    b+=F.t(300,144,'✔ 맞음',{size:14,c:C.green,b:1}); b+=F.t(300,166,'✕ 틀림',{size:14,c:C.red,b:1}); b+=F.t(300,186,'？ 자료 없음(지어냄)',{size:14,c:C.orange,b:1});
    return F.svg(480,212,b); } },

code: { cap:'AI 코드 고치기 — 오류 메시지를 그대로 붙여 넣고, 고친 코드도 다시 시험한다',
  draw: function(){ var F=FIG, C=F.C, b='';
    b+=F.box(16,24,120,50,{label:'RCIF로\n코드 요청',size:14,fill:C.blueL,c:C.blue,b:1});
    b+=F.arrow(136,49,176,49,{c:C.ink});
    b+=F.box(176,24,128,50,{label:'IDE에 붙여\n컴파일',size:14,fill:C.grayL,b:1});
    b+=F.arrow(304,49,344,49,{c:C.ink});
    b+=F.box(344,24,120,50,{label:'오류?',fill:C.yellowL,b:1});
    b+=F.arrow(404,74,404,120,{c:C.red}); b+=F.t(412,98,'예',{size:13,c:C.red});
    b+=F.box(310,120,154,54,{label:'오류 메시지\n그대로 붙여 넣기',size:14,fill:C.redL,c:C.red,b:1});
    b+=F.arrow(310,147,250,147,{c:C.ink});
    b+=F.box(120,120,130,54,{label:'AI 수정 코드\n(또 틀릴 수 있음)',size:13,fill:C.orangeL,c:C.orange});
    b+=F.route([[185,120],[185,96],[240,96],[240,74]],{c:C.ink});
    b+=F.box(16,196,448,40,{fill:'#fff',c:C.grayM});
    b+=F.t(240,216,'수정 이력: 오류 → 질문 → 수정 → 결과',{a:'m',size:15,b:1});
    return F.svg(480,252,b); } },

email: { cap:'이메일 5대 구성 요소와 회의록 6항목',
  draw: function(){ var F=FIG, C=F.C, b='';
    b+=F.t(110,24,'이메일',{a:'m',b:1,c:C.blue});
    var E=['제목','인사','용건','세부 내용','맺음'];
    E.forEach(function(x,i){ b+=F.box(20,40+i*40,180,32,{fill:i===3?C.blueL:'#fff',c:C.blue,label:x,size:15,b:i===3}); });
    b+=F.t(110,256,'재질·규격·수량·납기·회신',{a:'m',size:13,c:C.sub});
    b+=F.t(350,24,'회의록',{a:'m',b:1,c:C.green});
    var M=['일시','참석자','안건','논의','결정','후속 조치'];
    M.forEach(function(x,i){ b+=F.box(250,40+i*34,200,28,{fill:'#fff',c:C.green,label:x,size:14}); });
    b+=F.t(350,256,'메모에 없는 내용은 지운다',{a:'m',size:13,c:C.red,b:1});
    return F.svg(480,276,b); } },

session: { cap:'문제해결 세션 50분 — 현황 공유 10 · AI 문제해결 25 · 교차 검토 10 · 계획 기록 5',
  draw: function(){ var F=FIG, C=F.C, b='';
    var L=[['현황 공유',10,C.grayL,C.ink],['AI 문제해결',25,C.blueL,C.blue],['교차 검토',10,C.greenL,C.green],['계획 기록',5,C.orangeL,C.orange]];
    var x=16, W=448/50;
    L.forEach(function(s){ var w=s[1]*W;
      b+=F.box(x,40,w,64,{fill:s[2],c:s[3],r:4});
      b+=F.t(x+w/2,64,s[1]+'분',{a:'m',b:1,c:s[3]});
      if(w>70) b+=F.t(x+w/2,88,s[0],{a:'m',size:14});
      x+=w; });
    b+=F.t(16+47.5*W,124,'계획 기록',{a:'m',size:13});
    b+=F.t(16,160,'칠판에 막힌 것 → RCIF로 질문 → 옆 팀과 검토',{size:14,c:C.sub});
    b+=F.t(16,186,'→ 다음 주 할 일 1줄 + AI 활용 로그 1줄',{size:14,c:C.sub});
    return F.svg(480,206,b,{}); } },

log: { cap:'AI 활용 로그 한 줄 — 문제 → 프롬프트 → AI 답 → 검증 → 결과',
  draw: function(){ var F=FIG, C=F.C, b='';
    var L=[['막힌 문제','DHT11이\n-999 출력'],['프롬프트','그대로\n붙여 넣기'],['AI 답','요약\n2줄'],['검증','데이터시트\n확인'],['결과','해결']];
    L.forEach(function(x,i){ var X=12+i*92;
      b+=F.box(X,28,84,34,{fill:C.blueL,c:C.blue,label:x[0],size:14,b:1});
      b+=F.box(X,66,84,64,{fill:'#fff',c:C.grayM,label:x[1],size:13});
      if(i<4) b+=F.arrow(X+84,45,X+92,45,{c:C.blue,w:1.4});
    });
    b+=F.t(240,158,'매 세션 직후 · 프롬프트는 쓴 그대로',{a:'m',size:15,b:1});
    b+=F.t(240,184,'쌓이면 → 발표 ‘AI 활용 과정’ + 포트폴리오',{a:'m',size:14,c:C.sub});
    return F.svg(480,204,b); } },

present: { cap:'발표 10분 — 발표 8분 + 질의응답 2분, ‘AI 활용 과정’ 슬라이드 필수',
  draw: function(){ var F=FIG, C=F.C, b='';
    b+=F.box(16,20,358,40,{fill:C.blueL,c:C.blue,label:'발표 8분',b:1});
    b+=F.box(374,20,90,40,{fill:C.orangeL,c:C.orange,label:'Q&A 2분',size:14,b:1});
    b+=F.t(240,92,'‘AI 활용 과정’ 슬라이드',{a:'m',b:1,c:C.orange});
    var L=['어떤 문제','어떤 프롬프트','AI 답','우리가\n고친 내용'];
    L.forEach(function(x,i){ var X=16+i*114;
      b+=F.box(X,112,104,52,{fill:i===3?C.orangeL:'#fff',c:C.orange,label:x,size:14,b:i===3});
      if(i<3) b+=F.arrow(X+104,138,X+114,138,{c:C.orange,w:1.4});
    });
    b+=F.t(240,194,'리허설: 목소리 · 눈 맞춤 · 시간 배분',{a:'m',size:14,c:C.sub});
    return F.svg(480,214,b); } }
};
