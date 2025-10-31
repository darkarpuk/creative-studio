// Получаем все кнопки фильтрации и элементы портфолио
const filterButtons = document.querySelectorAll("[data-filter]");
const filterItems = document.querySelectorAll(".filter-item");

// Добавляем обработчики клика для каждой кнопки фильтрации
filterButtons.forEach((button) => {
  button.addEventListener("click", function () {
    // Убираем активный класс со всех кнопок
    filterButtons.forEach((btn) => btn.classList.remove("active"));

    // Добавляем активный класс к нажатой кнопке
    this.classList.add("active");

    // Получаем значение фильтра из атрибута data-filter
    const filterValue = this.getAttribute("data-filter");

    // Фильтруем элементы портфолио
    filterItems.forEach((item) => {
      // Показываем элемент если он соответствует фильтру или выбран "все"
      if (
        filterValue === "all" ||
        item.getAttribute("data-category") === filterValue
      ) {
        item.style.display = "block";
      } else {
        item.style.display = "none";
      }
    });
  });
});

// Ждем загрузки DOM для работы с элементами
document.addEventListener("DOMContentLoaded", function () {
  // Получаем форму контактов по ID
  const form = document.getElementById("contactForm");

  // Проверяем, что форма существует на странице
  if (form) {
    // Добавляем обработчик события отправки формы
    form.addEventListener("submit", function (event) {
      // Проверяем валидность всех полей формы
      if (!form.checkValidity()) {
        // Если форма невалидна, предотвращаем отправку
        event.preventDefault();
        event.stopPropagation();
      }

      // Добавляем класс для показа сообщений об ошибках
      form.classList.add("was-validated");
    });
  }
});
