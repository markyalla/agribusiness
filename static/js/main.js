// Simple image modal
document.querySelectorAll('.gallery img').forEach(img => {
  img.addEventListener('click', () => {
    document.getElementById('modal-img').src = img.src;
    document.getElementById('image-modal').classList.add('active');
  });
});

document.getElementById('modal-close').addEventListener('click', () => {
  document.getElementById('image-modal').classList.remove('active');
});

document.getElementById('image-modal').addEventListener('click', e => {
  if (e.target === document.getElementById('image-modal')) {
    document.getElementById('image-modal').classList.remove('active');
  }
});