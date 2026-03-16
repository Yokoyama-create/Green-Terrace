document.addEventListener('DOMContentLoaded', () => {
  // --- 葉っぱを降らせる機能 ---
  const leafContainer = document.getElementById('leaf-container');
  if (leafContainer) {
    const leafCount = 20; // 葉っぱの数
    for (let i = 0; i < leafCount; i++) {
      let leaf = document.createElement('div');
      leaf.classList.add('leaf');
      // ランダムな位置、落下速度、揺れ幅を設定
      leaf.style.left = Math.random() * 100 + 'vw';
      leaf.style.animationDuration = (Math.random() * 5 + 5) + 's, ' + (Math.random() * 3 + 2) + 's';
      leaf.style.animationDelay = Math.random() * 5 + 's, ' + Math.random() * 2 + 's';
      leafContainer.appendChild(leaf);
    }
  }

  // --- スクロール時のフェードイン機能 ---
  const fadeElements = document.querySelectorAll('.fade-in-up');
  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  fadeElements.forEach(el => observer.observe(el));
});

let currentImages = []; // 現在表示中のカード内の画像リスト
  let currentIndex = 0;   // 今何枚目か

  // 画像拡大機能のメイン処理
  document.addEventListener('click', (e) => {
    // ギャラリー内の画像をクリックした時
    if (e.target.classList.contains('gallery-image')) {
      const container = e.target.closest('.swipe-gallery');
      currentImages = Array.from(container.querySelectorAll('.gallery-image')).map(img => img.src);
      currentIndex = currentImages.indexOf(e.target.src);
      
      openModal(currentImages[currentIndex]);
    }
  });

  function openModal(src) {
    // すでにモーダルがあれば削除
    const existingModal = document.querySelector('.modal');
    if (existingModal) existingModal.remove();

    const modal = document.createElement('div');
    modal.className = 'modal';
    modal.innerHTML = `
      <span class="modal-close">&times;</span>
      <span class="modal-prev">&#10094;</span>
      <img src="${src}" class="modal-content">
      <span class="modal-next">&#10095;</span>
    `;
    document.body.appendChild(modal);
    modal.style.display = 'flex';

    // 閉じる処理 (×ボタンまたは背景クリック)
    modal.querySelector('.modal-close').onclick = () => modal.remove();
    modal.onclick = (e) => { if(e.target === modal) modal.remove(); };

    // 前へボタン
    modal.querySelector('.modal-prev').onclick = (e) => {
      e.stopPropagation();
      currentIndex = (currentIndex > 0) ? currentIndex - 1 : currentImages.length - 1;
      modal.querySelector('.modal-content').src = currentImages[currentIndex];
    };

    // 次へボタン
    modal.querySelector('.modal-next').onclick = (e) => {
      e.stopPropagation();
      currentIndex = (currentIndex < currentImages.length - 1) ? currentIndex + 1 : 0;
      modal.querySelector('.modal-content').src = currentImages[currentIndex];
    };
  }