// NBTI 测试主逻辑

let currentQuestion = 0;
let answers = [];

// DOM 元素
const welcomePage = document.getElementById('welcome-page');
const quizPage = document.getElementById('quiz-page');
const resultPage = document.getElementById('result-page');
const startBtn = document.getElementById('start-btn');
const restartBtn = document.getElementById('restart-btn');
const posterBtn = document.getElementById('poster-btn');
const downloadBtn = document.getElementById('download-btn');
const posterCard = document.getElementById('poster-card');
const posterCanvas = document.getElementById('poster-canvas');
const questionText = document.getElementById('question-text');
const optionsContainer = document.getElementById('options-container');
const currentNum = document.getElementById('current-num');
const totalNum = document.getElementById('total-num');
const progressFill = document.getElementById('progress-fill');

// 初始化
function init() {
  totalNum.textContent = questions.length;
  
  startBtn.addEventListener('click', startQuiz);
  restartBtn.addEventListener('click', restartQuiz);
  
  if (posterBtn) posterBtn.addEventListener('click', generatePoster);
  if (downloadBtn) downloadBtn.addEventListener('click', downloadPoster);
}

// 开始测试
function startQuiz() {
  welcomePage.classList.remove('active');
  quizPage.classList.add('active');
  currentQuestion = 0;
  answers = [];
  showQuestion();
}

// 显示题目
function showQuestion() {
  const question = questions[currentQuestion];
  questionText.textContent = question.text;
  currentNum.textContent = currentQuestion + 1;
  
  const progress = ((currentQuestion) / questions.length) * 100;
  progressFill.style.width = `${progress}%`;
  
  optionsContainer.innerHTML = '';
  
  const shuffledOptions = [...question.options].sort(() => Math.random() - 0.5);
  
  shuffledOptions.forEach(option => {
    const btn = document.createElement('button');
    btn.className = 'option-btn';
    btn.textContent = option.text;
    btn.addEventListener('click', () => selectOption(option.text));
    optionsContainer.appendChild(btn);
  });
}

// 选择选项
function selectOption(selectedText) {
  const question = questions[currentQuestion];
  
  const buttons = optionsContainer.querySelectorAll('.option-btn');
  buttons.forEach(btn => {
    if (btn.textContent === selectedText) {
      btn.classList.add('selected');
    } else {
      btn.classList.remove('selected');
    }
  });
  
  answers.push({
    questionId: question.id,
    selected: selectedText
  });
  
  setTimeout(() => {
    currentQuestion++;
    if (currentQuestion < questions.length) {
      showQuestion();
    } else {
      showResult();
    }
  }, 300);
}

// 显示结果
function showResult() {
  quizPage.classList.remove('active');
  resultPage.classList.add('active');
  
  try {
    const result = calculateType(answers);
    
    const resultTypeEl = document.getElementById('result-type');
    const resultCodeEl = document.getElementById('result-code');
    const matchPercentEl = document.getElementById('match-percent');
    const resultDescEl = document.getElementById('result-desc');
    const traitsListEl = document.getElementById('traits-list');
    const dimensionScoresEl = document.getElementById('dimension-scores');
    const resultAvatarEl = document.getElementById('result-avatar');
    
    const safeValue = (value, defaultValue = '') => value || defaultValue;
    const safeScore = (score, defaultValue = 0) => !isNaN(score) ? score : defaultValue;
    
    // 设置头像
    if (resultAvatarEl && result.avatar) {
      const avatarPath = './images/' + result.avatar;
      console.log('加载头像:', avatarPath, '人格:', result.name);
      resultAvatarEl.src = avatarPath;
      resultAvatarEl.style.display = 'block';
      resultAvatarEl.onerror = function() {
        console.error('头像加载失败:', avatarPath);
      };
    } else if (resultAvatarEl) {
      resultAvatarEl.style.display = 'none';
    }
    
    if (resultTypeEl) resultTypeEl.textContent = safeValue(result.name, '未知人格');
    if (resultCodeEl) resultCodeEl.textContent = safeValue(result.typeCode, '未知代码');
    if (matchPercentEl) matchPercentEl.textContent = `${safeScore(result.matchPercent, 0)}%`;
    if (resultDescEl) resultDescEl.textContent = safeValue(result.desc, '暂无人格解读');
    
    if (traitsListEl) {
      const tactical = safeValue(result.scores?.tactical, '未知');
      const tacticalScore = safeScore(result.scores?.tacticalScore);
      const resource = safeValue(result.scores?.resource, '未知');
      const resourceScore = safeScore(result.scores?.resourceScore);
      const social = safeValue(result.scores?.social, '未知');
      const socialScore = safeScore(result.scores?.socialScore);
      const risk = safeValue(result.scores?.risk, '未知');
      const riskScore = safeScore(result.scores?.riskScore);
      
      traitsListEl.innerHTML = `
        <div class="trait-item">
          <span class="trait-icon">🎯</span>
          <span class="trait-label">战术风格：${tactical} ${tacticalScore}%</span>
        </div>
        <div class="trait-item">
          <span class="trait-icon">🎒</span>
          <span class="trait-label">资源收集：${resource} ${resourceScore}%</span>
        </div>
        <div class="trait-item">
          <span class="trait-icon">👥</span>
          <span class="trait-label">团队协作：${social} ${socialScore}%</span>
        </div>
        <div class="trait-item">
          <span class="trait-icon">⚡</span>
          <span class="trait-label">风险偏好：${risk} ${riskScore}%</span>
        </div>
      `;
    }
    
    if (dimensionScoresEl) {
      const tacticalScore = safeScore(result.scores?.tacticalScore);
      const resourceScore = safeScore(result.scores?.resourceScore);
      const socialScore = safeScore(result.scores?.socialScore);
      const riskScore = safeScore(result.scores?.riskScore);
      
      dimensionScoresEl.innerHTML = `
        <div class="score-bar">
          <div class="score-label">战术风格</div>
          <div class="score-bar-bg">
            <div class="score-bar-fill" style="width: ${tacticalScore}%"></div>
          </div>
          <div class="score-value">${tacticalScore}%</div>
        </div>
        <div class="score-bar">
          <div class="score-label">资源收集</div>
          <div class="score-bar-bg">
            <div class="score-bar-fill" style="width: ${resourceScore}%"></div>
          </div>
          <div class="score-value">${resourceScore}%</div>
        </div>
        <div class="score-bar">
          <div class="score-label">团队协作</div>
          <div class="score-bar-bg">
            <div class="score-bar-fill" style="width: ${socialScore}%"></div>
          </div>
          <div class="score-value">${socialScore}%</div>
        </div>
        <div class="score-bar">
          <div class="score-label">风险偏好</div>
          <div class="score-bar-bg">
            <div class="score-bar-fill" style="width: ${riskScore}%"></div>
          </div>
          <div class="score-value">${riskScore}%</div>
        </div>
      `;
    }
    
    window.currentResult = result;
    
  } catch (error) {
    console.error('显示结果失败:', error);
    alert('测试结果显示出错，请刷新页面重试');
  }
}

