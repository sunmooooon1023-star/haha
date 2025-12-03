window.addEventListener('DOMContentLoaded', () => {

  // 초기 스크롤 막기
  document.documentElement.classList.add('scroll-block');
  document.body.classList.add('scroll-block');

  // 초기 텍스트/이미지 애니메이션
  setTimeout(() => {
    document.querySelector('.main_left_text > h2').classList.add('animate');
    document.querySelector('.main_left > svg.move').classList.add('animate');
    document.querySelector('.main_left_text > span').classList.add('animate');
  }, 1000);

  setTimeout(() => {
    document.querySelector('.main .main_right .main_line').classList.add('animate');
    document.querySelector('.main .main_right .main_right_top img').classList.add('animate');
    document.querySelector('.main .main_right .main_right_bottom img').classList.add('animate');
  }, 1100);

  // 스크롤 섹션 관리
  const sections = [
    document.querySelector('.main'),
    document.querySelector('.about'),
    document.querySelector('.section01'),
    document.querySelector('.section02'),
    document.querySelector('.section03')
  ];

  let currentIndex = 0;
  let isScrolling = false;

  function scrollToSection(index) {
    if (index < 0 || index >= sections.length) return;
    isScrolling = true;
    sections[index].scrollIntoView({ behavior: 'smooth' });

    currentIndex = index;

    setTimeout(() => { isScrolling = false; }, 1500);
  }

  // 휠 스크롤 제어
  window.addEventListener('wheel', (e) => {
    if (document.documentElement.classList.contains('scroll-block')) {
      e.preventDefault();
      return;
    }
    if (isScrolling) {
      e.preventDefault();
      return;
    }

    if (e.deltaY > 0 && currentIndex < sections.length - 1) {
      e.preventDefault();
      scrollToSection(currentIndex + 1);
    }
    else if (e.deltaY < 0 && currentIndex > 0) {
      e.preventDefault();
      scrollToSection(currentIndex - 1);
    }
  }, { passive: false });

  // GSAP 스크램블
  gsap.registerPlugin(ScrambleTextPlugin);

  function startScramble() {
    const st = new SplitType('.scramble', {
      types: 'chars',
      charClass: 'char'
    });

    const totalChars = st.chars.length;

    st.chars.forEach((char, i) => {
      char.dataset.orig = char.textContent;

      const revealDelay = 0.2 + (i / totalChars) * 1.5;

      gsap.to(char, {
        delay: 0,
        duration: 3.5,
        scrambleText: {
          text: char.dataset.orig,
          chars: 'upperAndLowerCase',
          revealDelay: revealDelay,
        },
        ease: 'power2.out'
      });
    });
  }

 setTimeout(() => {
  startScramble();
}, 4600); 


  //스크롤 해제
  setTimeout(() => {
    document.documentElement.classList.remove('scroll-block');
    document.body.classList.remove('scroll-block');
  }, 4600);

});
