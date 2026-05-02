const questions = [
  {
    title: "Який вік вашої дитини?",
    description: "Це допоможе швидше зорієнтуватися щодо типових тригерів та вікових особливостей імунної відповіді.",
    hint: "Оберіть один варіант і натисніть «Далі».",
    options: [
      { value: "До 1 року", icon: "baby" },
      { value: "1–3 роки", icon: "blocks" },
      { value: "4–7 років", icon: "backpack" },
      { value: "8+ років", icon: "book" }
    ]
  },
  {
    title: "Що турбує вас найбільше зараз?",
    description: "Ми використаємо цю відповідь, щоб підготувати бонусний розбір під ваш запит.",
    hint: "Можна обрати лише один основний запит.",
    options: [
      { value: "Часті застуди та ГРВІ", icon: "shield" },
      { value: "Алергія, висип або свербіж", icon: "leaf" },
      { value: "Тривалий кашель або нежить", icon: "lungs" },
      { value: "Потрібна друга думка щодо аналізів", icon: "stethoscope" }
    ]
  },
  {
    title: "Як часто дитина хворіє протягом року?",
    description: "Так ми зрозуміємо, чи потрібен акцент на профілактиці, дообстеженні чи плановій консультації.",
    hint: "Оцініть найтиповішу ситуацію за останній рік.",
    options: [
      { value: "1–2 рази на рік", icon: "sun" },
      { value: "Майже кожен сезон", icon: "calendar" },
      { value: "Щомісяця або частіше", icon: "alert" },
      { value: "Важко сказати", icon: "question" }
    ]
  },
  {
    title: "Який формат допомоги для вас зараз найактуальніший?",
    description: "Підберемо наступний крок так, щоб вам було зручно записатися або поставити уточнювальні запитання.",
    hint: "Після цього відкриється фінальна форма для звʼязку.",
    options: [
      { value: "Онлайн-консультація", icon: "monitor" },
      { value: "Очний прийом", icon: "clinic" },
      { value: "Потрібна первинна консультація", icon: "message" },
      { value: "Хочу другу думку лікаря", icon: "spark" }
    ]
  }
];

const icons = {
  baby: `
    <svg viewBox="0 0 64 64" aria-hidden="true">
      <circle cx="32" cy="22" r="10"></circle>
      <path d="M20 50c3-8 8-12 12-12s9 4 12 12"></path>
      <path d="M24 14c2-4 6-6 8-6s6 2 8 6"></path>
    </svg>
  `,
  blocks: `
    <svg viewBox="0 0 64 64" aria-hidden="true">
      <rect x="10" y="30" width="18" height="18" rx="3"></rect>
      <rect x="36" y="30" width="18" height="18" rx="3"></rect>
      <rect x="23" y="16" width="18" height="18" rx="3"></rect>
    </svg>
  `,
  backpack: `
    <svg viewBox="0 0 64 64" aria-hidden="true">
      <path d="M20 24v24a4 4 0 0 0 4 4h16a4 4 0 0 0 4-4V24"></path>
      <path d="M24 24v-4a8 8 0 0 1 16 0v4"></path>
      <path d="M20 30h24"></path>
    </svg>
  `,
  book: `
    <svg viewBox="0 0 64 64" aria-hidden="true">
      <path d="M14 16h18a8 8 0 0 1 8 8v24H22a8 8 0 0 0-8 8z"></path>
      <path d="M50 16H32a8 8 0 0 0-8 8v24h18a8 8 0 0 1 8 8z"></path>
    </svg>
  `,
  shield: `
    <svg viewBox="0 0 64 64" aria-hidden="true">
      <path d="M32 10 16 16v12c0 12 7 20 16 26 9-6 16-14 16-26V16z"></path>
      <path d="m25 32 5 5 9-11"></path>
    </svg>
  `,
  leaf: `
    <svg viewBox="0 0 64 64" aria-hidden="true">
      <path d="M50 14C31 14 16 27 16 44c0 4 1 8 4 10 8 0 14-2 19-7 9-9 11-22 11-33z"></path>
      <path d="M20 48c9-2 17-8 24-18"></path>
    </svg>
  `,
  lungs: `
    <svg viewBox="0 0 64 64" aria-hidden="true">
      <path d="M32 12v18"></path>
      <path d="M32 24c-6 0-12 6-14 16-1 6 2 12 8 12 5 0 8-5 8-10V24z"></path>
      <path d="M32 24c6 0 12 6 14 16 1 6-2 12-8 12-5 0-8-5-8-10V24z"></path>
    </svg>
  `,
  stethoscope: `
    <svg viewBox="0 0 64 64" aria-hidden="true">
      <path d="M20 14v12a12 12 0 0 0 24 0V14"></path>
      <path d="M20 14h-6"></path>
      <path d="M44 14h6"></path>
      <path d="M32 38v6a10 10 0 0 0 20 0v-4"></path>
      <circle cx="54" cy="40" r="4"></circle>
    </svg>
  `,
  sun: `
    <svg viewBox="0 0 64 64" aria-hidden="true">
      <circle cx="32" cy="32" r="10"></circle>
      <path d="M32 8v8"></path>
      <path d="M32 48v8"></path>
      <path d="m49 15-6 6"></path>
      <path d="m21 43-6 6"></path>
      <path d="M8 32h8"></path>
      <path d="M48 32h8"></path>
      <path d="m49 49-6-6"></path>
      <path d="m21 21-6-6"></path>
    </svg>
  `,
  calendar: `
    <svg viewBox="0 0 64 64" aria-hidden="true">
      <rect x="12" y="14" width="40" height="38" rx="6"></rect>
      <path d="M20 10v8"></path>
      <path d="M44 10v8"></path>
      <path d="M12 24h40"></path>
      <path d="M22 34h8"></path>
      <path d="M34 34h8"></path>
      <path d="M22 44h8"></path>
    </svg>
  `,
  alert: `
    <svg viewBox="0 0 64 64" aria-hidden="true">
      <path d="M32 12 10 50h44z"></path>
      <path d="M32 24v12"></path>
      <path d="M32 42h.01"></path>
    </svg>
  `,
  question: `
    <svg viewBox="0 0 64 64" aria-hidden="true">
      <circle cx="32" cy="32" r="22"></circle>
      <path d="M24 24a8 8 0 1 1 12 7c-2 1-4 3-4 6"></path>
      <path d="M32 46h.01"></path>
    </svg>
  `,
  monitor: `
    <svg viewBox="0 0 64 64" aria-hidden="true">
      <rect x="12" y="14" width="40" height="28" rx="4"></rect>
      <path d="M24 50h16"></path>
      <path d="M32 42v8"></path>
    </svg>
  `,
  clinic: `
    <svg viewBox="0 0 64 64" aria-hidden="true">
      <path d="M18 54V22l14-8 14 8v32"></path>
      <path d="M28 28h8"></path>
      <path d="M32 24v8"></path>
      <path d="M26 54V40h12v14"></path>
    </svg>
  `,
  message: `
    <svg viewBox="0 0 64 64" aria-hidden="true">
      <path d="M14 18h36a6 6 0 0 1 6 6v18a6 6 0 0 1-6 6H30l-10 8v-8h-6a6 6 0 0 1-6-6V24a6 6 0 0 1 6-6z"></path>
      <path d="M22 30h20"></path>
      <path d="M22 38h12"></path>
    </svg>
  `,
  spark: `
    <svg viewBox="0 0 64 64" aria-hidden="true">
      <path d="M32 10 38 26 54 32 38 38 32 54 26 38 10 32l16-6z"></path>
    </svg>
  `
};

