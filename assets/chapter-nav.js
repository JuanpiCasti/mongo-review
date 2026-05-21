(function () {
  const chapters = [
    ['documents-and-bson.html',        'Documents & BSON',               'Foundations'],
    ['schema-and-modeling.html',       'Schema design & modeling',       'Foundations'],
    ['crud-and-operators.html',        'CRUD & query operators',         'Foundations'],
    ['aggregation-pipeline.html',      'The aggregation pipeline',       'Querying'],
    ['lookup-and-joins.html',          '$lookup & joining collections',  'Querying'],
    ['array-updates.html',             'Array & embedded updates',       'Querying'],
    ['geo-and-text-search.html',       'Geospatial & text search',       'Querying'],
    ['indexes.html',                   'Index types',                    'Indexes'],
    ['compound-indexes-esr.html',      'Compound indexes & ESR',         'Indexes'],
    ['explain-and-planner.html',       'explain() & the planner',        'Indexes'],
    ['profiling.html',                 'Profiling & slow queries',       'Indexes'],
    ['transactions.html',              'Transactions',                   'Concurrency'],
    ['read-write-concerns.html',       'Read & write concerns',          'Concurrency'],
    ['schema-validation.html',         'Schema validation',              'Concurrency'],
    ['replica-sets-and-oplog.html',    'Replica sets & the oplog',       'Operations'],
    ['sharding.html',                  'Sharding',                       'Operations'],
    ['storage-and-change-streams.html','Storage & change streams',       'Operations'],
  ];

  const current = (location.pathname.split('/').pop() || 'index.html').toLowerCase();

  document.querySelectorAll('details.chapter-menu').forEach(function (details) {
    const heading = document.createElement('h2');
    heading.className = 'chapter-menu-heading';
    heading.innerHTML = 'MongoDB Study <span class="ornament">·</span> <em>Contents</em>';
    details.appendChild(heading);

    const closeBtn = document.createElement('button');
    closeBtn.type = 'button';
    closeBtn.className = 'chapter-menu-close';
    closeBtn.setAttribute('aria-label', 'Close contents');
    closeBtn.addEventListener('click', function (e) {
      e.stopPropagation();
      details.removeAttribute('open');
    });
    details.appendChild(closeBtn);

    const list = document.createElement('ul');
    let lastPart = null;
    chapters.forEach(function (entry) {
      const href = entry[0], title = entry[1], part = entry[2];
      if (part !== lastPart) {
        const head = document.createElement('li');
        head.className = 'chapter-menu-part';
        head.textContent = part;
        list.appendChild(head);
        lastPart = part;
      }
      const li = document.createElement('li');
      const a = document.createElement('a');
      a.href = href;
      a.textContent = title;
      if (href.toLowerCase() === current) {
        a.setAttribute('aria-current', 'page');
      }
      li.appendChild(a);
      list.appendChild(li);
    });
    details.appendChild(list);

    details.addEventListener('toggle', function () {
      const anyOpen = !!document.querySelector('details.chapter-menu[open]');
      document.body.classList.toggle('menu-open', anyOpen);
    });
  });

  document.addEventListener('click', function (e) {
    document.querySelectorAll('details.chapter-menu[open]').forEach(function (d) {
      if (!d.contains(e.target)) d.removeAttribute('open');
    });
  });

  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape') return;
    document.querySelectorAll('details.chapter-menu[open]').forEach(function (d) {
      d.removeAttribute('open');
      const summary = d.querySelector(':scope > summary');
      if (summary) summary.focus();
    });
  });
})();
