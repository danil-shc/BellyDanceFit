$('.search_icon').on('click', function (e) {
  e.preventDefault();
  console.log('Поиск по:', $('.search_input').val());
});

document.addEventListener('click', function (event) {
  const closeBtn = event.target.closest('.search_tag-close');
  if (!closeBtn) return;

  const tag = closeBtn.closest('.search_tag');
  if (tag) tag.remove();
});

document.addEventListener('DOMContentLoaded', function () {
  const filters = document.querySelectorAll('.content_top-video_filters a');

  filters.forEach(function (link) {
    link.addEventListener('click', function (event) {
      event.preventDefault();
      filters.forEach(function (item) {
        item.classList.remove('video_filter-active');
        item.classList.add('video_filter');
      });
      this.classList.remove('video_filter');
      this.classList.add('video_filter-active');
    });
  });
});

document.addEventListener('DOMContentLoaded', function () {
  const toggleBtn = document.querySelector('.settings_password-toggle');
  const passwordInput = document.querySelector('.settings_input-password');

  if (!toggleBtn || !passwordInput) return;

  toggleBtn.addEventListener('click', function () {
    const isHidden = passwordInput.type === 'password';
    passwordInput.type = isHidden ? 'text' : 'password';
    toggleBtn.classList.toggle('settings_password-toggle_active', isHidden);
  });
});

/* ========= Профиль: табы ========= */
document.addEventListener('DOMContentLoaded', function () {
  const links = document.querySelectorAll('.profile_nav-link');
  const tabs = document.querySelectorAll('.profile_tab');

  if (!links.length || !tabs.length) return;

  links.forEach(function (link) {
    link.addEventListener('click', function (event) {
      event.preventDefault();

      const targetTab = link.dataset.tab;
      if (!targetTab) return;

      links.forEach(function (lnk) {
        lnk.classList.remove('profile_nav-link-active');
      });
      link.classList.add('profile_nav-link-active');

      tabs.forEach(function (tab) {
        if (tab.dataset.tabPanel === targetTab) {
          tab.classList.add('profile_tab-active');
        } else {
          tab.classList.remove('profile_tab-active');
        }
      });
    });
  });
});

