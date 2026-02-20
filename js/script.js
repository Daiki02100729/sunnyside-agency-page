const hamburgerBtn = document.querySelector('.nav-menu');
const navList = document.querySelector('.navlist ul');

hamburgerBtn.addEventListener('click', () => {
  navList.classList.toggle('active');
});
