const tabs = document.querySelectorAll(".tab");
const scenarioCards = document.querySelectorAll(".scenario-card");
const builderSteps = document.querySelectorAll(".builder-step");

const builderContent = {
  audience: {
    title: "Реактивация клиентов с бонусами",
    status: "Автоматическая отправка включена",
    labels: ["Событие", "Сегмент", "Канал", "Контроль"],
    values: [
      "Нет покупки 45 дней",
      "Лояльные клиенты + бонусы 1 000+",
      "Wallet push → бот → email → SMS",
      "Тест + контрольная группа 10%",
    ],
  },
  trigger: {
    title: "Триггер запуска сценария",
    status: "Событие проверяется каждый день",
    labels: ["Условие", "Данные", "Ограничение", "Следующий шаг"],
    values: [
      "Снижение активности или изменение бонусного баланса",
      "Профиль клиента + история покупок",
      "Не чаще 1 касания за 7 дней",
      "Выбор канала по доступности контакта",
    ],
  },
  channel: {
    title: "Каскад каналов",
    status: "SMS используется как резервный канал",
    labels: ["Шаг 1", "Шаг 2", "Шаг 3", "Шаг 4"],
    values: ["Wallet push", "Мобильный push", "Бот в мессенджере", "SMS при отсутствии реакции"],
  },
  content: {
    title: "Персональный контент",
    status: "Данные подставляются автоматически",
    labels: ["Персонализация", "Оффер", "Срок", "Рекомендация"],
    values: [
      "Имя, бонусы, уровень лояльности",
      "Персональная подборка",
      "До конца недели",
      "Категория, которую клиент покупает чаще",
    ],
  },
  analytics: {
    title: "Аналитика эффективности",
    status: "Результат считается по контрольной группе",
    labels: ["Метрика", "Тест", "Атрибуция", "Решение"],
    values: ["Дополнительная выручка", "Тест сообщений и каналов", "По дате сообщения и покупки", "Оставить, усилить или отключить"],
  },
};

tabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    const filter = tab.dataset.filter;

    tabs.forEach((item) => item.classList.remove("is-active"));
    tab.classList.add("is-active");

    scenarioCards.forEach((card) => {
      const isVisible = filter === "all" || card.dataset.category === filter;
      card.classList.toggle("is-hidden", !isVisible);
    });
  });
});

builderSteps.forEach((step) => {
  step.addEventListener("click", () => {
    const content = builderContent[step.dataset.step];
    if (!content) return;

    builderSteps.forEach((item) => item.classList.remove("is-current"));
    step.classList.add("is-current");

    document.querySelector("#builder-title").textContent = content.title;
    document.querySelector("#builder-status").textContent = content.status;

    content.labels.forEach((label, index) => {
      document.querySelector(`#builder-label-${index + 1}`).textContent = label;
      document.querySelector(`#builder-value-${index + 1}`).textContent = content.values[index];
    });
  });
});

document.querySelector(".lead-form")?.addEventListener("submit", (event) => {
  event.preventDefault();
  const button = event.currentTarget.querySelector("button");
  button.textContent = "Заявка отправлена";
  button.disabled = true;
});