/* ========= Логин / Регистрация ========= */
document.addEventListener('DOMContentLoaded', function () {
  /* ----- Логин ----- */
  const loginOverlay = document.querySelector('[data-login-overlay]');
  const loginModal = document.querySelector('[data-login-modal]');
  const loginForm = document.querySelector('[data-login-form]');
  const loginEmailInput = document.querySelector('[data-login-email]');
  const loginPasswordInput = document.querySelector('[data-login-password]');
  const loginPasswordToggle = document.querySelector('[data-login-eye]');
  const loginTrigger = document.querySelector('[data-login-trigger]');
  const loginErrorText = document.querySelector('[data-login-error-text]');
  const loginActionsDefault = document.querySelector(
    '[data-login-actions-default]'
  );
  const loginActionsError = document.querySelector(
    '[data-login-actions-error]'
  );
  const loginRetryBtn = document.querySelector('[data-login-retry]');

  if (
    !loginOverlay ||
    !loginModal ||
    !loginForm ||
    !loginEmailInput ||
    !loginPasswordInput ||
    !loginPasswordToggle ||
    !loginTrigger ||
    !loginErrorText ||
    !loginActionsDefault ||
    !loginActionsError ||
    !loginRetryBtn
  ) {
    console.warn('Login modal: какие-то элементы не найдены');
  }

  function setLoginErrorState(isError) {
    if (!loginModal || !loginErrorText || !loginActionsDefault || !loginActionsError) return;

    if (isError) {
      loginModal.classList.add('login-modal_error');
      loginErrorText.hidden = false;
      loginActionsDefault.hidden = true;
      loginActionsError.hidden = false;
    } else {
      loginModal.classList.remove('login-modal_error');
      loginErrorText.hidden = true;
      loginActionsDefault.hidden = false;
      loginActionsError.hidden = true;
    }
  }

  function openLoginModal() {
    if (!loginOverlay) return;
    loginOverlay.hidden = false;
    loginOverlay.classList.add('is-open');
    setLoginErrorState(false);
  }

  function closeLoginModal() {
    if (!loginOverlay) return;
    loginOverlay.classList.remove('is-open');
    setTimeout(() => {
      loginOverlay.hidden = true;
      setLoginErrorState(false);
      if (loginPasswordInput) loginPasswordInput.type = 'password';
      if (loginPasswordToggle)
        loginPasswordToggle.classList.remove('login-password-toggle_active');
    }, 200);
  }
   document.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-login-close]');
    if (!btn) return;

    e.preventDefault();

    // закрываем то, что сейчас открыто
    if (loginOverlay?.classList.contains('is-open')) closeLoginModal();
    if (registerOverlay?.classList.contains('is-open')) closeRegisterModal();
    if (forgotOverlay?.classList.contains('is-open')) closeForgotModal();
  });

  loginTrigger?.addEventListener('click', (e) => {
    e.preventDefault();
    openLoginModal();
  });

  loginOverlay?.addEventListener('click', (e) => {
    if (e.target === loginOverlay) {
      closeLoginModal();
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && loginOverlay?.classList.contains('is-open')) {
      closeLoginModal();
    }
  });

  loginPasswordToggle?.addEventListener('click', () => {
    if (!loginPasswordInput) return;
    const isHidden = loginPasswordInput.type === 'password';
    loginPasswordInput.type = isHidden ? 'text' : 'password';
    loginPasswordToggle.classList.toggle(
      'login-password-toggle_active',
      isHidden
    );
  });

  loginForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    const email = loginEmailInput?.value.trim();
    const pass = loginPasswordInput?.value.trim();

    const hasError = !email || !pass;

    if (hasError) {
      setLoginErrorState(true);
    } else {
      setLoginErrorState(false);
      closeLoginModal();
    }
  });

  loginRetryBtn?.addEventListener('click', () => {
    setLoginErrorState(false);
  });

  /* ----- Регистрация ----- */
  const registerOverlay = document.querySelector('[data-register-overlay]');
  const registerMain = registerOverlay?.querySelector('[data-register-main]');
  const registerSuccess = registerOverlay?.querySelector(
    '[data-register-success]'
  );
  const registerForm = registerOverlay?.querySelector('[data-register-form]');
  const registerError = registerOverlay?.querySelector('[data-register-error]');
  const registerPrimaryActions = registerOverlay?.querySelector(
    '[data-register-actions-primary]'
  );
  const registerRetryActions = registerOverlay?.querySelector(
    '[data-register-actions-retry]'
  );
  const registerRetryBtn = registerOverlay?.querySelector(
    '[data-register-retry]'
  );
  const registerContinueBtn = registerOverlay?.querySelector(
    '[data-register-continue]'
  );
  const registerPasswordInput = registerOverlay?.querySelector(
    '[data-register-password-input]'
  );
  const registerPasswordToggle = registerOverlay?.querySelector(
    '[data-register-password-toggle]'
  );

  const registerNameInput = registerForm?.querySelector('input[name="name"]');
  const registerEmailInput = registerForm?.querySelector('input[name="email"]');
  const registerPhoneInput = registerForm?.querySelector('input[name="phone"]');
  const registerConsentInput = registerForm?.querySelector(
    '.register-consent_input'
  );

  function setRegisterErrorState(isError) {
    if (!registerMain) return;

    if (isError) {
      registerMain.classList.add('register-modal_error');
      if (registerError) registerError.hidden = false;
      if (registerPrimaryActions) registerPrimaryActions.hidden = true;
      if (registerRetryActions) registerRetryActions.hidden = false;
    } else {
      registerMain.classList.remove('register-modal_error');
      if (registerError) registerError.hidden = true;
      if (registerPrimaryActions) registerPrimaryActions.hidden = false;
      if (registerRetryActions) registerRetryActions.hidden = true;
    }
  }

  function showRegisterSuccess() {
    if (!registerMain || !registerSuccess) return;
    registerMain.hidden = true;
    registerSuccess.hidden = false;
  }

  function validateRegisterForm() {
    const name = registerNameInput?.value.trim() ?? '';
    const email = registerEmailInput?.value.trim() ?? '';
    const phone = registerPhoneInput?.value.trim() ?? '';
    const password = registerPasswordInput?.value.trim() ?? '';
    const consentOk = !!registerConsentInput?.checked;
    const hasError = !name || !email || !phone || !password || !consentOk;

    return !hasError;
  }

  function resetRegisterState() {
    if (!registerMain || !registerSuccess) return;

    registerMain.hidden = false;
    registerSuccess.hidden = true;
    registerMain.classList.remove('register-modal_error');

    if (registerError) registerError.hidden = true;
    if (registerPrimaryActions) registerPrimaryActions.hidden = false;
    if (registerRetryActions) registerRetryActions.hidden = true;

    if (registerPasswordInput) registerPasswordInput.type = 'password';
    if (registerPasswordToggle)
      registerPasswordToggle.classList.remove('auth-password-toggle_active');
  }

  function openRegisterModal() {
    if (!registerOverlay) return;

    resetRegisterState();
    registerOverlay.hidden = false;
    registerOverlay.classList.add('is-open');

    if (loginOverlay?.classList.contains('is-open')) {
      closeLoginModal();
    }
  }

  function closeRegisterModal() {
    if (!registerOverlay) return;

    registerOverlay.classList.remove('is-open');
    setTimeout(() => {
      registerOverlay.hidden = true;
      resetRegisterState();
    }, 200);
  }

  document.querySelectorAll('[data-open-register]').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      openRegisterModal();
    });
  });

  registerPasswordToggle?.addEventListener('click', () => {
    if (!registerPasswordInput) return;
    const isHidden = registerPasswordInput.type === 'password';
    registerPasswordInput.type = isHidden ? 'text' : 'password';
    registerPasswordToggle.classList.toggle(
      'auth-password-toggle_active',
      isHidden
    );
  });

  registerForm?.addEventListener('submit', (e) => {
    e.preventDefault();

    if (validateRegisterForm()) {
      setRegisterErrorState(false);
      showRegisterSuccess();
    } else {
      setRegisterErrorState(true);
    }
  });

  registerRetryBtn?.addEventListener('click', (e) => {
    e.preventDefault();

    if (validateRegisterForm()) {
      setRegisterErrorState(false);
      showRegisterSuccess();
    } else {
      setRegisterErrorState(true);
    }
  });

  registerContinueBtn?.addEventListener('click', () => {
    closeRegisterModal();
  });

  registerOverlay?.addEventListener('click', (e) => {
    if (e.target === registerOverlay) {
      closeRegisterModal();
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && registerOverlay?.classList.contains('is-open')) {
      closeRegisterModal();
    }
  });
    // ========= ПОМОЩЬ / ВОССТАНОВЛЕНИЕ ПАРОЛЯ =========
  const forgotOverlay = document.querySelector("[data-forgot-overlay]");
  const forgotModal = forgotOverlay?.querySelector("[data-forgot-modal]");
  const forgotForm = forgotOverlay?.querySelector("[data-forgot-form]");
  const forgotInput = forgotOverlay?.querySelector("[data-forgot-input]");
  const forgotDescription = forgotOverlay?.querySelector("[data-forgot-description]");

  const forgotLinksPrimary = forgotOverlay?.querySelector("[data-forgot-links-primary]");
  const forgotLinksSuccess = forgotOverlay?.querySelector("[data-forgot-links-success]");

  const forgotActionsPrimary = forgotOverlay?.querySelector("[data-forgot-actions-primary]");
  const forgotActionsError = forgotOverlay?.querySelector("[data-forgot-actions-error]");
  const forgotActionsSuccess = forgotOverlay?.querySelector("[data-forgot-actions-success]");

  const forgotOpenBtn = document.querySelector("[data-forgot-open]");
  const forgotBackToLoginBtns = document.querySelectorAll("[data-forgot-back-to-login]");
  const forgotBackPrimaryBtn = forgotOverlay?.querySelector("[data-forgot-back-primary]");
  const forgotContinueBtn = forgotOverlay?.querySelector("[data-forgot-continue]");
  const forgotNoMailBtn = forgotOverlay?.querySelector("[data-forgot-no-mail]");

  if (!forgotOverlay || !forgotModal || !forgotForm || !forgotInput || !forgotDescription) {
    return;
  }

  const forgotTextPrimary =
    "Пожалуйста, введите вашу почту или номер телефона куда мы отправим информацию для восстановления пароля";

  const forgotTextSuccess =
    "Вам было отправлено сообщение с информацией для восстановления пароля";

  const forgotTextError =
    "Пользователя с такими данными не найдено. Попробуйте ввести данные снова";

  function setForgotState(state) {
  // state: "primary" | "success" | "error"
  if (!forgotOverlay || !forgotModal) return;

  forgotModal.classList.remove("forgot-modal_error", "forgot-modal_success");

  if (state === "primary") {
    forgotDescription.textContent = forgotTextPrimary;
  } else if (state === "success") {
    forgotDescription.textContent = forgotTextSuccess;
    forgotModal.classList.add("forgot-modal_success");
  } else if (state === "error") {
    forgotDescription.textContent = forgotTextError;
    forgotModal.classList.add("forgot-modal_error");
  }
  if (forgotLinksPrimary) {
    forgotLinksPrimary.hidden = state === "success";     // видно в primary и error
  }
  if (forgotLinksSuccess) {
    forgotLinksSuccess.hidden = state !== "success";
  }

  // кнопки
  if (forgotActionsPrimary) {
    forgotActionsPrimary.hidden = state !== "primary";
  }
  if (forgotActionsError) {
    forgotActionsError.hidden = state !== "error";
  }
  if (forgotActionsSuccess) {
    forgotActionsSuccess.hidden = state !== "success";
  }
}


  function openForgotModal() {
    forgotOverlay.hidden = false;
    forgotOverlay.classList.add("is-open");
    setForgotState("primary");
    forgotInput.value = "";

    if (loginOverlay?.classList.contains("is-open")) {
      closeLoginModal();
    }
  }

  function closeForgotModal() {
    forgotOverlay.classList.remove("is-open");
    setTimeout(() => {
      forgotOverlay.hidden = true;
      setForgotState("primary");
    }, 200);
  }

  forgotOpenBtn?.addEventListener("click", (e) => {
    e.preventDefault();
    openForgotModal();
  });

  forgotForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const value = forgotInput.value.trim();

    if (!value) {
      setForgotState("error");
    } else {
      setForgotState("success");
    }
  });

  forgotBackPrimaryBtn?.addEventListener("click", () => {
    setForgotState("primary");
  });

  forgotBackToLoginBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      closeForgotModal();
      openLoginModal();
    });
  });

  forgotNoMailBtn?.addEventListener("click", () => {
    setForgotState("error");
  });

  forgotContinueBtn?.addEventListener("click", () => {
    closeForgotModal();
    openLoginModal();
  });

  forgotOverlay.addEventListener("click", (e) => {
    if (e.target === forgotOverlay) {
      closeForgotModal();
    }
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && forgotOverlay.classList.contains("is-open")) {
      closeForgotModal();
    }
  });
});