const quizContent = document.getElementById("quizContent");
const progressFill = document.getElementById("progressFill");
const progressText = document.getElementById("progressText");
const nextButton = document.getElementById("nextButton");
const prevButton = document.getElementById("prevButton");
const quizActions = document.getElementById("quizActions");
const successModal = document.getElementById("successModal");
const closeModalButtons = document.querySelectorAll("[data-close-modal]");

let currentStep = 0;
let answers = questions.map(() => "");
let isSubmitting = false;

function escapeHtml(value) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function renderQuestion() {
  const question = questions[currentStep];
  const optionsMarkup = question.options
    .map((option) => {
      const selectedClass = answers[currentStep] === option.value ? " is-selected" : "";

      return `
        <button
          class="quiz-option${selectedClass}"
          type="button"
          data-option="${escapeHtml(option.value)}"
        >
          <span class="option-art">${icons[option.icon]}</span>
          <span class="option-label">${escapeHtml(option.value)}</span>
        </button>
      `;
    })
    .join("");

  quizContent.innerHTML = `
    <article class="quiz-question" aria-labelledby="quiz-title">
      <h3 id="quiz-title">${currentStep + 1}. ${escapeHtml(question.title)}</h3>
      <p>${escapeHtml(question.description)}</p>
      <div class="quiz-options">${optionsMarkup}</div>
      <p class="quiz-hint">${escapeHtml(question.hint)}</p>
    </article>
  `;

  quizContent.querySelectorAll("[data-option]").forEach((button) => {
    button.addEventListener("click", () => {
      answers[currentStep] = button.dataset.option ?? "";
      render();
    });
  });
}

