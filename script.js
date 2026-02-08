let snowScore = 0;
const MAX_SCORE = 100;
let hour = 6;
let min = 0;
let gameActive = true;

// DOM要素の取得
const clockEl = document.getElementById('clock');
const gaugeEl = document.getElementById('gauge');
const groundSnowEl = document.getElementById('ground-snow');
const s1 = document.getElementById('s1');
const s2 = document.getElementById('s2');
const s3 = document.getElementById('s3');
const mailEl = document.getElementById('mail');
const mTitle = document.getElementById('m-title');
const mBody = document.getElementById('m-body');
const overlay = document.getElementById('overlay');
const resMsg = document.getElementById('res-msg');

// タップ・クリック時の処理
function handleTap(e) {
    if (!gameActive) return;

    // 1タップの増加量（ご要望の1.0）
    snowScore = Math.min(snowScore + 1.0, MAX_SCORE);
    updateVisuals();

    // 吹雪エフェクトを発生させる
    for (let i = 0; i < 8; i++) {
        createSnowflakeEffect();
    }
}

// イベントリスナーの登録
window.addEventListener('mousedown', handleTap);
window.addEventListener('touchstart', (e) => {
    e.preventDefault();
    handleTap();
}, { passive: false });

// 雪の粒アニメーション
function createSnowflakeEffect() {
    const p = document.createElement('div');
    p.className = 'snowflake-particle';
    const startX = Math.random() * window.innerWidth;
    p.style.left = startX + 'px';
    p.style.top = '-10px';
    p.style.width = p.style.height = (Math.random() * 4 + 2) + 'px';
    p.style.opacity = Math.random();
    document.body.appendChild(p);

    let curY = -10;
    let curX = startX;
    const wind = Math.random() * 2 - 1;

    const fall = setInterval(() => {
        curY += 6;
        curX += wind;
        p.style.top = curY + 'px';
        p.style.left = curX + 'px';

        if (curY > window.innerHeight) {
            clearInterval(fall);
            p.remove();
        }
    }, 20);
}

// 放置すると雪が溶ける処理
setInterval(() => {
    if (gameActive && snowScore > 0) {
        snowScore -= 0.3; // 溶けるスピード
        updateVisuals();
    }
}, 100);

// 時計の進行（1秒で1分）
const timerInterval = setInterval(() => {
    if (!gameActive) return;
    min++;
    if (min >= 60) {
        hour++;
        min = 0;
    }
    const displayMin = min < 10 ? '0' + min : min;
    clockEl.innerText = `0${hour}:${displayMin}`;

    if (hour >= 7) {
        endGame(false);
    }
}, 1000);

// 画面表示の更新
function updateVisuals() {
    const p = (snowScore / MAX_SCORE) * 100;
    gaugeEl.style.width = p + "%";

    // 地面の雪の高さ
    groundSnowEl.style.height = (snowScore * 0.9) + "px";

    // 建物の上の雪
    s1.style.height = (snowScore * 0.4) + "px";
    s2.style.height = (snowScore * 0.4) + "px";
    s3.style.height = p + "%";

    // 目標達成判定
    if (snowScore >= MAX_SCORE) {
        endGame(true);
    }
}

// ゲーム終了処理
function endGame(isWin) {
    gameActive = false;
    clearInterval(timerInterval);

    if (isWin) {
        mTitle.innerText = "【臨時休校】松江工業高校";
        mBody.innerText = "警報級の積雪が確認されたため、本日は全校臨時休校とします。外出は控えてください。";
        mailEl.classList.add('active');
        setTimeout(() => showFinalScreen("成功！今日は休みになりました！"), 3500);
    } else {
        mTitle.innerText = "【通常登校】松江工業高校";
        mBody.innerText = "積雪が基準に達しなかったため、本日は通常通り授業を行います。気をつけて登校してください。";
        mailEl.classList.add('active');
        setTimeout(() => showFinalScreen("タイムアップ。学校に行く準備をしましょう。"), 3500);
    }
}

function showFinalScreen(text) {
    resMsg.innerText = text;
    overlay.style.display = 'flex';
}

// 環境演出：常に少しだけ雪を降らせる
setInterval(() => {
    if (gameActive && Math.random() > 0.8) {
        createSnowflakeEffect();
    }
}, 200);
