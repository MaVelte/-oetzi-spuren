function showMetalExcursion() {
  const returnLink = '<a class="btn secondary" href="#akte-B" data-case-tab="2">Zurück zu unserer Beilakte</a>';
  main.innerHTML = `<section class="metal-excursion">
    <p class="eyebrow">Zusatzaufgabe · 2–3 Minuten</p>
    <h1>Was kam nach Ötzis Kupferbeil?</h1>
    <div class="metal-timeline" aria-label="Von der Kupferzeit zur Bronzezeit">
      <section class="metal-era">
        <h2>Kupferzeit</h2><p class="metal-date">Ötzi im Alpenraum · um 3300 v. Chr.</p>
        <details class="metal-axe" open>
          <summary><img src="assets/axe.jpg" alt="Ötzis Beil mit Holzstiel und Kupferklinge">
            <span>Ötzis Beil erkunden</span></summary>
          <p>Zu Ötzis Zeit arbeiteten Menschen mit Werkzeugen aus Stein und aus Kupfer.</p>
        </details>
        <p class="caption">Fundfoto · Südtiroler Archäologiemuseum / H. Wisthaler</p>
      </section>
      <section class="metal-era">
        <h2>Bronzezeit</h2><p class="metal-date">Beginn in Mitteleuropa · um 2200 v. Chr.</p>
        <figure class="metal-sickle"><img src="assets/bronzesichel.svg" alt="Gezeichnete Sichel mit gebogener Klinge und Holzgriff">
          <figcaption class="caption">Bronzesichel · vereinfachte Zeichnung</figcaption></figure>
      </section>
    </div>
    <fieldset class="metal-quiz"><legend>Wofür nutzten Menschen die Sichel?</legend>
      <div class="metal-options">
        <button type="button" data-use="holz" aria-pressed="false"><span aria-hidden="true">🪵</span>Holz fällen</button>
        <button type="button" data-use="ernte" aria-pressed="false"><span aria-hidden="true">🌾</span>Getreide ernten</button>
        <button type="button" data-use="stoff" aria-pressed="false"><span aria-hidden="true">🪡</span>Stoff nähen</button>
      </div>
      <p class="metal-feedback" role="status"></p>
    </fieldset>
    <section class="metal-reveal">
      <h2>Warum Bronze?</h2>
      <p class="metal-formula" aria-label="Kupfer und Zinn ergeben Bronze"><span>Kupfer</span> + <span>Zinn</span> = <strong>Bronze</strong></p>
      <p>Ötzis Beilklinge war aus Kupfer. Später mischten Menschen Kupfer mit etwas Zinn. So entstand Bronze. Sie war härter als reines Kupfer. Eine Sichel aus Bronze konnte deshalb länger scharf bleiben.</p>
      <h3>Besprecht zu zweit</h3><p>Ihr arbeitet den ganzen Vormittag mit der Sichel. Was bringt euch eine Klinge, die länger scharf bleibt?</p><p>Was kannten die Menschen schon aus der Jungsteinzeit? Was war an der Bronzesichel neu?</p>
    </section>
    <div class="endbar">${returnLink}</div></section>`;

  const quiz = main.querySelector('.metal-quiz');
  const feedback = quiz.querySelector('[role="status"]');
  const hints = {
    holz: 'Zum Fällen eines Baums eignet sich ein Beil. Wofür passt die gebogene Klinge der Sichel?',
    ernte: 'Ja! Mit der gebogenen Klinge schnitten Menschen Getreidehalme ab.',
    stoff: 'Zum Nähen braucht man eine Nadel. Was konnte man mit der Sichel schneiden?'
  };
  quiz.addEventListener('click', event => {
    const choice = event.target.closest('button[data-use]');
    if (!choice) return;
    for (const option of quiz.querySelectorAll('button')) {
      option.setAttribute('aria-pressed', String(option === choice));
    }
    feedback.textContent = hints[choice.dataset.use];
  });
}
