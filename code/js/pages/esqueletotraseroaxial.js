function goBack() {
      if (document.referrer && document.referrer !== window.location.href) {
        window.history.back();
      } else {
        window.location.href = 'esqueletoaxial.html';
      }
    }
    
    // Animación de entrada suave
    document.addEventListener('DOMContentLoaded', function() {
      const cards = document.querySelectorAll('.info-card');
      cards.forEach((card, index) => {
        setTimeout(() => {
          card.style.animation = `fadeInUp 0.6s ease-out both`;
        }, 800 + (index * 200));
      });
    });
    
    // Efecto parallax sutil
    window.addEventListener('scroll', function() {
      const scrolled = window.pageYOffset;
      const rate = scrolled * -0.5;
      const floatingElements = document.querySelectorAll('.floating-element');
      
      floatingElements.forEach((element, index) => {
        const speed = (index + 1) * 0.3;
        element.style.transform = `translateY(${rate * speed}px)`;
      });
    });
