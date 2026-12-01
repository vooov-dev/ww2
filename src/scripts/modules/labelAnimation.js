export default function labelAnimation() {
  const inputWrappers = document.querySelectorAll('.auth-form__input-wrapper');

  inputWrappers.forEach((wrapper) => {
    const input = wrapper.querySelector('.auth-form__input-target');
    if (!input) throw new Error('input not found into wrapper');

    // обычные обработчики
    const onInput = () => checkInput(input, wrapper);
    input.addEventListener('input', onInput);
    input.addEventListener('change', onInput);

    // animationstart для :-webkit-autofill (Chrome / Edge / Safari)
    input.addEventListener('animationstart', (event) => {
      if (event.animationName === 'onAutoFillStart') {
        console.log('animationstart')
        wrapper.classList.add('active');
      }
    });

    // немедленная проверка + несколько отложенных проверок (покрывает асинхронное автозаполнение)
    checkInput(input, wrapper);
    requestAnimationFrame(() => checkInput(input, wrapper));
    [50, 200, 500, 1000].forEach(t => setTimeout(() => checkInput(input, wrapper), t));

    // проверка псевдо-класса (если поддерживается)
    setTimeout(() => {
      if (isAutofilled(input)) wrapper.classList.add('active');
    }, 120);

    // короткий poll — надёжно ловит случаи, когда браузер заполняет поле позже (например, при restore / bfcache)
    startPollForValue(input, wrapper);
  });

  // --- helpers ---
  function isAutofilled(input) {
    try {
      // :-webkit-autofill - для Blink/WebKit
      // :-internal-autofill-selected - иногда встречается в Blink внутри (защитный чек)
      return (
        (typeof input.matches === 'function' &&
          (input.matches(':-webkit-autofill') || input.matches(':-internal-autofill-selected'))) ||
        false
      );
    } catch (e) {
      return false;
    }
  }

  function startPollForValue(input, wrapper) {
    let tries = 0;
    const intervalMs = 120;
    const maxTries = 20; // проверяем ~2.4s максимум
    const id = setInterval(() => {
      tries++;
      if (input.value && input.value.length > 0) {
        wrapper.classList.add('active');
        clearInterval(id);
      } else if (isAutofilled(input)) {
        wrapper.classList.add('active');
        clearInterval(id);
      } else if (tries >= maxTries) {
        clearInterval(id);
      }
    }, intervalMs);

    // возвращаем id — если нужно, можно остановить polling извне
    return id;
  }

  function checkInput(input, wrapper) {
    if (input.value.length !== 0 || input.selected || isAutofilled(input)) {
      console.log('active')
      wrapper.classList.add('active');
    } else {
      wrapper.classList.remove('active');
    }
  }
}
