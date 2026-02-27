 document.querySelectorAll('.sectionCard').forEach(card => {
    card.addEventListener('click', () => {
      card.classList.toggle('active');
    });
  });