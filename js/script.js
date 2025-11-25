// ====== Mobile Menu Toggle ======
document.addEventListener('DOMContentLoaded', () => {
    const menuToggle = document.querySelector('.menu-toggle');
    const mainNav = document.querySelector('.main-nav');
    
    if (menuToggle && mainNav) {
        menuToggle.addEventListener('click', () => {
            const isExpanded = menuToggle.getAttribute('aria-expanded') === 'true';
            
            menuToggle.setAttribute('aria-expanded', !isExpanded);
            mainNav.classList.toggle('active');
            
            document.body.style.overflow = !isExpanded ? 'hidden' : '';
        });
        
        const navLinks = mainNav.querySelectorAll('a');
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                menuToggle.setAttribute('aria-expanded', 'false');
                mainNav.classList.remove('active');
                document.body.style.overflow = '';
            });
        });
        
        document.addEventListener('click', (e) => {
            if (!mainNav.contains(e.target) && !menuToggle.contains(e.target) && mainNav.classList.contains('active')) {
                menuToggle.setAttribute('aria-expanded', 'false');
                mainNav.classList.remove('active');
                document.body.style.overflow = '';
            }
        });
    }

    // ====== Buscador y filtros de locales (Grid Style) ======
    const searchInput = document.getElementById('searchLocalInput');
    const filterButtons = document.querySelectorAll('.filtro-btn');
    const localCards = document.querySelectorAll('.local-grid-card');
    const mapPins = document.querySelectorAll('.pin-local');
    
    let currentFilter = 'todos';

    // Mapeo de información de locales para filtrado
    const localesInfo = {
        'PANDORA': { categoria: 'Moda' },
        'FILL COMPLEMENTOS': { categoria: 'Hogar' },
        'CAROCUORE': { categoria: 'Moda' },
        'ZIUR MOCHILAS': { categoria: 'Deportes' },
        'PAMADEI COSMÉTICOS': { categoria: 'Belleza' },
        'ZARA': { categoria: 'Moda' },
        'KOSIUKO': { categoria: 'Moda' },
        'POLO': { categoria: 'Moda' },
        'EASY': { categoria: 'Hogar' },
        'GANGA HOME': { categoria: 'Hogar' },
        'MAC': { categoria: 'Belleza' },
        'PIGMENTO': { categoria: 'Belleza' },
        'ROUGE': { categoria: 'Belleza' },
        'ADIDAS': { categoria: 'Deportes' },
        'NIKE': { categoria: 'Deportes' },
        'PUMA': { categoria: 'Deportes' }
    };

    // Funcionalidad de filtros por categoría
    if (filterButtons.length && localCards.length) {
        filterButtons.forEach(btn => {
            btn.addEventListener('click', () => {
                filterButtons.forEach(b => b.classList.remove('active'));
                
                btn.classList.add('active');
                
                currentFilter = btn.dataset.categoria;
                
                applyFilters();
            });
        });
    }

    // Funcionalidad de búsqueda
    if (searchInput && localCards.length) {
        searchInput.addEventListener('input', () => {
            applyFilters();
        });

        searchInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                e.preventDefault();
                const searchQuery = searchInput.value.toLowerCase().trim();
                
                if (searchQuery === '') return;
                
                let foundLocal = null;
                for (const localName in localesInfo) {
                    if (localName.toLowerCase().includes(searchQuery)) {
                        foundLocal = localName;
                        break;
                    }
                }
                
                if (foundLocal) {
                    const matchingCard = Array.from(localCards).find(card => 
                        card.dataset.nombre === foundLocal
                    );
                    
                    if (matchingCard) {
                        const categoria = matchingCard.dataset.categoria;
                        const filterButton = document.querySelector(`button[data-categoria="${categoria}"]`);
                        if (filterButton) {
                            filterButton.click();
                        }
                        
                        setTimeout(() => {
                            matchingCard.scrollIntoView({ 
                                behavior: 'smooth', 
                                block: 'center' 
                            });
                            
                            matchingCard.style.boxShadow = '0 0 30px 5px rgba(0, 0, 0, 0.8), 0 0 50px 10px rgba(0, 0, 0, 0.5), 0 0 0 4px #1a1a1a';
                            setTimeout(() => {
                                matchingCard.style.boxShadow = '';
                            }, 2000);
                        }, 100);
                    }
                }
            }
        });
    }

    const verMapaBtns = document.querySelectorAll('.btn-ver-mapa');
    if (verMapaBtns.length && mapPins.length) {
        verMapaBtns.forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.stopPropagation();
                const localName = btn.dataset.local;
                
                // Resaltar el pin correspondiente
                mapPins.forEach(pin => {
                    if (pin.dataset.local === localName) {
                        pin.style.boxShadow = '0 0 20px 3px rgba(0, 255, 0, 0.8), 0 0 30px 5px rgba(0, 255, 0, 0.5), 0 0 0 3px #00ff00';
                        pin.classList.add('active');
                        
                        document.querySelector('.mapa-interactivo-section').scrollIntoView({ 
                            behavior: 'smooth', 
                            block: 'center' 
                        });
                        
                        setTimeout(() => {
                            pin.style.animation = 'pulse 0.6s ease';
                            setTimeout(() => {
                                pin.style.animation = '';
                                setTimeout(() => {
                                    pin.style.boxShadow = '';
                                }, 2000);
                            }, 600);
                        }, 500);
                    } else {
                        pin.classList.remove('active');
                    }
                });
            });
        });
    }

    if (mapPins.length && localCards.length) {
        mapPins.forEach(pin => {
            pin.addEventListener('click', (e) => {
                e.stopPropagation();
                const localName = pin.dataset.local;
                
                localCards.forEach(card => {
                    if (card.dataset.nombre === localName) {
                        if (card.classList.contains('hidden')) {
                            const categoria = card.dataset.categoria;
                            const filterButton = document.querySelector(`button[data-categoria="${categoria}"]`);
                            if (filterButton) {
                                filterButton.click();
                            }
                        }
                        
                        setTimeout(() => {
                            card.scrollIntoView({ 
                                behavior: 'smooth', 
                                block: 'center' 
                            });
                            
                            card.style.boxShadow = '0 0 30px 5px rgba(0, 0, 0, 0.8), 0 0 50px 10px rgba(0, 0, 0, 0.5), 0 0 0 4px #1a1a1a';
                            setTimeout(() => {
                                card.style.boxShadow = '';
                            }, 2000);
                        }, 100);
                    }
                });
            });
        });
    }

    function applyFilters() {
        const searchQuery = searchInput ? searchInput.value.toLowerCase().trim() : '';
        
        localCards.forEach((card, index) => {
            const cardCategory = card.dataset.categoria;
            const cardName = card.dataset.nombre.toLowerCase();
            
            if (currentFilter === 'todos') {
                if (index < 5 && (searchQuery === '' || cardName.includes(searchQuery))) {
                    card.classList.remove('hidden');
                } else {
                    card.classList.add('hidden');
                }
            } else {
                const passesCategory = cardCategory === currentFilter;
                const passesSearch = searchQuery === '' || cardName.includes(searchQuery);
                
                if (passesCategory && passesSearch) {
                    card.classList.remove('hidden');
                } else {
                    card.classList.add('hidden');
                }
            }
        });
        
        // Filtrar pines en el mapa
        mapPins.forEach(pin => {
            const pinName = pin.dataset.local;
            const pinInfo = localesInfo[pinName];
            
            if (!pinInfo) {
                pin.style.display = 'none';
                return;
            }
            
            const pinCategory = pinInfo.categoria.toLowerCase();
            const pinNameLower = pinName.toLowerCase();
            
            // Si hay una búsqueda activa, solo mostrar el pin que coincida
            if (searchQuery !== '') {
                if (pinNameLower.includes(searchQuery)) {
                    pin.style.display = 'block';
                } else {
                    pin.style.display = 'none';
                }
            }
            // Si el filtro es "todos", mostrar solo los pines de los primeros 5 locales
            else if (currentFilter === 'todos') {
                const firstFiveNames = ['PANDORA', 'FILL COMPLEMENTOS', 'CAROCUORE', 'ZIUR MOCHILAS', 'PAMADEI COSMÉTICOS'];
                if (firstFiveNames.includes(pinName)) {
                    pin.style.display = 'block';
                } else {
                    pin.style.display = 'none';
                }
            }
            // Filtrar por categoría
            else if (pinCategory === currentFilter) {
                pin.style.display = 'block';
            } else {
                pin.style.display = 'none';
            }
        });
    }





    const formContacto = document.querySelector('.form-contacto');
    const estadoForm = document.getElementById('estado-form');

    if (formContacto && estadoForm) {
        formContacto.addEventListener('submit', (event) => {
            event.preventDefault();

            const nombre = document.getElementById('nombre');
            const email = document.getElementById('email');
            const asunto = document.getElementById('asunto');
            const mensaje = document.getElementById('mensaje');

            if (!nombre.value.trim() || !email.value.trim() ||
                !asunto.value.trim() || !mensaje.value.trim()) {
                estadoForm.textContent = 'Por favor, completá todos los campos.';
                estadoForm.style.color = '#b91c1c';
                return;
            }

            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(email.value.trim())) {
                estadoForm.textContent = 'Ingresá un correo electrónico válido.';
                estadoForm.style.color = '#b91c1c';
                return;
            }

            estadoForm.textContent = '¡Mensaje enviado correctamente! Gracias por contactarte.';
            estadoForm.style.color = '#15803d';
            formContacto.reset();
        });
    }

    // ====== Chatbot simple ======
    const chatForm = document.getElementById('chatForm');
    const chatInput = document.getElementById('chatInput');
    const chatVentana = document.getElementById('chatVentana');

    if (chatForm && chatInput && chatVentana) {
        chatForm.addEventListener('submit', (event) => {
            event.preventDefault();
            const texto = chatInput.value.trim();

            if (!texto) return;

            agregarMensajeChat(texto, 'user');
            const respuesta = generarRespuestaBot(texto);
            setTimeout(() => {
                agregarMensajeChat(respuesta, 'bot');
            }, 400);

            chatInput.value = '';
            chatInput.focus();
        });
    }

    function agregarMensajeChat(texto, tipo) {
        const div = document.createElement('div');
        div.classList.add('chat-mensaje');
        div.classList.add(tipo === 'bot' ? 'chat-mensaje--bot' : 'chat-mensaje--user');
        div.textContent = texto;
        chatVentana.appendChild(div);
        chatVentana.scrollTop = chatVentana.scrollHeight;
    }

    function generarRespuestaBot(textoUsuario) {
        const t = textoUsuario.toLowerCase();

        if (t.includes('horario') || t.includes('hora')) {
            return 'Locales: 10 a 22hs todos los días. Patio de comidas: 10 a 00hs.';
        }
        if (t.includes('estacionamiento') || t.includes('auto')) {
            return 'Contamos con estacionamiento cubierto las 24 hs, con acceso por la Av. Principal. ¡Disfrutá 2hs de parking gratis!';
        }
        if (t.includes('ubicación') || t.includes('dirección') || t.includes('ubicacion') || t.includes('direccion')) {
            return 'Estamos en Junín 1670, C1113AAR Cdad. Autónoma de Buenos Aires, Recoleta. Ver en Google Maps: https://maps.app.goo.gl/iAqDj8U8VYJPjXA77';
        }
        if (t.includes('oferta') || t.includes('promoción')) {
            return 'Podés ver todas las ofertas actualizadas en la sección Ofertas del sitio.';
        }

        return 'Gracias por tu consulta. Por favor, indicá si querés saber sobre horarios, estacionamiento u ubicación.';
    }

    // ====== Funcionalidad de servicios con imágenes ======
    const servicioItems = document.querySelectorAll('.servicio-item');
    
    servicioItems.forEach(item => {
        const imagen = item.querySelector('.servicio-imagen');
        const cerrarBtn = item.querySelector('.cerrar-descripcion');
        
        // Click en la imagen para abrir
        if (imagen) {
            imagen.addEventListener('click', (e) => {
                e.stopPropagation();
                item.classList.add('active');
            });
        }
        
        // Click en el botón cerrar
        if (cerrarBtn) {
            cerrarBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                item.classList.remove('active');
            });
        }
        
        // Click en la descripción no hace nada (evita cerrar accidentalmente)
        const descripcion = item.querySelector('.servicio-descripcion');
        if (descripcion) {
            descripcion.addEventListener('click', (e) => {
                e.stopPropagation();
            });
        }
    });
});

