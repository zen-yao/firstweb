// 1. 取得 HTML 中的元素
const likeBtn = document.getElementById('like-btn');
const likeCountDisplay = document.getElementById('like-count');
const themeBtn = document.getElementById('theme-btn');

// 2. 設定初始狀態變數
let count = 0;

// 3. 監聽「按讚按鈕」點擊事件
likeBtn.addEventListener('click', () => {
  count += 1;
  likeCountDisplay.textContent = count;
});

// 4. 監聽「切換深色模式按鈕」點擊事件
themeBtn.addEventListener('click', () => {
  document.body.classList.toggle('dark-mode');

  // 根據目前是否為深色模式，更新按鈕文字
  const isDark = document.body.classList.contains('dark-mode');
  themeBtn.textContent = isDark ? '☀️ 切換淺色模式' : '🌙 切換深色模式';
});