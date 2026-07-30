document.addEventListener('DOMContentLoaded', () => {

    const deviceIconsMap = {
        'Laptop': '💻',
        'Smartphone': '📱',
        'Tablet': '📲',
        'Desktop': '🖥️',
        'Otro': '🔧'
    };

    // ==========================================
    // 1. FECHA DINÁMICA DEL DASHBOARD
    // ==========================================
    const dateElement = document.getElementById('current-date');
    if (dateElement) {
        const now = new Date();
        const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
        dateElement.textContent = now.toLocaleDateString('es-ES', options);
    }

    // ==========================================
    // 2. AUTENTICACIÓN
    // ==========================================
    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
        loginForm.addEventListener('submit', (e) => {
            e.preventDefault();
            window.location.href = 'dashboard.html';
        });
    }

    const registerForm = document.getElementById('registerForm');
    if (registerForm) {
        registerForm.addEventListener('submit', (e) => {
            e.preventDefault();
            window.location.href = 'dashboard.html';
        });
    }

    // ==========================================
    // 3. REGISTRO DE CLIENTE
    // ==========================================
    const inputFullName = document.getElementById('inputFullName');
    if (inputFullName) {
        const inputPhone = document.getElementById('inputPhone');
        const inputEmail = document.getElementById('inputEmail');
        const inputAddress = document.getElementById('inputAddress');
        const inputBrand = document.getElementById('inputBrand');
        const inputModel = document.getElementById('inputModel');
        const inputSerial = document.getElementById('inputSerial');
        const inputCondition = document.getElementById('inputCondition');
        const deviceBtns = document.querySelectorAll('.device-btn');

        const previewAvatar = document.getElementById('previewAvatar');
        const previewName = document.getElementById('previewName');
        const previewEmail = document.getElementById('previewEmail');
        const previewPhone = document.getElementById('previewPhone');
        const previewAddress = document.getElementById('previewAddress');
        const previewDate = document.getElementById('previewDate');
        const previewDeviceIcon = document.getElementById('previewDeviceIcon');
        const previewDeviceTitle = document.getElementById('previewDeviceTitle');
        const previewDeviceTypeTag = document.getElementById('previewDeviceTypeTag');
        const previewDeviceType = document.getElementById('previewDeviceType');
        const previewSerial = document.getElementById('previewSerial');
        const previewCondition = document.getElementById('previewCondition');

        const today = new Date();
        const monthNames = ["ene", "feb", "mar", "abr", "may", "jun", "jul", "ago", "sep", "oct", "nov", "dic"];
        if (previewDate) {
            previewDate.textContent = `${today.getDate()} ${monthNames[today.getMonth()]} ${today.getFullYear()}`;
        }

        let selectedDeviceType = "Laptop";
        let selectedDeviceIcon = "💻";

        function updateAvatar(name) {
            if (!name.trim()) return "--";
            const parts = name.trim().split(' ');
            return parts.length >= 2 ? (parts[0][0] + parts[1][0]).toUpperCase() : name.slice(0, 2).toUpperCase();
        }

        function updatePreview() {
            const nameVal = inputFullName.value.trim();
            const phoneVal = inputPhone ? inputPhone.value.trim() : '';
            const emailVal = inputEmail ? inputEmail.value.trim() : '';
            const addressVal = inputAddress ? inputAddress.value.trim() : '';
            const brandVal = inputBrand ? inputBrand.value.trim() : '';
            const modelVal = inputModel ? inputModel.value.trim() : '';
            const serialVal = inputSerial ? inputSerial.value.trim() : '';
            const conditionVal = inputCondition ? inputCondition.value.trim() : '';

            if (previewName) previewName.textContent = nameVal || "Nombre del Cliente";
            if (previewAvatar) previewAvatar.textContent = updateAvatar(nameVal);
            if (previewPhone) previewPhone.textContent = phoneVal || "--";
            if (previewEmail) previewEmail.textContent = emailVal || "correo@ejemplo.com";
            if (previewAddress) previewAddress.textContent = addressVal ? `📍 ${addressVal}` : "📍 Sin dirección registrada";

            if (previewDeviceIcon) previewDeviceIcon.textContent = selectedDeviceIcon;
            if (previewDeviceTypeTag) previewDeviceTypeTag.textContent = selectedDeviceType;
            if (previewDeviceType) previewDeviceType.textContent = selectedDeviceType;

            if (previewDeviceTitle) {
                previewDeviceTitle.textContent = (brandVal || modelVal) ? `${brandVal} ${modelVal}`.trim() : "Equipo sin especificar";
            }

            if (previewSerial) previewSerial.textContent = serialVal || "SN-XXXXXXXX";
            if (previewCondition) previewCondition.textContent = conditionVal || "Sin notas de condición";

            let keyFieldsCount = 0;
            if (nameVal) keyFieldsCount++;
            if (phoneVal) keyFieldsCount++;
            if (brandVal) keyFieldsCount++;
            if (modelVal) keyFieldsCount++;

            const keyFieldsText = document.getElementById('keyFieldsText');
            const keyDots = document.querySelector('.status-dots');
            
            if (keyFieldsText) keyFieldsText.textContent = `${keyFieldsCount} / 4 campos clave`;
            if (keyDots) {
                let dotsHTML = '';
                for (let i = 0; i < 4; i++) dotsHTML += i < keyFieldsCount ? '🟢 ' : '⚪ ';
                keyDots.textContent = dotsHTML.trim();
            }

            const percentage = (keyFieldsCount / 4) * 100;
            const progressFill = document.getElementById('progressFill');
            const progressText = document.getElementById('progressText');

            if (progressFill) progressFill.style.width = `${percentage}%`;
            if (progressText) progressText.textContent = `${percentage}% completado`;
        }

        [inputFullName, inputPhone, inputEmail, inputAddress, inputBrand, inputModel, inputSerial, inputCondition].forEach(input => {
            if (input) input.addEventListener('input', updatePreview);
        });

        deviceBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                deviceBtns.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                selectedDeviceType = btn.getAttribute('data-type');
                selectedDeviceIcon = btn.getAttribute('data-icon');
                updatePreview();
            });
        });

        const btnSaveProfile = document.getElementById('btnSaveProfile');
        if (btnSaveProfile) {
            btnSaveProfile.addEventListener('click', () => {
                const clientData = {
                    name: inputFullName.value.trim() || "C",
                    phone: inputPhone ? inputPhone.value.trim() : "--",
                    email: inputEmail ? inputEmail.value.trim() : "--",
                    address: inputAddress ? inputAddress.value.trim() : "--",
                    brand: inputBrand ? inputBrand.value.trim() : "",
                    model: inputModel ? inputModel.value.trim() : "",
                    serial: inputSerial ? inputSerial.value.trim() : "",
                    deviceType: selectedDeviceType,
                    deviceIcon: selectedDeviceIcon,
                    devices: []
                };

                const initialTitle = (clientData.brand || clientData.model) 
                    ? `${clientData.brand} ${clientData.model}`.trim() 
                    : "Equipo sin especificar";

                clientData.devices.push({
                    title: initialTitle,
                    type: clientData.deviceType,
                    icon: clientData.deviceIcon,
                    serial: clientData.serial || ".",
                    color: "--",
                    condition: inputCondition ? inputCondition.value.trim() : "Sin notas de condición"
                });

                localStorage.setItem('tempClientData', JSON.stringify(clientData));
                window.location.href = 'cliente-detalle.html';
            });
        }
    }

    // ==========================================
    // 4. EXPEDIENTE DE CLIENTE Y MODAL
    // ==========================================
    const detailName = document.getElementById('detailName');
    if (detailName) {
        let clientData = JSON.parse(localStorage.getItem('tempClientData')) || {
            name: "C", phone: "--", email: "--", address: "--", devices: []
        };

        detailName.textContent = clientData.name;
        if(document.getElementById('detailAvatar')) document.getElementById('detailAvatar').textContent = clientData.name.charAt(0).toUpperCase();
        if(document.getElementById('detailPhone')) document.getElementById('detailPhone').textContent = clientData.phone;
        if(document.getElementById('detailEmail')) document.getElementById('detailEmail').textContent = clientData.email;
        if(document.getElementById('detailAddress')) document.getElementById('detailAddress').textContent = clientData.address;

        const equipmentsList = document.getElementById('equipmentsList');

        function renderDevicesList() {
            if (!equipmentsList) return;
            equipmentsList.innerHTML = '';
            
            const countEl = document.getElementById('detailEquipmentsCount');
            if (countEl) countEl.textContent = clientData.devices.length;

            clientData.devices.forEach((dev, index) => {
                const item = document.createElement('div');
                item.className = 'equipment-row-item';
                item.style.marginBottom = '12px';

                item.innerHTML = `
                    <div class="equipment-info-left">
                        <div class="equipment-icon-box">${dev.icon}</div>
                        <div>
                            <div class="equipment-title-tags">
                                <h4>${dev.title}</h4>
                                <span class="preview-device-tag">${dev.type}</span>
                            </div>
                            <span class="equipment-serial">SN: ${dev.serial || '.'}</span>
                        </div>
                    </div>
                    <div style="display: flex; align-items: center; gap: 16px;">
                        <span class="history-tickets-count">0 tickets históricos</span>
                        <a href="dispositivo-detalle.html" class="btn-view-detail" data-index="${index}">Ver detalle →</a>
                    </div>
                `;
                equipmentsList.appendChild(item);
            });

            document.querySelectorAll('.btn-view-detail').forEach(btn => {
                btn.addEventListener('click', (e) => {
                    const idx = e.target.getAttribute('data-index');
                    localStorage.setItem('selectedDeviceIndex', idx);
                });
            });
        }

        renderDevicesList();

        const modal = document.getElementById('modalRegisterDevice');
        const btnOpenModal = document.querySelector('.card-header-flex .btn-primary-action');
        const btnCloseModal = document.getElementById('btnCloseModal');
        const btnCancelModal = document.getElementById('btnCancelModal');
        const formNewDevice = document.getElementById('formNewDevice');

        if (btnOpenModal && modal) btnOpenModal.addEventListener('click', () => modal.classList.add('active'));
        [btnCloseModal, btnCancelModal].forEach(btn => {
            if (btn) btn.addEventListener('click', () => modal.classList.remove('active'));
        });

        if (formNewDevice) {
            formNewDevice.addEventListener('submit', (e) => {
                e.preventDefault();
                const brand = document.getElementById('modalBrand').value.trim();
                const model = document.getElementById('modalModel').value.trim();
                const type = document.getElementById('modalDeviceType').value;

                const newDev = {
                    title: `${brand} ${model}`.trim(),
                    type: type,
                    icon: deviceIconsMap[type] || '💻',
                    serial: document.getElementById('modalSerial').value.trim() || '.',
                    color: document.getElementById('modalColor').value.trim() || '--',
                    condition: document.getElementById('modalCondition').value.trim() || 'Sin notas de condición'
                };

                clientData.devices.push(newDev);
                localStorage.setItem('tempClientData', JSON.stringify(clientData));
                renderDevicesList();
                modal.classList.remove('active');
                formNewDevice.reset();
            });
        }
    }

    // ==========================================
    // 5. DETALLE DEL DISPOSITIVO
    // ==========================================
    const deviceDetailTitle = document.getElementById('deviceDetailTitle');
    if (deviceDetailTitle) {
        const clientData = JSON.parse(localStorage.getItem('tempClientData'));
        const selectedIdx = localStorage.getItem('selectedDeviceIndex') || 0;

        if (clientData && clientData.devices && clientData.devices[selectedIdx]) {
            const dev = clientData.devices[selectedIdx];
            deviceDetailTitle.textContent = dev.title;
            if(document.getElementById('deviceDetailTag')) document.getElementById('deviceDetailTag').textContent = dev.type;
            if(document.getElementById('deviceDetailIcon')) document.getElementById('deviceDetailIcon').textContent = dev.icon;
            if(document.getElementById('deviceDetailSerial')) document.getElementById('deviceDetailSerial').textContent = dev.serial || '--';
            if(document.getElementById('deviceDetailColor')) document.getElementById('deviceDetailColor').textContent = dev.color || '--';
            if(document.getElementById('deviceDetailCondition')) document.getElementById('deviceDetailCondition').textContent = dev.condition || 'Sin notas registradas';
            if(document.getElementById('deviceDetailOwner')) document.getElementById('deviceDetailOwner').textContent = clientData.name || 'C';
        }
    }

    // ==========================================
    // 6. FORMULARIO NUEVO TICKET
    // ==========================================
    const formNewTicket = document.getElementById('formNewTicket');
    if (formNewTicket) {
        let selectedDevice = { model: "Equipo sin especificar", serial: "SN-000" };
        let selectedPriority = "Media";

        const clientInput = document.getElementById('ticketClientName');
        const deviceSelectionContainer = document.getElementById('deviceSelectionContainer');
        const deviceListContainer = document.getElementById('deviceListContainer');

        if (clientInput) {
            clientInput.addEventListener('input', () => {
                const val = clientInput.value.trim();
                if (val.length > 0) {
                    if (deviceSelectionContainer) deviceSelectionContainer.style.display = 'block';

                    const clientData = JSON.parse(localStorage.getItem('tempClientData'));
                    let devicesToRender = (clientData && clientData.devices && clientData.devices.length > 0)
                        ? clientData.devices
                        : [
                            { title: "HP Pavilion 15-eh2010la", serial: "HP15-2024-001", icon: "💻" },
                            { title: "Apple iPhone 14", serial: "APL14-2024-002", icon: "📱" }
                          ];

                    if (deviceListContainer) {
                        deviceListContainer.innerHTML = '';
                        devicesToRender.forEach((dev, index) => {
                            const card = document.createElement('div');
                            card.className = `device-select-card ${index === 0 ? 'active' : ''}`;
                            card.setAttribute('data-model', dev.title || dev.model);
                            card.setAttribute('data-serial', dev.serial || 'SN-000');

                            if (index === 0) {
                                selectedDevice.model = dev.title || dev.model;
                                selectedDevice.serial = dev.serial || 'SN-000';
                            }

                            card.innerHTML = `
                                <span class="device-card-icon">${dev.icon || '💻'}</span>
                                <div>
                                    <strong>${dev.title || dev.model}</strong>
                                    <span class="device-card-serial">SN: ${dev.serial || 'SN-000'}</span>
                                </div>
                            `;

                            card.addEventListener('click', () => {
                                document.querySelectorAll('.device-select-card').forEach(c => c.classList.remove('active'));
                                card.classList.add('active');
                                selectedDevice.model = card.getAttribute('data-model');
                                selectedDevice.serial = card.getAttribute('data-serial');
                            });

                            deviceListContainer.appendChild(card);
                        });
                    }
                } else {
                    if (deviceSelectionContainer) deviceSelectionContainer.style.display = 'none';
                }
            });
        }

        document.querySelectorAll('.btn-priority-opt').forEach(btn => {
            btn.addEventListener('click', () => {
                document.querySelectorAll('.btn-priority-opt').forEach(b => {
                    b.classList.remove('active-priority', 'active-media', 'active-baja');
                });
                
                selectedPriority = btn.getAttribute('data-priority');
                if (selectedPriority === 'Alta') btn.classList.add('active-priority');
                else if (selectedPriority === 'Media') btn.classList.add('active-media');
                else if (selectedPriority === 'Baja') btn.classList.add('active-baja');
            });
        });

        formNewTicket.addEventListener('submit', (e) => {
            e.preventDefault();
            const clientNameInput = document.getElementById('ticketClientName');
            const problemInput = document.getElementById('ticketProblem');
            const techSelect = document.getElementById('ticketTech');
            const costInput = document.getElementById('ticketLaborCost');

            const clientName = clientNameInput ? clientNameInput.value.trim() : "Cliente Genérico";
            const problem = problemInput ? problemInput.value.trim() : "Sin descripción";
            const tech = (techSelect && techSelect.value) ? techSelect.value : "Sin Asignar";
            const cost = costInput && costInput.value ? parseFloat(costInput.value) : 0;

            let ticketsList = JSON.parse(localStorage.getItem('ticketsList')) || [];
            const nextFolioNumber = 1100 + ticketsList.length + 1;
            const newFolio = `FOLIO-${nextFolioNumber}`;

            const newTicket = {
                id: Date.now(),
                folio: newFolio,
                client: clientName || "Cliente Genérico",
                device: selectedDevice.model,
                serial: selectedDevice.serial,
                status: "Ingresado",
                priority: selectedPriority,
                tech: tech.includes('—') ? tech.split('—')[0].trim() : tech,
                techFull: tech,
                date: "30 jul 2026",
                dateTime: "30 jul 2026, 03:11 p.m.",
                laborCost: cost,
                problem: problem,
                interventions: []
            };

            ticketsList.unshift(newTicket);
            localStorage.setItem('ticketsList', JSON.stringify(ticketsList));
            localStorage.setItem('tempTicketData', JSON.stringify(newTicket));

            window.location.href = 'tickets.html';
        });
    }

    // ==========================================
    // 7. TABLA DE TICKETS Y FILTRADO REAL
    // ==========================================
    const statusPillBar = document.querySelector('.status-pills-bar');
    if (statusPillBar) {
        let ticketsList = JSON.parse(localStorage.getItem('ticketsList')) || [];
        let activeStatusFilter = null;
        let activePriorityFilter = "todos";

        function updateCounters() {
            const total = ticketsList.length;
            const headerTotal = document.getElementById('totalTicketsHeader');
            const resCount = document.getElementById('resultsCount');
            
            if (headerTotal) headerTotal.textContent = `${total} tickets totales`;
            if (resCount) resCount.textContent = `${total} tickets`;

            const counts = { 'Ingresado': 0, 'En Diagnóstico': 0, 'En Reparación': 0, 'Listo': 0, 'Entregado': 0 };
            ticketsList.forEach(t => { if (counts[t.status] !== undefined) counts[t.status]++; });

            if (document.getElementById('countIngresado')) document.getElementById('countIngresado').textContent = counts['Ingresado'];
            if (document.getElementById('countDiagnostico')) document.getElementById('countDiagnostico').textContent = counts['En Diagnóstico'];
            if (document.getElementById('countReparacion')) document.getElementById('countReparacion').textContent = counts['En Reparación'];
            if (document.getElementById('countListo')) document.getElementById('countListo').textContent = counts['Listo'];
            if (document.getElementById('countEntregado')) document.getElementById('countEntregado').textContent = counts['Entregado'];
        }

        function renderTicketsTable() {
            updateCounters();
            const tableTicketsBody = document.querySelector('body.dashboard-body table tbody');
            if (!tableTicketsBody) return;

            let filtered = ticketsList.filter(t => {
                const matchStatus = activeStatusFilter ? t.status === activeStatusFilter : true;
                const matchPriority = activePriorityFilter !== "todos" ? t.priority.toLowerCase() === activePriorityFilter.toLowerCase() : true;
                return matchStatus && matchPriority;
            });

            if (filtered.length === 0) {
                tableTicketsBody.innerHTML = `
                    <tr>
                        <td colspan="8" class="empty-table-msg">No hay tickets registrados en la cola de trabajo.</td>
                    </tr>
                `;
                return;
            }

            tableTicketsBody.innerHTML = '';
            filtered.forEach(ticket => {
                const tr = document.createElement('tr');
                const priorityClass = ticket.priority.toLowerCase() === 'alta' ? 'priority-alta' : 
                                     ticket.priority.toLowerCase() === 'media' ? 'priority-media' : 'priority-baja';

                const statusClass = ticket.status === 'Ingresado' ? 'status-ingresado' :
                                    ticket.status === 'En Diagnóstico' ? 'status-diagnostico' :
                                    ticket.status === 'En Reparación' ? 'status-reparacion' :
                                    ticket.status === 'Listo' ? 'status-listo' : 'status-entregado';

                tr.innerHTML = `
                    <td><span class="badge-folio-dark" style="font-size:0.75rem;">${ticket.folio}</span></td>
                    <td><strong>${ticket.client}</strong></td>
                    <td>
                        <div><strong>${ticket.device}</strong></div>
                        <div style="font-size:0.75rem; color:#94A3B8;">${ticket.serial}</div>
                    </td>
                    <td><span class="badge-status ${statusClass}">● ${ticket.status}</span></td>
                    <td><span class="badge-priority ${priorityClass}">${ticket.priority}</span></td>
                    <td>
                        <span style="background:#F1F5F9; padding:4px 8px; border-radius:12px; font-weight:600; font-size:0.75rem; margin-right:4px;">LV</span>
                        ${ticket.tech}
                    </td>
                    <td>${ticket.date}</td>
                    <td style="font-weight:600;">$${parseFloat(ticket.laborCost).toFixed(2)}</td>
                    <td>
                        <a href="ticket-detalle.html" class="btn-view-ticket-eye" data-folio="${ticket.folio}">👁️ Ver</a>
                    </td>
                </tr>
                `;
                tableTicketsBody.appendChild(tr);
            });

            document.querySelectorAll('.btn-view-ticket-eye').forEach(btn => {
                btn.addEventListener('click', (e) => {
                    const folio = e.target.getAttribute('data-folio');
                    const found = ticketsList.find(t => t.folio === folio);
                    if (found) localStorage.setItem('tempTicketData', JSON.stringify(found));
                });
            });
        }

        document.querySelectorAll('.status-pill').forEach(pill => {
            pill.addEventListener('click', () => {
                const selectedStatus = pill.getAttribute('data-status');
                if (activeStatusFilter === selectedStatus) {
                    activeStatusFilter = null;
                    pill.classList.remove('active-pill');
                } else {
                    document.querySelectorAll('.status-pill').forEach(p => p.classList.remove('active-pill'));
                    pill.classList.add('active-pill');
                    activeStatusFilter = selectedStatus;
                }
                renderTicketsTable();
            });
        });

        const priorityFilterSelect = document.getElementById('priorityFilter');
        if (priorityFilterSelect) {
            priorityFilterSelect.addEventListener('change', (e) => {
                activePriorityFilter = e.target.value;
                renderTicketsTable();
            });
        }

        renderTicketsTable();
    }

    // ==========================================
    // 8. VISTA DETALLE DE TICKET
    // ==========================================
    const ticketFolioBadge = document.getElementById('ticketFolioBadge');
    if (ticketFolioBadge) {
        let currentTicket = JSON.parse(localStorage.getItem('tempTicketData')) || {
            folio: "FOLIO-1103", client: "María González", device: "HP Pavilion 15-eh2010la",
            serial: "HP15-2024-001", status: "Ingresado", priority: "Alta",
            techFull: "Luis Vega — Hardware & Componentes", dateTime: "30 jul 2026, 03:11 p.m.",
            laborCost: 100, problem: "Daño", interventions: []
        };

        if (!currentTicket.interventions) currentTicket.interventions = [];

        function renderTicketHeader() {
            ticketFolioBadge.textContent = currentTicket.folio;
            if(document.getElementById('ticketClientNameView')) document.getElementById('ticketClientNameView').textContent = currentTicket.client;
            if(document.getElementById('ticketDeviceNameView')) document.getElementById('ticketDeviceNameView').textContent = currentTicket.device;
            if(document.getElementById('ticketDeviceSerialView')) document.getElementById('ticketDeviceSerialView').textContent = currentTicket.serial;
            if(document.getElementById('ticketTechView')) document.getElementById('ticketTechView').textContent = `👤 ${currentTicket.techFull}`;
            if(document.getElementById('ticketProblemView')) document.getElementById('ticketProblemView').textContent = currentTicket.problem;
            if(document.getElementById('ticketCreatedDate')) document.getElementById('ticketCreatedDate').textContent = `Creado: ${currentTicket.dateTime}`;
            if(document.getElementById('dateOpened')) document.getElementById('dateOpened').textContent = currentTicket.dateTime;
            if(document.getElementById('dateUpdated')) document.getElementById('dateUpdated').textContent = currentTicket.dateTime;

            const formattedCost = `$${parseFloat(currentTicket.laborCost).toFixed(2)}`;
            if(document.getElementById('costLabor')) document.getElementById('costLabor').textContent = formattedCost;
            if(document.getElementById('costTotal')) document.getElementById('costTotal').textContent = formattedCost;

            const priorityBadge = document.getElementById('ticketPriorityBadge');
            if (priorityBadge) {
                priorityBadge.textContent = currentTicket.priority;
                priorityBadge.className = `badge-priority ${
                    currentTicket.priority.toLowerCase() === 'alta' ? 'priority-alta' : 
                    currentTicket.priority.toLowerCase() === 'media' ? 'priority-media' : 'priority-baja'
                }`;
            }

            const statusBadge = document.getElementById('ticketStatusBadge');
            const selectStatus = document.getElementById('selectChangeStatus');
            if (statusBadge) {
                statusBadge.textContent = `● ${currentTicket.status}`;
                const stClass = currentTicket.status === 'Ingresado' ? 'status-ingresado' :
                                currentTicket.status === 'En Diagnóstico' ? 'status-diagnostico' :
                                currentTicket.status === 'En Reparación' ? 'status-reparacion' :
                                currentTicket.status === 'Listo' ? 'status-listo' : 'status-entregado';
                statusBadge.className = `badge-status ${stClass}`;
            }
            if (selectStatus) selectStatus.value = currentTicket.status;
        }

        renderTicketHeader();

        const selectStatus = document.getElementById('selectChangeStatus');
        if (selectStatus) {
            selectStatus.addEventListener('change', (e) => {
                const newStatus = e.target.value;
                currentTicket.status = newStatus;
                localStorage.setItem('tempTicketData', JSON.stringify(currentTicket));

                let ticketsList = JSON.parse(localStorage.getItem('ticketsList')) || [];
                const idx = ticketsList.findIndex(t => t.folio === currentTicket.folio);
                if (idx !== -1) {
                    ticketsList[idx].status = newStatus;
                    localStorage.setItem('ticketsList', JSON.stringify(ticketsList));
                }

                renderTicketHeader();
            });
        }

        let selectedInterventionType = "Diagnóstico";
        const typePills = document.querySelectorAll('.type-pill');
        typePills.forEach(pill => {
            pill.addEventListener('click', () => {
                typePills.forEach(p => p.classList.remove('active'));
                pill.classList.add('active');
                selectedInterventionType = pill.textContent.trim();
            });
        });

        const tabInterventionsCount = document.getElementById('tabInterventions');
        const cardParent = document.querySelector('.type-pill-selector').parentNode;
        let interventionsContainer = document.getElementById('interventionsListDisplay');
        
        if (!interventionsContainer) {
            interventionsContainer = document.createElement('div');
            interventionsContainer.id = 'interventionsListDisplay';
            cardParent.appendChild(interventionsContainer);
        }

        function renderInterventionsList() {
            if (tabInterventionsCount) tabInterventionsCount.textContent = `Intervenciones (${currentTicket.interventions.length})`;

            const emptyMsg = cardParent.querySelector('.empty-table-msg');
            if (currentTicket.interventions.length === 0) {
                if (emptyMsg) emptyMsg.style.display = 'block';
                interventionsContainer.innerHTML = '';
            } else {
                if (emptyMsg) emptyMsg.style.display = 'none';
                interventionsContainer.innerHTML = '';

                currentTicket.interventions.forEach(item => {
                    const row = document.createElement('div');
                    row.style.cssText = 'display: flex; align-items: flex-start; gap: 12px; padding: 14px 0; border-top: 1px solid #F1F5F9; margin-top: 12px;';
                    
                    row.innerHTML = `
                        <span style="background: #E0E7FF; color: #4338CA; padding: 6px 10px; border-radius: 8px; font-weight: 700; font-size: 0.75rem;">LV</span>
                        <div style="flex-grow: 1;">
                            <div style="display: flex; align-items: center; gap: 10px; margin-bottom: 4px;">
                                <strong style="font-size: 0.9rem; color: #0F172A;">Luis Vega</strong>
                                <span style="background: #FEF9C3; color: #854D0E; padding: 2px 8px; border-radius: 6px; font-size: 0.75rem; font-weight: 600;">${item.type}</span>
                                <span style="font-size: 0.75rem; color: #94A3B8;">${item.time}</span>
                            </div>
                            <p style="font-size: 0.85rem; color: #475569;">${item.text}</p>
                        </div>
                    `;
                    interventionsContainer.appendChild(row);
                });
            }
        }

        renderInterventionsList();

        const btnRegisterIntervention = cardParent.querySelector('.btn-primary-action');
        const txtIntervention = cardParent.querySelector('textarea');

        if (btnRegisterIntervention && txtIntervention) {
            btnRegisterIntervention.addEventListener('click', () => {
                const text = txtIntervention.value.trim();
                if (!text) return;

                const now = new Date();
                const timeStr = `${now.getDate()} jul ${now.getFullYear()}, ${now.toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit' })}`;

                const newIntervention = {
                    type: selectedInterventionType,
                    text: text,
                    time: timeStr
                };

                currentTicket.interventions.unshift(newIntervention);
                localStorage.setItem('tempTicketData', JSON.stringify(currentTicket));

                let ticketsList = JSON.parse(localStorage.getItem('ticketsList')) || [];
                const idx = ticketsList.findIndex(t => t.folio === currentTicket.folio);
                if (idx !== -1) {
                    ticketsList[idx].interventions = currentTicket.interventions;
                    localStorage.setItem('ticketsList', JSON.stringify(ticketsList));
                }

                txtIntervention.value = '';
                renderInterventionsList();
            });
        }
    }
});

