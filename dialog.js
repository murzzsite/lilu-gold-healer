(() => {
  const box = document.getElementById('dialog');
  const title = document.getElementById('format-title');
  const stage = document.getElementById('stage');
  const options = document.getElementById('options');
  const questions = [
    [title.textContent, ['Личная сессия', 'Пока знакомлюсь с форматами', 'Ретрит']],
    ['Как вам удобнее познакомиться с форматом?', ['Прочитать материал самостоятельно', 'Обсудить лично', 'Узнать о предстоящих встречах']],
    ['Что вы хотели бы сделать следующим шагом?', ['Открыть бесплатный гайд', 'Уточнить условия личной работы', 'Посмотреть форматы и цены']]
  ];
  const actions = [
    ['Открыть бесплатный гайд в PDF', './lilu-gold-healer.pdf'],
    ['Написать Лилу во ВКонтакте', 'https://vk.ru/lilu_gold_healer'],
    ['Посмотреть форматы и цены', '#meet']
  ];
  const answers = [];
  function button(label, fn, cls = '') {
    const b = document.createElement('button');
    b.type = 'button';
    b.textContent = label;
    b.className = cls;
    b.addEventListener('click', fn);
    options.append(b);
  }
  function show(move = true) {
    const step = answers.length;
    options.replaceChildren();
    if (step < 3) {
      stage.textContent = 'Лилу · Вопрос ' + (step + 1) + ' из 3';
      title.textContent = questions[step][0];
      questions[step][1].forEach((label, index) => {
        button(label, () => { answers.push(index); show(); });
      });
      if (step) button('← Назад', () => { answers.pop(); show(); }, 'back');
    } else {
      const [format, way, goal] = answers;
      stage.textContent = 'Лилу · Ваш выбор';
      title.textContent = ['Гайд «7 признаков, что выгорание глубже усталости»', 'Личная встреча с Лилу', 'Два формата встреч'][goal];
      const tip = document.createElement('p');
      tip.textContent = [
        'Личная сессия проходит в Екатеринбурге и стоит 18 000 ₽.',
        'Можно начать с бесплатного гайда. Встречу бронировать не нужно.',
        'Ретрит стоит 128 000 ₽. Место и условия участия можно уточнить у Лилу.'
      ][format] + ' ' + [
        'В конце гайда есть вопросы для самостоятельной проверки.',
        'В первом сообщении достаточно пары слов о том, что хотите обсудить.',
        'Если важны даты, укажите, в какой месяц вам удобно приехать.'
      ][way];
      options.append(tip);
      for (const i of new Set([goal, 0, 2, 1])) {
        const a = document.createElement('a');
        [a.textContent, a.href] = actions[i];
        if (i === goal) a.className = 'primary';
        options.append(a);
      }
      button('Пройти ещё раз', () => { answers.length = 0; show(); }, 'back');
    }
    if (move) {
      title.focus({preventScroll:true});
      box.scrollIntoView({block:'start'});
    }
  }
  show(false);
})();
