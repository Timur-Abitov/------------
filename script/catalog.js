// Находим элементы на странице
const dropdownBtn = document.getElementById('dropdownBtn');
const categoryButtons = document.querySelectorAll('.category-btn');
const categoryContents = document.querySelectorAll('.category-content');
const dropdownList = document.getElementById('dropdownList');
// Функция для переключения видимости списка
function toggleDropdown() {
  // Получаем текущее значение display
  const currentDisplay = dropdownList.style.display;
  
  // Если список сейчас виден (display = 'block'), скрываем его
  if (currentDisplay === 'block') {
    dropdownList.style.display = 'none';
  }
  // Если список скрыт (display = 'none' или не задано), показываем его
  else {
    dropdownList.style.display = 'block';
  }
}

// Вешаем обработчик события на кнопку
dropdownBtn.addEventListener('click', toggleDropdown);

// Вешаем обработчики на кнопки
categoryButtons.forEach(button => {
  button.addEventListener('click', function() {
    // Получаем категорию из data-атрибута
    const category = this.dataset.category;
    // Убираем активный класс у всех кнопок и контента
    categoryContents.forEach(content => content.classList.remove('active'));


    // Показываем соответствующий контент
    document.getElementById(`${category}-content`).classList.add('active');
  });
});

// Инициализация: показываем первую категорию при загрузке
document.addEventListener('DOMContentLoaded', function() {
  // Показываем первую категорию (например, "Впечатления и события")
  document.getElementById('ImpressionsAndEvents-content').classList.add('active');
});