// ==========================================
    // 9. MÓDULO DE INVENTARIO COMPLETO (INICIA VACÍO)
    // ==========================================
    const inventoryTableBody = document.getElementById('inventoryTableBody');
    if (inventoryTableBody) {
        // Inicia como un arreglo vacío si no hay nada guardado aún
        let inventoryList = JSON.parse(localStorage.getItem('inventoryList')) || [];

        // Renderizado de tabla, banner y contadores
        function renderInventory() {
            const searchVal = document.getElementById('inventorySearchInput')?.value.toLowerCase().trim() || '';

            // Filtrar elementos si hay búsqueda
            const filtered = inventoryList.filter(item => 
                item.sku.toLowerCase().includes(searchVal) ||
                item.description.toLowerCase().includes(searchVal) ||
                item.category.toLowerCase().includes(searchVal)
            );

            // Contadores principales
            const totalCount = inventoryList.length;
            if (document.getElementById('inventoryTotalHeader')) {
                document.getElementById('inventoryTotalHeader').textContent = `${totalCount} artículos registrados`;
            }
            if (document.getElementById('inventoryResultsCount')) {
                document.getElementById('inventoryResultsCount').textContent = `${filtered.length} artículos`;
            }

            // Generar Píldoras del Banner Superior (Solo si hay artículos con Stock Bajo u Agotado)
            const alertPillsContainer = document.getElementById('alertPillsContainer');
            const alertBanner = document.getElementById('inventoryAlertBanner');
            
            if (alertPillsContainer && alertBanner) {
                alertPillsContainer.innerHTML = '';
                const alertItems = inventoryList.filter(item => item.stock < 4);

                if (alertItems.length === 0) {
                    alertPillsContainer.innerHTML = '<p class="empty-alert-msg" style="color:#94A3B8; font-size:0.85rem; margin-top:6px;">No hay alertas de stock registradas por el momento.</p>';
                } else {
                    alertItems.forEach(item => {
                        const pill = document.createElement('span');
                        if (item.stock === 0) {
                            pill.className = 'alert-pill alert-pill-red';
                            pill.innerHTML = `🔴 <strong>${item.sku}</strong> — ${item.description} (0 uds)`;
                        } else {
                            pill.className = 'alert-pill alert-pill-yellow';
                            pill.innerHTML = `🟡 <strong>${item.sku}</strong> — ${item.description} (${item.stock} uds)`;
                        }
                        alertPillsContainer.appendChild(pill);
                    });
                }
            }

            // Renderizar Filas de Tabla
            if (filtered.length === 0) {
                inventoryTableBody.innerHTML = `
                    <tr>
                        <td colspan="6" class="empty-table-msg">No hay insumos registrados en el inventario.</td>
                    </tr>
                `;
                return;
            }

            inventoryTableBody.innerHTML = '';
            filtered.forEach((item) => {
                const originalIndex = inventoryList.findIndex(i => i.sku === item.sku);
                const tr = document.createElement('tr');

                let stockHtml = '';
                if (item.stock === 0) {
                    stockHtml = `<span class="stock-val-empty">0</span> <span class="badge-stock-empty">AGOTADO</span>`;
                } else if (item.stock < 4) {
                    stockHtml = `<span class="stock-val-low">${item.stock}</span> <span class="badge-stock-low">BAJO</span>`;
                } else {
                    stockHtml = `<span class="stock-val-normal">${item.stock}</span>`;
                }

                tr.innerHTML = `
                    <td><strong>${item.sku}</strong></td>
                    <td style="font-weight: 600; color: #0F172A;">${item.description}</td>
                    <td><span class="badge-category">${item.category || 'General'}</span></td>
                    <td>${stockHtml}</td>
                    <td style="font-weight: 600;">$${parseFloat(item.price).toFixed(2)}</td>
                    <td>
                        <button class="btn-edit-supply" data-index="${originalIndex}">✏️ Editar</button>
                    </td>
                `;
                inventoryTableBody.appendChild(tr);
            });

            // Asignar Clics de Editar
            document.querySelectorAll('.btn-edit-supply').forEach(btn => {
                btn.addEventListener('click', (e) => {
                    const idx = e.target.getAttribute('data-index');
                    openEditModal(idx);
                });
            });
        }

        // Buscador en tiempo real
        const searchInput = document.getElementById('inventorySearchInput');
        if (searchInput) searchInput.addEventListener('input', renderInventory);

        // --- CONTROL MODAL AGREGAR ---
        const modalAdd = document.getElementById('modalAddSupply');
        const btnOpenAdd = document.getElementById('btnOpenAddModal');
        const btnCloseAdd = document.getElementById('btnCloseAddSupplyModal');
        const btnCancelAdd = document.getElementById('btnCancelAddSupplyModal');
        const formAdd = document.getElementById('formAddSupply');

        if (btnOpenAdd && modalAdd) btnOpenAdd.addEventListener('click', () => modalAdd.classList.add('active'));
        [btnCloseAdd, btnCancelAdd].forEach(btn => {
            if (btn) btn.addEventListener('click', () => modalAdd.classList.remove('active'));
        });

        if (formAdd) {
            formAdd.addEventListener('submit', (e) => {
                e.preventDefault();
                const newSupply = {
                    sku: document.getElementById('addSku').value.trim().toUpperCase(),
                    category: document.getElementById('addCategory').value.trim() || 'General',
                    stock: parseInt(document.getElementById('addStock').value) || 0,
                    price: parseFloat(document.getElementById('addPrice').value) || 0,
                    description: document.getElementById('addDescription').value.trim()
                };

                inventoryList.unshift(newSupply);
                localStorage.setItem('inventoryList', JSON.stringify(inventoryList));

                renderInventory();
                modalAdd.classList.remove('active');
                formAdd.reset();
            });
        }

        // --- CONTROL MODAL EDITAR ---
        const modalEdit = document.getElementById('modalEditSupply');
        const btnCloseEdit = document.getElementById('btnCloseEditSupplyModal');
        const btnCancelEdit = document.getElementById('btnCancelEditSupplyModal');
        const formEdit = document.getElementById('formEditSupply');

        function openEditModal(index) {
            const item = inventoryList[index];
            if (!item) return;

            document.getElementById('editModalTitle').textContent = `Editar: ${item.sku}`;
            document.getElementById('editSupplyIndex').value = index;
            document.getElementById('editCategory').value = item.category;
            document.getElementById('editStock').value = item.stock;
            document.getElementById('editPrice').value = item.price;
            document.getElementById('editDescription').value = item.description;

            modalEdit.classList.add('active');
        }

        [btnCloseEdit, btnCancelEdit].forEach(btn => {
            if (btn) btn.addEventListener('click', () => modalEdit.classList.remove('active'));
        });

        if (formEdit) {
            formEdit.addEventListener('submit', (e) => {
                e.preventDefault();
                const index = document.getElementById('editSupplyIndex').value;
                if (index === '') return;

                inventoryList[index].category = document.getElementById('editCategory').value.trim();
                inventoryList[index].stock = parseInt(document.getElementById('editStock').value) || 0;
                inventoryList[index].price = parseFloat(document.getElementById('editPrice').value) || 0;
                inventoryList[index].description = document.getElementById('editDescription').value.trim();

                localStorage.setItem('inventoryList', JSON.stringify(inventoryList));

                renderInventory();
                modalEdit.classList.remove('active');
            });
        }

        renderInventory();
    }