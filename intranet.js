(function () {
  // 1. Verificar si existe una sesión activa; si no existe, regresar al Login
  const saved = localStorage.getItem('amazon_blog_student');
  if (!saved) {
    window.location.href = 'index.html';
    return;
  }
  const student = JSON.parse(saved);

  // Función para notificaciones flotantes
  function toast(msg) {
    const el = document.getElementById('toast');
    document.getElementById('toast-msg').textContent = msg;
    el.classList.remove('hidden');
    el.classList.add('flex');
    clearTimeout(el._t);
    el._t = setTimeout(() => {
      el.classList.add('hidden');
      el.classList.remove('flex');
    }, 3000);
  }

  // 2. NAVEGACIÓN TIPO SPA (Oculta todas las secciones y muestra solo la elegida)
  const TAB_INFO = {
    gestion: ['1. Gestión Estudiantil', 'Consulta tus notas, créditos aprobados y cargos pendientes en tu cuenta.'],
    aula: ['2. Aula Virtual (Google Meet y Zoom)', 'Conéctate directamente a tus clases en vivo con tus docentes.'],
    pagos: ['3. Control de Pagos (Formato Excel)', 'Registro visual tipo hoja de cálculo y descarga directa en CSV/Excel.'],
    actividades: ['4. Actividades y Archivos', 'Repositorio directo de documentos enviados por la facultad y docentes.']
  };

  window.openTab = function (key) {
    // Ocultar todas las vistas
    document.querySelectorAll('.tab-panel').forEach(panel => panel.classList.add('hidden'));
    // Mostrar únicamente la vista seleccionada
    document.getElementById(`tab-${key}`).classList.remove('hidden');

    // Resaltar el botón activo del menú
    document.querySelectorAll('.menu-btn').forEach(btn => {
      const active = btn.dataset.tab === key;
      btn.classList.toggle('bg-selva-600', active);
      btn.classList.toggle('text-white', active);
      btn.classList.toggle('font-bold', active);
      btn.classList.toggle('shadow', active);
      btn.classList.toggle('text-selva-100', !active);
      btn.classList.toggle('font-medium', !active);
    });

    // Actualizar título de cabecera
    const [titulo, descripcion] = TAB_INFO[key];
    document.getElementById('header-title').textContent = titulo;
    document.getElementById('header-desc').textContent = descripcion;

    // Cerrar menú móvil si estaba abierto
    document.getElementById('sidebar').classList.add('-translate-x-full');
    document.getElementById('backdrop').classList.add('hidden');
  };

  document.querySelectorAll('.menu-btn').forEach(btn => {
    btn.addEventListener('click', () => openTab(btn.dataset.tab));
  });

  // 3. Renderizar datos del estudiante y secciones
  function renderAll() {
    const initials = student.fullName.trim().split(/\s+/).slice(0, 2).map(w => w[0]?.toUpperCase() || '').join('') || 'AB';
    document.getElementById('st-avatar').textContent = initials;
    document.getElementById('st-display-name').textContent = student.fullName;
    document.getElementById('st-display-code').textContent = `Cód: ${student.code}`;
    document.getElementById('st-display-career').textContent = student.career;

    const courses = COURSES_BY_CAREER[student.career] || COURSES_BY_CAREER['Ingeniería Civil'];

    // Notas y promedios
    let weighted = 0, creds = 0;
    courses.forEach(c => {
      const avg = Math.round((c.u1 + c.u2) / 2);
      weighted += avg * c.credits;
      creds += c.credits;
    });
    document.getElementById('kpi-avg').textContent = (weighted / creds).toFixed(2);

    document.getElementById('gestion-grades-body').innerHTML = courses.map(c => {
      const avg = Math.round((c.u1 + c.u2) / 2);
      const ok = avg >= 11;
      return `
        <tr class="hover:bg-selva-50/50">
          <td class="py-3 px-4 font-mono text-xs font-bold text-selva-800">${c.code}</td>
          <td class="py-3 px-4 font-bold text-slate-800">${c.name}</td>
          <td class="py-3 px-4 text-center font-semibold">${c.credits}</td>
          <td class="py-3 px-4 text-center">${c.u1}</td>
          <td class="py-3 px-4 text-center">${c.u2}</td>
          <td class="py-3 px-4 text-center font-extrabold text-selva-900">${avg}</td>
          <td class="py-3 px-4 text-center">
            <span class="px-2.5 py-1 rounded-full text-xs font-bold ${ok ? 'bg-emerald-100 text-emerald-800' : 'bg-red-100 text-red-700'}">
              ${ok ? 'Aprobado' : 'Desaprobado'}
            </span>
          </td>
        </tr>
      `;
    }).join('');

    // Pagos pendientes
    const pending = excelPayments.filter(p => p.status === 'Pendiente');
    const debtTotal = pending.reduce((sum, item) => sum + Number(item.amount), 0);
    document.getElementById('kpi-debt').textContent = `S/ ${debtTotal.toFixed(2)}`;

    document.getElementById('gestion-pending-list').innerHTML = pending.length === 0
      ? `<div class="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-xs font-bold text-emerald-800">✓ No tienes deudas pendientes.</div>`
      : pending.map(p => `
          <div class="p-4 rounded-2xl bg-amber-50/70 border border-amber-200 flex items-center justify-between gap-2">
            <div>
              <span class="text-[11px] font-bold uppercase text-amber-800">${p.concept} · Vence ${p.date}</span>
              <p class="font-bold text-sm text-slate-900">${p.detail}</p>
            </div>
            <button type="button" onclick="markPaid('${p.op}')" class="px-3.5 py-2 rounded-xl bg-selva-800 hover:bg-selva-900 text-white text-xs font-bold cursor-pointer">
              Pagar S/ ${Number(p.amount).toFixed(2)}
            </button>
          </div>
        `).join('');

    // Aula virtual
    document.getElementById('virtual-classes-list').innerHTML = courses.map(c => `
      <div class="p-4 rounded-2xl bg-selva-50/70 border border-selva-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <span class="text-[11px] font-bold text-selva-700">${c.code} · ${c.schedule}</span>
          <p class="font-bold text-sm text-selva-950">${c.name}</p>
          <p class="text-xs text-slate-500">Docente: ${c.teacher}</p>
        </div>
        <div class="flex gap-2">
          <a href="${c.meet}" target="_blank" rel="noopener noreferrer" class="px-3 py-2 rounded-xl bg-emerald-600 text-white text-xs font-bold">Google Meet</a>
          <a href="${c.zoom}" target="_blank" rel="noopener noreferrer" class="px-3 py-2 rounded-xl bg-blue-600 text-white text-xs font-bold">Zoom</a>
        </div>
      </div>
    `).join('');

    renderExcelTable();
    renderFiles();
  }

  function renderExcelTable() {
    let totalPaid = 0, totalPending = 0;
    document.getElementById('excel-tbody').innerHTML = excelPayments.map((row, idx) => {
      if (row.status === 'Pagado') totalPaid += Number(row.amount);
      else totalPending += Number(row.amount);
      return `
        <tr class="hover:bg-emerald-50/40">
          <td class="py-2.5 px-3 border-r border-slate-200 bg-slate-50 text-center font-bold">${idx + 1}</td>
          <td class="py-2.5 px-3 border-r border-slate-200 font-semibold">${row.op}</td>
          <td class="py-2.5 px-3 border-r border-slate-200 font-bold text-selva-900">${row.concept}</td>
          <td class="py-2.5 px-3 border-r border-slate-200">${row.detail}</td>
          <td class="py-2.5 px-3 border-r border-slate-200">${row.date}</td>
          <td class="py-2.5 px-3 border-r border-slate-200 text-right font-bold">S/ ${Number(row.amount).toFixed(2)}</td>
          <td class="py-2.5 px-3 border-r border-slate-200 text-center">
            <span class="px-2 py-0.5 rounded-full text-[11px] font-bold ${row.status === 'Pagado' ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'}">${row.status}</span>
          </td>
          <td class="py-2.5 px-3 text-center">
            ${row.status === 'Pendiente' ? `<button type="button" onclick="markPaid('${row.op}')" class="px-2.5 py-1 rounded-lg bg-selva-700 text-white text-[11px] font-bold cursor-pointer">Pagar</button>` : '✓'}
          </td>
        </tr>
      `;
    }).join('');

    document.getElementById('excel-tfoot').innerHTML = `
      <tr>
        <td colspan="5" class="py-3 px-4 text-right">PAGADO: S/ ${totalPaid.toFixed(2)} | PENDIENTE:</td>
        <td class="py-3 px-3 text-right text-amber-700">S/ ${totalPending.toFixed(2)}</td>
        <td colspan="2" class="py-3 px-3 text-center">TOTAL: S/ ${(totalPaid + totalPending).toFixed(2)}</td>
      </tr>
    `;
  }

  function renderFiles() {
    document.getElementById('files-grid').innerHTML = facultyFiles.map(f => `
      <div class="p-4 rounded-2xl bg-selva-50/70 border border-selva-200 space-y-2">
        <span class="px-2 py-0.5 rounded-md bg-selva-800 text-white text-[10px] font-bold">${f.origin}</span>
        <h4 class="font-bold text-sm text-selva-950">📄 ${f.title}</h4>
        <p class="text-xs text-slate-600">${f.course} · ${f.date}</p>
      </div>
    `).join('');
  }

  window.markPaid = function (opCode) {
    const item = excelPayments.find(p => p.op === opCode);
    if (item) {
      item.status = 'Pagado';
      renderAll();
      toast(`Pago ${opCode} registrado`);
    }
  };

  // Agregar fila al Excel
  document.getElementById('excel-add-form').addEventListener('submit', function (e) {
    e.preventDefault();
    const nextNum = String(excelPayments.length + 1).padStart(2, '0');
    excelPayments.push({
      op: `OP-2026-${nextNum}`,
      concept: document.getElementById('pay-type').value,
      detail: document.getElementById('pay-detail').value.trim(),
      date: new Date().toISOString().slice(0, 10),
      amount: parseFloat(document.getElementById('pay-amount').value),
      status: document.getElementById('pay-status').value
    });
    e.target.reset();
    renderAll();
    toast('Fila agregada a la tabla Excel');
  });

  // Exportar CSV para Excel
  document.getElementById('export-excel-btn').addEventListener('click', function () {
    const headers = ['Codigo', 'Concepto', 'Descripcion', 'Fecha', 'Monto', 'Estado'];
    const rows = excelPayments.map(r => [r.op, `"${r.concept}"`, `"${r.detail}"`, r.date, Number(r.amount).toFixed(2), r.status].join(','));
    const blob = new Blob(['\uFEFF' + [headers.join(','), ...rows].join('\n')], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = `Pagos_${student.code}.csv`;
    link.click();
    toast('Archivo Excel descargado');
  });

  // Subir archivo
  document.getElementById('upload-doc-form').addEventListener('submit', function (e) {
    e.preventDefault();
    const input = document.getElementById('doc-file-input');
    const fileObj = input.files && input.files[0];
    facultyFiles.unshift({
      title: fileObj ? fileObj.name : `${document.getElementById('doc-title').value.trim()}.pdf`,
      course: document.getElementById('doc-course').value.trim(),
      origin: document.getElementById('doc-origin').value,
      date: 'Subido ahora',
      size: '1 MB'
    });
    e.target.reset();
    renderFiles();
    toast('Archivo subido al repositorio');
  });

  // Cerrar sesión
  document.getElementById('logout-btn').addEventListener('click', function () {
    localStorage.removeItem('amazon_blog_student');
    window.location.href = 'index.html';
  });

  // Menú móvil
  document.getElementById('menu-toggle').addEventListener('click', () => {
    document.getElementById('sidebar').classList.remove('-translate-x-full');
    document.getElementById('backdrop').classList.remove('hidden');
  });
  document.getElementById('backdrop').addEventListener('click', () => {
    document.getElementById('sidebar').classList.add('-translate-x-full');
    document.getElementById('backdrop').classList.add('hidden');
  });

  renderAll();
})();