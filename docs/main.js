document.addEventListener('DOMContentLoaded', () => {
  const searchInput = document.getElementById('default-search');
  const searchBtn = document.querySelector('button[type="submit"]');
  const resetBtn = document.querySelector('button[type="reset"]');
  const cardContainer = document.getElementById('cardContainer');
  const studentForm = document.querySelector('form');
  const nameInput = document.getElementById('studentName');
  const gradeInput = document.getElementById('studentGrade');

  let students = [];

  function renderCards(filteredStudents = students) {
    const allCards = [...cardContainer.children];
    allCards.forEach(child => {
      if (child.id !== 'totalCard') {
        cardContainer.removeChild(child);
      }
    });

    filteredStudents.forEach(student => {
      const card = document.createElement('div');
      card.className = 'max-w-xs h-24 p-3 bg-white border-2 border-indigo-700 rounded-lg';
      card.innerHTML = `
        <h3 class="text-lg font-bold text-gray-800">${student.name}</h3>
        <p class="text-gray-600">Grade: ${student.grade}</p>
      `;
      cardContainer.insertBefore(card, document.getElementById('totalCard'));
    });

    document.getElementById('totalStudentCount').textContent = filteredStudents.length;
  }

  studentForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const name = nameInput.value.trim();
    const grade = gradeInput.value.trim();

    if (name && grade) {
      students.push({ name, grade });
      renderCards();
      studentForm.reset();
    }
  });

  searchBtn.addEventListener('click', (e) => {
    e.preventDefault();

    const query = searchInput.value.toLowerCase().trim();

    const filtered = students.filter(student =>
      student.grade.toLowerCase() === query
    );

    renderCards(filtered);
  });

  resetBtn.addEventListener('click', (e) => {
    e.preventDefault();
    searchInput.value = '';
    renderCards();
  });
});