$(function () {
  $('.content_block-orders_btn').on('click', function (e) {
    e.preventDefault();

    const $btn = $(this);

    const isError = Math.random() < 0.5;

    if (isError) {
      showPaymentError($btn);
    } else {
      showPaymentSuccess($btn);
    }
  });

  function showPaymentSuccess($btn) {
    const $card = $btn.closest('.content_block-orders_item');
    const count = $card.find('.orders_selected-value').text();

    $('.content_top-title')
      .text('УСПЕХ!')
      .removeClass('content_top-title--error')
      .addClass('content_top-title--success');

    $card
      .removeClass('content_block-orders_item')
      .addClass('content_block-orders_bought_item');

    $card.find('.content_block-orders_title, .content_block-orders_number')
      .removeClass('sub-headers')
      .addClass('text');

    const successText =
      'Поздравляем с выбором качественного материала для занятий! ' +
      'Надеемся, наши уроки подарят массу положительных впечатлений.';

    const $meta = $card.find('.content_block-orders_text');

    $meta
      .removeClass('content_block-orders_text-error')
      .addClass('content_block-orders_bought')
      .html(
        '<p class="content_block-orders_bought-text">' + successText + '</p>' +
        '<div class="content_block-orders_selected">' +
          '<span class="orders_selected-text">Куплено:</span>' +
          '<span class="orders_selected-value">' + count + '</span>' +
        '</div>'
      );

    $btn.remove();
  }

  function showPaymentError($btn) {
    const $card = $btn.closest('.content_block-orders_item');
    const count = $card.find('.orders_selected-value').text();

    $('.content_top-title')
      .text('ПРОИЗОШЛА ОШИБКА')
      .removeClass('content_top-title--success')
      .addClass('content_top-title--error');

    const errorText =
      'Оплата заказа не прошла. Пожалуйста повторите попытку или попробуйте позже.';

    const $meta = $card.find('.content_block-orders_text');

    $meta
      .removeClass('content_block-orders_text')
      .addClass('content_block-orders_text-error')
      .html(
        '<p class="content_block-orders_error-text">' + errorText + '</p>' +
        '<div class="content_block-orders_selected">' +
          '<span class="orders_selected-text">Выбрано:</span>' +
          '<span class="orders_selected-value">' + count + '</span>' +
        '</div>'
      );
    $card.find('.content_block-orders_videos').remove();
    $btn.html(
      '<span class="content_block-orders_btn-label">Повторить</span>' +
      '<span class="material-symbols-outlined content_block-orders_btn-icon">refresh</span>'
    );
    $btn.off('click').on('click', function (ev) {
      ev.preventDefault();
      location.reload();
    });
  }
});

$(function () {
  const FULL_TEXT  = 'Купленные видео';
  const SHORT_TEXT = 'Купленные'; // как ты написал

  function updateProfileVideoLink() {
    const $link = $('.profile_nav-link-video');
    if (!$link.length) return;

    if ($(window).width() <= 720) {
      $link.text(SHORT_TEXT);
    } else {
      $link.text(FULL_TEXT);
    }
  }

  updateProfileVideoLink();

  $(window).on('resize', updateProfileVideoLink);
});





