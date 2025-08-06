const historicalEvents = {
  2010: [
    {
      date: "12 февраля",
      title: "Зимние Олимпийские игры в Ванкувере",
      description: "XXI Зимние Олимпийские игры прошли в канадском Ванкувере.",
    },
    {
      date: "10 апреля",
      title: "Авиакатастрофа под Смоленском",
      description:
        "Катастрофа президентского Ту-154, в которой погиб президент Польши Лех Качиньский.",
    },
  ],
  2011: [
    {
      date: "11 марта",
      title: "Землетрясение и цунами в Японии",
      description:
        "Сильнейшее землетрясение магнитудой 9.0 вызвало цунами и аварию на АЭС Фукусима-1.",
    },
    {
      date: "5 октября",
      title: "Смерть Стива Джобса",
      description:
        "Основатель Apple Стив Джобс скончался от рака поджелудочной железы.",
    },
  ],
  2012: [
    {
      date: "21 декабря",
      title: "Конец света по календарю майя",
      description: "Предсказанный некоторыми конец света не состоялся.",
    },
    {
      date: "6 августа",
      title: "Марсоход Curiosity",
      description: "Марсоход NASA Curiosity совершил посадку на Марс.",
    },
  ],
  2013: [
    {
      date: "15 февраля",
      title: "Падение метеорита в Челябинске",
      description:
        "Челябинский метеорит вызвал мощную ударную волну, пострадало более 1600 человек.",
    },
    {
      date: "18 марта",
      title: "Присоединение Крыма к России",
      description: "Крым вошел в состав России после референдума.",
    },
  ],
  2014: [
    {
      date: "7-23 февраля",
      title: "Зимние Олимпийские игры в Сочи",
      description: "XXII Зимние Олимпийские игры прошли в российском Сочи.",
    },
    {
      date: "17 июля",
      title: "Катастрофа рейса MH17",
      description:
        "Боинг 777 Malaysia Airlines был сбит над Донбассом, погибли 298 человек.",
    },
  ],
  2015: [
    {
      date: "12 февраля",
      title: "Минские соглашения",
      description:
        "Подписаны вторые Минские соглашения по урегулированию конфликта в Донбассе.",
    },
    {
      date: "14 июля",
      title: "Соглашение по иранской ядерной программе",
      description:
        "Иран и шесть мировых держав достигли соглашения по ядерной программе.",
    },
  ],
  2016: [
    {
      date: "23 июня",
      title: "Brexit",
      description:
        "Великобритания проголосовала за выход из Европейского союза.",
    },
    {
      date: "8 ноября",
      title: "Избрание Трампа",
      description: "Дональд Трамп избран 45-м президентом США.",
    },
  ],
  2017: [
    {
      date: "7 января",
      title: "Запуск Falcon Heavy",
      description:
        "SpaceX впервые запустила тяжелую ракету-носитель Falcon Heavy.",
    },
    {
      date: "20 января",
      title: "Инаугурация Трампа",
      description: "Дональд Трамп вступил в должность президента США.",
    },
  ],
  2018: [
    {
      date: "18 марта",
      title: "Выборы президента России",
      description: "Владимир Путин переизбран на четвертый срок.",
    },
    {
      date: "6 июля",
      title: "Спасение тайской футбольной команды",
      description:
        "12 футболистов и их тренер спасены из затопленной пещеры в Таиланде.",
    },
  ],
  2019: [
    {
      date: "15 апреля",
      title: "Пожар в Нотр-Дам де Пари",
      description:
        "Сильный пожар почти полностью уничтожил крышу и шпиль собора Парижской Богоматери.",
    },
    {
      date: "31 декабря",
      title: "Первые сообщения о COVID-19",
      description:
        "Китай сообщил ВОЗ о случаях пневмонии неизвестного происхождения в Ухане.",
    },
  ],
  2020: [
    {
      date: "11 марта",
      title: "Пандемия COVID-19",
      description: "ВОЗ объявила вспышку COVID-19 пандемией.",
    },
    {
      date: "27 сентября",
      title: "Карабахский конфликт",
      description:
        "Начало второй Карабахской войны между Арменией и Азербайджаном.",
    },
  ],
  2021: [
    {
      date: "20 января",
      title: "Инаугурация Байдена",
      description: "Джо Байден вступил в должность 46-го президента США.",
    },
    {
      date: "24 февраля",
      title: "Начало спецоперации на Украине",
      description: "Россия начала специальную военную операцию на Украине.",
    },
  ],
  2022: [
    {
      date: "8 сентября",
      title: "Смерть Елизаветы II",
      description:
        "Королева Великобритании Елизавета II скончалась на 97-м году жизни.",
    },
    {
      date: "26 сентября",
      title: "Диверсия на Северных потоках",
      description:
        "Произошли взрывы на газопроводах Северный поток-1 и Северный поток-2.",
    },
  ],
  2023: [
    {
      date: "6 февраля",
      title: "Землетрясение в Турции и Сирии",
      description:
        "Мощное землетрясение магнитудой 7.8 унесло жизни более 50 тысяч человек.",
    },
    {
      date: "23 июня",
      title: "Мятеж ЧВК Вагнер",
      description:
        "ЧВК Вагнер подняла мятеж и двинулась на Москву, который был прекращен через сутки.",
    },
  ],
  2024: [
    {
      date: "15-17 марта",
      title: "Выборы президента России",
      description: "Владимир Путин переизбран на пятый президентский срок.",
    },
    {
      date: "26 мая",
      title: "Смерть Ибрагима Раиси",
      description: "Президент Ирана погиб в авиакатастрофе вертолета.",
    },
  ],
  2025: [
    {
      date: "1 января",
      title: "Председательство России в БРИКС",
      description: "Россия приняла председательство в объединении БРИКС.",
    },
    {
      date: "20 января",
      title: "Инаугурация президента США",
      description:
        "Вступление в должность нового (или переизбранного) президента США.",
    },
  ],
};

const input = document.querySelector(".input");
const table = document.querySelector(".table");
const tbody = document.querySelector(".tbody");
const notFound = document.querySelector(".not-found");

input.addEventListener("keypress", (e) => {
  if (e.key === "Enter") {
    showHistory(input.value);
    input.value = "";
    input.focus();
  }
});

function showHistory(year) {
  // Чистка таблицы
  tbody.innerHTML = "";
  notFound.style.display = "none";

  if (!year) {
    table.style.display = "none";
    return;
  }

  if (year < 2010 || year > 2025) {
    table.style.display = "none";
    notFound.style.display = "block";
    return;
  }

  if (historicalEvents[year]) {
    historicalEvents[year].forEach((element) => {
      let row = document.createElement("tr");

      let dateCell = document.createElement("td");
      dateCell.textContent = element.date + " " + year;
      row.appendChild(dateCell);

      let titleCell = document.createElement("td");
      titleCell.textContent = element.title;
      row.appendChild(titleCell);

      let descriptionCell = document.createElement("td");
      descriptionCell.textContent = element.description;
      row.appendChild(descriptionCell);

      tbody.appendChild(row);
    });

    table.style.display = "table";
  } else {
    notFound.style.display = "block";
  }
}
