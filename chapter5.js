/* Chapter 5 — The Inversion Room
   - mirror ripple ambience
   - 14 questions (story + palindromes + symmetry + logic)
   - scoring & reveal
   - exposes global submitAnswers()
*/

(function(){
  // simple particle ambient
  const pCount = 36;
  function spawnParticles(){
    const layer = document.getElementById('particles');
    if(!layer) return;
    layer.innerHTML = '';
    for(let i=0;i<pCount;i++){
      const el = document.createElement('div');
      el.className = 'particle';
      const size = (Math.random()*3+1).toFixed(2);
      el.style.width = el.style.height = size + 'px';
      el.style.left = (Math.random()*100) + '%';
      el.style.top = (Math.random()*100) + '%';
      el.style.opacity = (Math.random()*0.6+0.03).toString();
      layer.appendChild(el);
      const dx = (Math.random()-0.5)*80;
      const dy = (Math.random()-0.5)*80;
      el.animate([{transform:'translate(0,0)'},{transform:`translate(${dx}px,${dy}px)`}],{duration:12000+Math.random()*12000,iterations:Infinity,direction:'alternate'});
    }
  }
  spawnParticles();

  // questions (14) — mixture of palindromes, reflection math, story, and logic
  const questions = [
    { q:"Riddle — I read the same forwards and backwards when written. What am I called?", A:"Anagram", B:"Palindrome", C:"Mirror-word", D:"Ambigram", correct:"B" },
    { q:"Story — In the inverted classroom, the chalkboard showed '121'. Which property does 121 have?", A:"Prime", B:"Square (11×11)", C:"Fibonacci", D:"Even", correct:"B" },
    { q:"Logic — Reverse the digits of 1234. What do you get?", A:"4321", B:"3214", C:"1432", D:"1243", correct:"A" },
    { q:"Observation — The mirror pulses in cycles of 7. If one cycle has 7 beats, what's half a cycle (in beats)?", A:"3.5", B:"3", C:"4", D:"2", correct:"A" },
    { q:"Riddle — I stay the same when rotated 180° and I'm also a digit (like 0, 1, 8). Which digit is symmetric under 180° rotation?", A:"2", B:"6", C:"8", D:"9", correct:"C" },
    { q:"Story — Which character noticed the reversed handwriting first?", A:"Suryansh", B:"Aarav", C:"Sia", D:"Vaishnav", correct:"C" },
    { q:"Pattern — 11 is a palindrome. Which of these is ALSO a numeric palindrome?", A:"12321", B:"12345", C:"1123", D:"10203", correct:"A" },
    { q:"Logic — If a mirror shows '504' but the real number is rotated, what is the original if rotation maps 6↔9, 8↔8, 0↔0, 5↔? (Assume 5 mirrors to none, so discard that option)", A:"404", B:"609", C:"905", D:"404 (with flip)", correct:"A" },
    { q:"Math — Which operation reverses addition? (undoes adding 7)", A:"Multiply by 7", B:"Subtract 7", C:"Add -7", D:"Divide by 7", correct:"B" },
    { q:"Critical — The board showed '1331' (a palindrome). It's equal to which binomial expansion? (a+b)^3 for a=1,b=1 gives 8; which option equals 1331?", A:"11^3", B:"10^3", C:"12^3", D:"9^3", correct:"A" },
    { q:"Pattern — Which of these word pairs are mirror-like (palindromic pair)?", A:"god - dog", B:"level - level", C:"stop - pots", D:"live - evil", correct:"B" },
    { q:"Observation — The reflection increased frequency by factor 2 (double). If original freq is f, reflected is?", A:"f/2", B:"2f", C:"f+2", D:"f^2", correct:"B" },
    { q:"Wrap — Which small shape best describes a number that looks the same when flipped horizontally and vertically (like 8)?", A:"Line", B:"Circle", C:"Figure-eight", D:"Triangle", correct:"C" },
    { q:"Final — For unlocking: sum the numeric values A=1,B=2,C=3,D=4 for correct answers of Q1–Q3. If answers are B (2), B (2), A (1) => total?", A:"4", B:"5", C:"6", D:"3", correct:"B" }
  ];

  // render questions
  function render(){
    const area = document.getElementById('questionArea');
    if(!area) return;
    area.innerHTML = '';
    questions.forEach((it, idx)=>{
      const block = document.createElement('div');
      block.className = 'question';
      let html = `<p>${it.q}</p>`;
      ['A','B','C','D'].forEach(letter=>{
        html += `<label><input type="radio" name="q${idx}" value="${letter}"> ${letter}) ${it[letter]}</label>`;
      });
      block.innerHTML = html;
      area.appendChild(block);
    });
  }

  // begin -> show quiz
  const beginBtn = document.getElementById('beginBtn');
  const intro = document.getElementById('intro');
  const quiz = document.getElementById('quiz');
  if(beginBtn){
    beginBtn.addEventListener('click', ()=>{
      if(intro) intro.classList.add('hidden');
      if(quiz) quiz.classList.remove('hidden');
      render();
      window.scrollTo({top:0,behavior:'smooth'});
    });
  } else {
    render();
  }

  // scoring & reveal
  function computeScore(){
    let s=0;
    questions.forEach((it, idx)=>{
      const sel = document.querySelector(`input[name="q${idx}"]:checked`);
      if(sel && sel.value === it.correct) s++;
    });
    return s;
  }

  // reveal fact
  function revealFact(){
    const facts = [
      "Palindromes and reflections were used as a clue to find the sutra index — symmetric numbers are easier to memorize.",
      "Many mirror puzzles rely on rotational or reflection symmetry (180° or horizontal flip). Recognizing invariant digits like 0 and 8 helps.",
      "Reflections in math often map to inverse operations; the Inversion Room emphasizes reversing processes to undo the rift."
    ];
    const ft = document.getElementById('factText');
    if(ft) ft.innerText = facts[Math.floor(Math.random()*facts.length)];
    const f = document.getElementById('fact');
    if(f) f.classList.remove('hidden');
    const next = document.getElementById('nextLink');
    if(next) next.style.display = 'inline-block';
    try{ localStorage.setItem('projectpi_ch5_solved','1'); }catch(e){}
  }

  // expose global submitAnswers
  window.submitAnswers = function(){
    const score = computeScore();
    const txt = document.getElementById('scoreText');
    if(txt) txt.innerText = `Score: ${score}/${questions.length} (${Math.round((score/questions.length)*100)}%)`;
    if(score >= Math.ceil(questions.length * 0.6)){
      revealFact();
    } else {
      if(txt) txt.style.color = '#ffd1d1';
      const g = document.querySelector('.glitch');
      if(g) g.animate([{transform:'translateX(-4px)'},{transform:'translateX(4px)'},{transform:'translateX(0)'}],{duration:360,iterations:1});
    }
  };

  // attach submit button
  const submitBtn = document.getElementById('submitBtn');
  if(submitBtn) submitBtn.addEventListener('click', ()=>{ window.submitAnswers(); });

  // reset
  const resetBtn = document.getElementById('resetBtn');
  if(resetBtn) resetBtn.addEventListener('click', ()=>{
    document.querySelectorAll('input[type=radio]').forEach(el=>el.checked=false);
    const t = document.getElementById('scoreText');
    if(t){ t.innerText=''; t.style.color=''; }
  });

  // auto-load if previously solved
  try{
    if(localStorage.getItem('projectpi_ch5_solved') === '1'){
      render();
      if(intro) intro.classList.add('hidden');
      if(quiz) quiz.classList.remove('hidden');
      revealFact();
    }
  }catch(e){}
})();