function renderForm() {
  const summaryMarkup = questions
    .map((question, index) => `<li><strong>${index + 1}.</strong> ${escapeHtml(answers[index])}</li>`)
    .join("");

  quizContent.innerHTML = `
    <section class="quiz-form">
      <h3>Залиште контакти, щоб отримати бонусний розбір</h3>
      <p>
        Заповніть коротку форму, і ми звʼяжемося з вами у робочий час. Відповіді з квізу вже будуть передані адміністратору.
      </p>

      <div class="quiz-form__summary">
        <strong>Ваші відповіді:</strong>
        <ul>${summaryMarkup}</ul>
      </div>

      <form id="leadForm" novalidate>
        <div class="quiz-form__grid">
          <div class="field">
            <label for="name">Імʼя</label>
            <input id="name" name="name" type="text" placeholder="Ваше імʼя" required>
          </div>

          <div class="field">
            <label for="phone">Телефон</label>
            <input id="phone" name="phone" type="tel" placeholder="+380 XX XXX XX XX" required>
          </div>

          <div class="field field--wide">
            <label for="comment">Короткий коментар</label>
            <textarea
              id="comment"
              name="comment"
              rows="4"
              placeholder="Наприклад: дитина часто хворіє після садочка або хочемо другу думку щодо аналізів"
            ></textarea>
          </div>
        </div>

        <div class="quiz-form__footer">
          <div class="quiz-form__buttons">
            <button class="quiz-nav quiz-nav--ghost" id="formBackButton" type="button">Назад</button>
            <button class="form-submit" id="submitButton" type="submit">Надіслати заявку</button>
          </div>
          <p class="quiz-status" id="formStatus" aria-live="polite">
            Натискаючи кнопку, ви надсилаєте заявку на зворотний звʼязок.
          </p>
        </div>
      </form>
    </section>
  `;

  const leadForm = document.getElementById("leadForm");
  const formBackButton = document.getElementById("formBackButton");

  leadForm.addEventListener("submit", handleSubmit);
  formBackButton.addEventListener("click", () => {
    currentStep = questions.length - 1;
    render();
  });
}

function updateProgress() {
  if (currentStep < questions.length) {
    progressText.textContent = `Ви відповідаєте на ${currentStep + 1} запитання з ${questions.length}`;
    progressFill.style.width = `${((currentStep + 1) / questions.length) * 100}%`;
    nextButton.textContent = "Далі";
    nextButton.disabled = !answers[currentStep];
    prevButton.disabled = currentStep === 0;
    prevButton.hidden = false;
    nextButton.hidden = false;
    quizActions.hidden = false;
  } else {
    progressText.textContent = "Фінальний крок: залиште контакти";
    progressFill.style.width = "100%";
    quizActions.hidden = true;
  }
}

function render() {
  if (currentStep < questions.length) {
    renderQuestion();
  } else {
    renderForm();
  }

  updateProgress();
}

function validatePhone(value) {
  const digitsOnly = value.replace(/\D/g, "");
  return digitsOnly.length >= 10;
}

async function handleSubmit(event) {
  event.preventDefault();

  if (isSubmitting) {
    return;
  }

  const form = event.currentTarget;
  const status = document.getElementById("formStatus");
  const submitButton = document.getElementById("submitButton");
  const formData = new FormData(form);
  const payload = {
    name: String(formData.get("name") || "").trim(),
    phone: String(formData.get("phone") || "").trim(),
    comment: String(formData.get("comment") || "").trim(),
    answers: questions.map((question, index) => ({
      question: question.title,
      answer: answers[index]
    })),
    submittedAt: new Date().toISOString(),
    source: "pediatric-immunologist-quiz"
  };

  if (!payload.name) {
    status.textContent = "Вкажіть, будь ласка, імʼя.";
    return;
  }

  if (!validatePhone(payload.phone)) {
    status.textContent = "Вкажіть коректний номер телефону.";
    return;
  }

  isSubmitting = true;
  submitButton.disabled = true;
  status.textContent = "Надсилаємо заявку...";

  try {
    const requestBody = new FormData();
    requestBody.append("name", payload.name);
    requestBody.append("phone", payload.phone);
    requestBody.append("comment", payload.comment);
    requestBody.append("source", payload.source);
    requestBody.append("submitted_at", payload.submittedAt);
    requestBody.append("answers_json", JSON.stringify(payload.answers));
    requestBody.append(
      "answers_text",
      payload.answers
        .map((item, index) => `${index + 1}. ${item.question}: ${item.answer}`)
        .join("\n")
    );

    const response = await fetch("send.php", {
      method: "POST",
      headers: {
        "X-Requested-With": "XMLHttpRequest"
      },
      body: requestBody
    });
    const result = await response.json().catch(() => ({ ok: response.ok }));

    if (!response.ok || !result.ok) {
      throw new Error("request_failed");
    }

    form.reset();
    status.textContent = "Заявку успішно надіслано.";
    openModal();
    answers = questions.map(() => "");
    currentStep = 0;
    render();
  } catch (error) {
    status.textContent = "Не вдалося надіслати заявку. Спробуйте ще раз трохи пізніше.";
  } finally {
    isSubmitting = false;
    submitButton.disabled = false;
  }
}

function openModal() {
  successModal.classList.add("is-open");
  successModal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}

function closeModal() {
  successModal.classList.remove("is-open");
  successModal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}

nextButton.addEventListener("click", () => {
  if (currentStep >= questions.length || !answers[currentStep]) {
    return;
  }

  currentStep += 1;
  render();
});

prevButton.addEventListener("click", () => {
  if (currentStep === 0) {
    return;
  }

  currentStep -= 1;
  render();
});

closeModalButtons.forEach((button) => {
  button.addEventListener("click", closeModal);
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && successModal.classList.contains("is-open")) {
    closeModal();
  }
});

render();