// 重新开始
function restartQuiz() {
  resultPage.classList.remove('active');
  welcomePage.classList.add('active');
}

// 生成海报（优化版 - 头像放名称下方、无圆框）
function generatePoster() {
  const result = window.currentResult || calculateType(answers);
  
  if (!result) {
    alert('无法获取测试结果，请重新测试');
    return;
  }

  // 可用头像池，未知人格随机取一个
  const avatarPool = [
    'shihuangzhe.png', 'shale.png', 'paodaozai.png', 'yinghuochong.png',
    'old-six.png', 'lueduozhe.png', 'killer.png', 'fudimo.png',
    'zhihuiguan.png', 'zhanshu-jingsuanshi.png', 'zhanchang-youling.png',
    'qianxian-dad.png', 'baigeizhe.png', 'alpha-lueduozhe.png', 'menggong-zhiwang.png'
  ];
  const avatarName = result.avatar || avatarPool[Math.floor(Math.random() * avatarPool.length)];
  
  const canvas = posterCanvas;
  const ctx = canvas.getContext('2d');
  
  // 画布尺寸
  canvas.width = 700;
  canvas.height = 600;

  // ========== 背景 ==========
  const bgGrad = ctx.createLinearGradient(0, 0, 0, 600);
  bgGrad.addColorStop(0, '#060a0e');
  bgGrad.addColorStop(0.4, '#0c1117');
  bgGrad.addColorStop(1, '#0a0f14');
  ctx.fillStyle = bgGrad;
  ctx.fillRect(0, 0, 700, 600);
  
  // 背景发光层
  const topGlow = ctx.createRadialGradient(350, 80, 0, 350, 80, 240);
  topGlow.addColorStop(0, 'rgba(0, 255, 136, 0.22)');
  topGlow.addColorStop(1, 'rgba(0, 255, 136, 0)');
  ctx.fillStyle = topGlow;
  ctx.fillRect(0, 0, 700, 260);

  const midGlow = ctx.createRadialGradient(350, 300, 0, 350, 300, 200);
  midGlow.addColorStop(0, 'rgba(255, 107, 53, 0.06)');
  midGlow.addColorStop(1, 'rgba(255, 107, 53, 0)');
  ctx.fillStyle = midGlow;
  ctx.fillRect(0, 200, 700, 400);

  // 顶部荧光边框
  ctx.fillStyle = '#00ff88';
  ctx.fillRect(0, 0, 700, 6);

  let y = 18; // 绘制游标

  // ========== NBTI 大标题 ==========
  ctx.fillStyle = '#00ff88';
  ctx.font = 'bold 50px "Microsoft YaHei", "SimHei", sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('NBTI', 350, y + 42); // Y≈60

  // 副标题
  y += 32;
  ctx.fillStyle = '#6a7a8e';
  ctx.font = '16px "Microsoft YaHei", "SimHei", sans-serif';
  ctx.fillText('Natural Battle Type Indicator', 350, y + 38); // Y≈88

  // ========== 人格名称 ==========
  y += 40;
  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 36px "Microsoft YaHei", "SimHei", sans-serif';
  ctx.fillText(result.name, 350, y + 48); // Y≈138

  // 类型代码 + 适配度
  y += 32;
  ctx.fillStyle = '#ff6b35';
  ctx.font = 'bold 20px "Microsoft YaHei", "SimHei", sans-serif';
  ctx.fillText(result.typeCode + ' · 战场适配度 ' + result.matchPercent + '%', 350, y + 44); // Y≈166

  // --- 分割线 ---
  y += 36;
  ctx.strokeStyle = '#253040';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(60, y + 20);
  ctx.lineTo(640, y + 20);
  ctx.stroke(); // Y≈178

  // ========== 人格头像（名称下方、无圆框） ==========
  y += 36;
  
  const imgW = 220;
  const imgH = 220;
  const imgX = (700 - imgW) / 2;
  const imgY = y + 10;

  // 加载头像：优先用 fetch 转 base64（支持下载），file:// 下不可用时回退
  const imgPath = './images/' + avatarName;

  function drawPosterContent(img) {
    // 直接画图，不做圆形裁切，无外框
    ctx.drawImage(img, imgX, imgY, imgW, imgH);

    // --- 分割线 ---
    const afterAvatarY = imgY + imgH + 28;
    ctx.strokeStyle = '#253040';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(60, afterAvatarY);
    ctx.lineTo(640, afterAvatarY);
    ctx.stroke();

    // ========== 人格描述 ==========
    let dy = afterAvatarY + 24;
    ctx.fillStyle = '#c8d4e0';
    ctx.font = '15.5px "Microsoft YaHei", "SimHei", sans-serif';
    ctx.textAlign = 'center';
    const shortDesc = result.desc.length > 130 ? result.desc.substring(0, 130) + '...' : result.desc;
    const descLines = wrapText(ctx, shortDesc, 580);
    const maxDescLines = 5;
    descLines.slice(0, maxDescLines).forEach((line, i) => {
      ctx.fillText(line, 350, dy + i * 27);
    });
    dy += Math.min(descLines.length, maxDescLines) * 27;

    // --- 分割线 ---
    dy += 22;
    ctx.strokeStyle = '#253040';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(60, dy);
    ctx.lineTo(640, dy);
    ctx.stroke();

    // ========== 底部 ==========
    const fY = dy + 30;
    ctx.fillStyle = '#5a6a7e';
    ctx.font = '12.5px "Microsoft YaHei", "SimHei", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('萤火突击 NBTI 战术人格测试', 350, fY);
    
    ctx.fillStyle = '#4a5a6d';
    ctx.font = '11px "Microsoft YaHei", "SimHei", sans-serif';
    ctx.fillText('来自战场的真实评测 · 仅供娱乐', 350, fY + 20);

    // 底部荧光边框
    ctx.fillStyle = '#00ff88';
    ctx.fillRect(0, 576, 700, 6);
    
    // 显示海报
    posterCard.style.display = 'block';
    posterCard.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }

  // 方案1：尝试 fetch 转 base64（可下载）
  try {
    fetch(imgPath)
      .then(res => {
        if (!res.ok) throw new Error('HTTP ' + res.status);
        return res.blob();
      })
      .then(blob => {
        return new Promise((resolve, reject) => {
          const reader = new FileReader();
          reader.onloadend = () => resolve(reader.result);
          reader.onerror = reject;
          reader.readAsDataURL(blob);
        });
      })
      .then(dataUrl => {
        const img = new Image();
        img.onload = () => drawPosterContent(img);
        img.onerror = () => fallbackLoad();
        img.src = dataUrl;
      })
      .catch(() => fallbackLoad());
  } catch(e) {
    fallbackLoad();
  }

  // 方案2：回退到直接 Image 加载（file:// 下可用，但下载可能受限）
  function fallbackLoad() {
    const img = new Image();
    img.onload = () => drawPosterContent(img);
    img.onerror = function() {
      console.error('头像加载失败:', avatarName);
      alert('头像加载失败，无法生成海报');
    };
    img.src = imgPath;
  }
}

// 圆角矩形辅助函数
function roundRect(ctx, x, y, w, h, r) {
  r = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}

// 下载海报
function downloadPoster() {
  const canvas = posterCanvas;
  const link = document.createElement('a');
  link.download = 'NBTI-Result.png';
  link.href = canvas.toDataURL('image/png');
  link.click();
  
  const originalText = downloadBtn.textContent;
  downloadBtn.textContent = 'Downloaded!';
  setTimeout(() => {
    downloadBtn.textContent = originalText;
  }, 2000);
}

// 文本换行
function wrapText(ctx, text, maxWidth) {
  const words = text.split('');
  const lines = [];
  let currentLine = '';
  
  words.forEach(char => {
    const testLine = currentLine + char;
    const metrics = ctx.measureText(testLine);
    if (metrics.width > maxWidth && currentLine !== '') {
      lines.push(currentLine);
      currentLine = char;
    } else {
      currentLine = testLine;
    }
  });
  
  if (currentLine !== '') {
    lines.push(currentLine);
  }
  
  return lines;
}

// 页面加载完成后初始化
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}
