document.addEventListener('DOMContentLoaded', () => {

    // ==========================================
    // PRELOADER TIMING
    // ==========================================
    const preloader = document.getElementById('preloader');
    if (preloader) {
        setTimeout(() => {
            preloader.classList.add('fade-out');
            document.body.classList.remove('preloader-active');
            setTimeout(() => {
                preloader.style.display = 'none';
            }, 600); // Matches the CSS transition duration
        }, 1000); // Dynamic reveal takes 1 second
    }

    // ==========================================
    // MOBILE NAVIGATION TOGGLE
    // ==========================================
    const mobileNavToggle = document.getElementById('mobileNavToggle');
    const navMenu = document.getElementById('navMenu');
    const navLinks = document.querySelectorAll('.nav-link');

    if (mobileNavToggle && navMenu) {
        mobileNavToggle.addEventListener('click', () => {
            mobileNavToggle.classList.toggle('active');
            navMenu.classList.toggle('active');
        });
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                mobileNavToggle.classList.remove('active');
                navMenu.classList.remove('active');
            });
        });
    }

    // ==========================================
    // STICKY HEADER ON SCROLL
    // ==========================================
    const header = document.querySelector('.main-header');
    const handleScroll = () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    };
    window.addEventListener('scroll', handleScroll);
    handleScroll();

    // ==========================================
    // SCROLL PROGRESS BAR
    // ==========================================
    const progressBar = document.getElementById('scrollProgressBar');
    if (progressBar) {
        window.addEventListener('scroll', () => {
            const scrollTop = window.scrollY;
            const docHeight = document.documentElement.scrollHeight - window.innerHeight;
            const pct = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
            progressBar.style.width = pct + '%';
        }, { passive: true });
    }

    // ==========================================
    // CUSTOM CURSOR GLOW
    // ==========================================
    const cursorGlow = document.getElementById('cursorGlow');
    if (cursorGlow && window.innerWidth > 768) {
        let glowX = window.innerWidth / 2;
        let glowY = window.innerHeight / 2;
        let currentX = glowX;
        let currentY = glowY;

        document.addEventListener('mousemove', (e) => {
            glowX = e.clientX;
            glowY = e.clientY;
        }, { passive: true });

        const animateGlow = () => {
            currentX += (glowX - currentX) * 0.08;
            currentY += (glowY - currentY) * 0.08;
            cursorGlow.style.left = currentX + 'px';
            cursorGlow.style.top  = currentY + 'px';
            requestAnimationFrame(animateGlow);
        };
        animateGlow();
    }

    // ==========================================
    // PARTICLE CANVAS BACKGROUND
    // ==========================================
    const canvas = document.getElementById('particleCanvas');
    if (canvas) {
        const ctx = canvas.getContext('2d');
        let particles = [];
        const PARTICLE_COUNT = 55;

        const resize = () => {
            canvas.width  = window.innerWidth;
            canvas.height = window.innerHeight;
        };
        resize();
        window.addEventListener('resize', resize, { passive: true });

        class Particle {
            constructor() { this.reset(true); }
            reset(init = false) {
                this.x  = Math.random() * canvas.width;
                this.y  = init ? Math.random() * canvas.height : canvas.height + 10;
                this.r  = Math.random() * 1.5 + 0.4;
                this.vx = (Math.random() - 0.5) * 0.3;
                this.vy = -(Math.random() * 0.4 + 0.1);
                this.alpha = Math.random() * 0.5 + 0.15;
                this.color = Math.random() > 0.5 ? '255,123,84' : '157,78,221';
            }
            update() {
                this.x += this.vx;
                this.y += this.vy;
                if (this.y < -10) this.reset();
            }
            draw() {
                ctx.beginPath();
                ctx.arc(this.x, this.y, this.r, 0, Math.PI * 2);
                ctx.fillStyle = `rgba(${this.color},${this.alpha})`;
                ctx.fill();
            }
        }

        for (let i = 0; i < PARTICLE_COUNT; i++) particles.push(new Particle());

        // Draw connecting lines between nearby particles
        const drawConnections = () => {
            for (let i = 0; i < particles.length; i++) {
                for (let j = i + 1; j < particles.length; j++) {
                    const dx   = particles[i].x - particles[j].x;
                    const dy   = particles[i].y - particles[j].y;
                    const dist = Math.sqrt(dx * dx + dy * dy);
                    if (dist < 120) {
                        ctx.beginPath();
                        ctx.strokeStyle = `rgba(255,123,84,${0.06 * (1 - dist / 120)})`;
                        ctx.lineWidth   = 0.5;
                        ctx.moveTo(particles[i].x, particles[i].y);
                        ctx.lineTo(particles[j].x, particles[j].y);
                        ctx.stroke();
                    }
                }
            }
        };

        const animateParticles = () => {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            drawConnections();
            particles.forEach(p => { p.update(); p.draw(); });
            requestAnimationFrame(animateParticles);
        };
        animateParticles();
    }

    // ==========================================
    // PARALLAX BLOBS ON MOUSE MOVE
    // ==========================================
    const blob1 = document.getElementById('blob1');
    const blob2 = document.getElementById('blob2');
    if (blob1 && blob2 && window.innerWidth > 768) {
        document.addEventListener('mousemove', (e) => {
            const xPct = (e.clientX / window.innerWidth  - 0.5) * 2;
            const yPct = (e.clientY / window.innerHeight - 0.5) * 2;
            blob1.style.transform = `translate(${xPct * 30}px, ${yPct * 30}px) scale(1)`;
            blob2.style.transform = `translate(${-xPct * 20}px, ${-yPct * 20}px) scale(0.95)`;
        }, { passive: true });
    }

    // ==========================================
    // BUTTON RIPPLE EFFECT
    // ==========================================
    document.querySelectorAll('.ripple-btn').forEach(btn => {
        btn.addEventListener('click', function (e) {
            const rect   = this.getBoundingClientRect();
            const size   = Math.max(rect.width, rect.height);
            const x      = e.clientX - rect.left - size / 2;
            const y      = e.clientY - rect.top  - size / 2;
            const ripple = document.createElement('span');
            ripple.classList.add('ripple-circle');
            ripple.style.cssText = `width:${size}px;height:${size}px;left:${x}px;top:${y}px`;
            this.appendChild(ripple);
            setTimeout(() => ripple.remove(), 700);
        });
    });

    // ==========================================
    // SCROLL REVEAL ANIMATIONS
    // ==========================================
    const revealObserver = new IntersectionObserver((entries, obs) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('in-view');
                obs.unobserve(entry.target);
            }
        });
    }, { threshold: 0.12, rootMargin: '0px 0px -50px 0px' });

    document.querySelectorAll('.scroll-reveal').forEach(el => revealObserver.observe(el));

    // ==========================================
    // SECTION TITLE UNDERLINE REVEAL
    // ==========================================
    const titleObserver = new IntersectionObserver((entries, obs) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('title-visible');
                obs.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });

    document.querySelectorAll('.section-title').forEach(t => titleObserver.observe(t));

    // ==========================================
    // STAGGERED CARD ENTRANCE
    // ==========================================
    const cardObserver = new IntersectionObserver((entries, obs) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const siblings = entry.target.parentElement.children;
                Array.from(siblings).forEach((card, i) => {
                    setTimeout(() => card.classList.add('card-visible'), i * 100);
                });
                obs.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });

    const firstCards = [
        document.querySelector('.skills-grid .skill-card'),
        document.querySelector('.tools-grid .tool-card'),
        document.querySelector('.portfolio-grid .portfolio-card'),
    ];
    firstCards.forEach(c => { if (c) cardObserver.observe(c); });

    // ==========================================
    // ACTIVE NAV LINK HIGHLIGHTING
    // ==========================================
    const sections = document.querySelectorAll('section');
    const navObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const id = entry.target.getAttribute('id');
                navLinks.forEach(link => {
                    link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
                });
            }
        });
    }, { threshold: 0.3, rootMargin: '-80px 0px 0px 0px' });
    sections.forEach(s => navObserver.observe(s));

    // ==========================================
    // ANIMATED STAT COUNTERS
    // ==========================================
    const counterObserver = new IntersectionObserver((entries, obs) => {
        entries.forEach(entry => {
            if (!entry.isIntersecting) return;
            const el     = entry.target;
            const target = parseInt(el.dataset.counter, 10);
            const suffix = el.dataset.suffix || '';
            const dur    = 1600;
            const start  = performance.now();

            const tick = (now) => {
                const elapsed = now - start;
                const pct     = Math.min(elapsed / dur, 1);
                // Ease out expo
                const eased   = pct === 1 ? 1 : 1 - Math.pow(2, -10 * pct);
                const val     = Math.round(eased * target);
                el.textContent = val + suffix;
                if (pct < 1) {
                    requestAnimationFrame(tick);
                } else {
                    el.textContent = target + suffix;
                    el.classList.add('counted');
                }
            };
            requestAnimationFrame(tick);
            obs.unobserve(el);
        });
    }, { threshold: 0.6 });

    document.querySelectorAll('[data-counter]').forEach(el => counterObserver.observe(el));

    // ==========================================
    // HERO TYPING TEXT EFFECT
    // ==========================================
    const typingTextEl = document.getElementById('typing-text');
    if (typingTextEl) {
        const roles = [
            'Strategic Engagement',
            'Community Growth',
            'Efficient Administration',
            'Inbox & Calendar Clarity',
            'Brand Storytelling',
        ];
        let roleIndex  = 0;
        let charIndex  = 0;
        let isDeleting = false;
        let speed      = 100;

        const typeEffect = () => {
            const cur = roles[roleIndex];
            if (isDeleting) {
                typingTextEl.textContent = cur.substring(0, charIndex - 1);
                charIndex--;
                speed = 45;
            } else {
                typingTextEl.textContent = cur.substring(0, charIndex + 1);
                charIndex++;
                speed = 100;
            }
            if (!isDeleting && charIndex === cur.length) {
                isDeleting = true; speed = 2200;
            } else if (isDeleting && charIndex === 0) {
                isDeleting = false;
                roleIndex  = (roleIndex + 1) % roles.length;
                speed = 400;
            }
            setTimeout(typeEffect, speed);
        };
        setTimeout(typeEffect, 1200);
    }

    // ==========================================
    // 3D TILT EFFECT FOR CARDS
    // ==========================================
    document.querySelectorAll('.avatar-card, .skill-card, .portfolio-card').forEach(el => {
        el.addEventListener('mousemove', (e) => {
            const rect   = el.getBoundingClientRect();
            const x      = e.clientX - rect.left;
            const y      = e.clientY - rect.top;
            const cx     = rect.width  / 2;
            const cy     = rect.height / 2;
            const tiltX  = ((cy - y) / cy) * 9;
            const tiltY  = ((x - cx) / cx) * 9;
            el.style.transform = `perspective(900px) rotateX(${tiltX}deg) rotateY(${tiltY}deg) translateY(-6px)`;
            el.style.setProperty('--mx', `${(x - cx) / cx}`);
            el.style.setProperty('--my', `${(y - cy) / cy}`);
            const glow = el.querySelector('.avatar-glow');
            if (glow) glow.style.transform = `translate(${((x-cx)/cx)*18}px,${((y-cy)/cy)*18}px)`;
        });
        el.addEventListener('mouseleave', () => {
            el.style.transform = '';
            el.style.removeProperty('--mx');
            el.style.removeProperty('--my');
            const glow = el.querySelector('.avatar-glow');
            if (glow) glow.style.transform = '';
        });
    });

    // ==========================================
    // DAY-IN-THE-LIFE INTERACTIVE TAB SYSTEM
    // ==========================================
    const tabs   = document.querySelectorAll('.day-tab');
    const panels = document.querySelectorAll('.day-details-panel');

    tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            tabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
            const time = tab.getAttribute('data-time');
            panels.forEach(panel => {
                panel.style.display = 'none';
                panel.classList.remove('active');
            });
            const active = document.getElementById(`day-${time.replace(' ', '-')}`);
            if (active) { active.style.display = 'block'; setTimeout(() => active.classList.add('active'), 10); }
        });
    });

    // ==========================================
    // INTERACTIVE ZERO INBOX SIMULATOR
    // ==========================================
    let unreadCount  = 3;
    const totalEmails = 3;

    window.archiveEmail = function (itemId) {
        const item = document.getElementById(itemId);
        if (!item || item.classList.contains('removing')) return;
        item.classList.add('removing');
        setTimeout(() => {
            item.remove();
            unreadCount--;
            const badge = document.getElementById('inbox-count-badge');
            if (badge) badge.textContent = unreadCount === 0 ? '0 Unread' : `${unreadCount} Unread`;
            const bar = document.getElementById('inbox-progress-bar');
            if (bar) bar.style.width = `${((totalEmails - unreadCount) / totalEmails) * 100}%`;
            if (unreadCount === 0) {
                const list    = document.getElementById('inbox-sim-list');
                const success = document.getElementById('inbox-success-screen');
                if (list)    list.style.display = 'none';
                if (success) success.classList.remove('hidden');
                createRewardSplash();
            }
        }, 400);
    };

    window.resetInboxSimulator = function () {
        unreadCount = totalEmails;
        const badge = document.getElementById('inbox-count-badge');
        const bar   = document.getElementById('inbox-progress-bar');
        const success = document.getElementById('inbox-success-screen');
        const list  = document.getElementById('inbox-sim-list');
        if (badge)   badge.textContent = '3 Unread';
        if (bar)     bar.style.width   = '0%';
        if (success) success.classList.add('hidden');
        if (list) {
            list.style.display = 'flex';
            list.innerHTML = `
                <div class="inbox-sim-item" id="inbox-item-1">
                    <div class="inbox-item-info">
                        <span class="badge badge-green">Partnership</span>
                        <p class="inbox-item-subject">Collab Invitation Request</p>
                    </div>
                    <div class="inbox-item-actions">
                        <button class="inbox-action-btn archive-btn" onclick="archiveEmail('inbox-item-1')" aria-label="Archive"><i class="fa-solid fa-box-archive"></i></button>
                    </div>
                </div>
                <div class="inbox-sim-item" id="inbox-item-2">
                    <div class="inbox-item-info">
                        <span class="badge badge-blue">Spam</span>
                        <p class="inbox-item-subject">Get 1 Million Followers Fast!</p>
                    </div>
                    <div class="inbox-item-actions">
                        <button class="inbox-action-btn spam-btn" onclick="archiveEmail('inbox-item-2')" aria-label="Spam"><i class="fa-solid fa-ban"></i></button>
                    </div>
                </div>
                <div class="inbox-sim-item" id="inbox-item-3">
                    <div class="inbox-item-info">
                        <span class="badge badge-purple">Schedule</span>
                        <p class="inbox-item-subject">Urgent: Reschedule Monday Sync</p>
                    </div>
                    <div class="inbox-item-actions">
                        <button class="inbox-action-btn reply-btn" onclick="archiveEmail('inbox-item-3')" aria-label="Reschedule"><i class="fa-solid fa-calendar-day"></i></button>
                    </div>
                </div>`;
        }
    };

    function createRewardSplash() {
        const container = document.querySelector('.interactive-inbox-wrapper');
        if (!container) return;
        for (let i = 0; i < 18; i++) {
            const p     = document.createElement('div');
            const angle = Math.random() * Math.PI * 2;
            const vel   = 45 + Math.random() * 90;
            p.style.cssText = `
                position:absolute;width:7px;height:7px;border-radius:50%;
                background:${i % 2 === 0 ? 'var(--accent-peach)' : 'var(--accent-lavender)'};
                left:50%;top:50%;pointer-events:none;z-index:10;`;
            container.appendChild(p);
            p.animate([
                { transform:'translate(0,0) scale(1)', opacity:1 },
                { transform:`translate(${Math.cos(angle)*vel}px,${Math.sin(angle)*vel}px) scale(0)`, opacity:0 }
            ], { duration:800, easing:'cubic-bezier(0.1,0.8,0.3,1)', fill:'forwards' });
            setTimeout(() => p.remove(), 850);
        }
    }

    // ==========================================
    // INTERACTIVE CALENDAR SCHEDULER
    // ==========================================
    const calSlots    = document.querySelectorAll('.cal-slot.available');
    const calStatus   = document.getElementById('cal-status-text');

    calSlots.forEach(slot => {
        slot.addEventListener('click', () => {
            document.querySelectorAll('.cal-slot').forEach(s => s.classList.remove('active'));
            slot.classList.add('active');
            const t = slot.getAttribute('data-time');
            if (calStatus) {
                calStatus.textContent = `📅 Booked at ${t} — Confirmation sent!`;
                calStatus.style.color = '#27c93f';
                setTimeout(() => {
                    calStatus.textContent = 'Select another slot to reschedule';
                    calStatus.style.color = 'var(--text-secondary)';
                }, 4000);
            }
        });
    });

    // ==========================================
    // FLOATING CHAT ASSISTANT BOT
    // ==========================================
    const chatToggle  = document.getElementById('vaChatToggle');
    const chatClose   = document.getElementById('vaChatClose');
    const chatWindow  = document.getElementById('vaChatWindow');
    const chatMsgs    = document.getElementById('vaChatMessages');
    const chatChips   = document.getElementById('vaChatChips');
    const chatInput   = document.getElementById('vaChatInput');
    const chatSend    = document.getElementById('vaChatSend');
    const chatTyping  = document.getElementById('vaChatTyping');

    if (chatToggle && chatWindow) {
        chatToggle.addEventListener('click', () => {
            chatWindow.classList.add('active');
            chatToggle.style.display = 'none';
        });
    }
    if (chatClose && chatWindow && chatToggle) {
        chatClose.addEventListener('click', () => {
            chatWindow.classList.remove('active');
            chatToggle.style.display = 'flex';
        });
    }

    const botReplies = {
        services:     'I offer Social Media Management, zero-inbox email handling, content calendars, CapCut video editing, Google Workspace ops, and travel scheduling. Rates start at $25/hr or custom packages — let\'s chat! 💼',
        availability: 'I currently have capacity for 2 new clients (~10–15 hrs/week). I operate in GMT+1, syncing smoothly with European and US East Coast hours. 🌍',
        contact:      'You can reach me via email at Blessingchidera400@gmail.com, call 07053488484, or tap the green WhatsApp button on the left for instant chat! 💬',
        fact:         'Fun fact: My Sociology background lets me run a cultural audience audit to discover exactly what tone & content style resonates most with your followers. ✨',
    };

    const addMsg = (text, sender) => {
        const d   = document.createElement('div');
        d.className = `chat-msg ${sender}`;
        d.innerHTML = `<div class="msg-bubble">${text}</div>`;
        if (chatMsgs) { chatMsgs.appendChild(d); chatMsgs.scrollTop = chatMsgs.scrollHeight; }
    };

    const botReply = (key) => {
        if (chatTyping) chatTyping.classList.remove('hidden');
        if (chatMsgs)  chatMsgs.scrollTop = chatMsgs.scrollHeight;
        setTimeout(() => {
            if (chatTyping) chatTyping.classList.add('hidden');
            addMsg(botReplies[key] || 'Happy to help! Email me at Blessingchidera400@gmail.com or tap the WhatsApp button. 😊', 'bot');
        }, 1300);
    };

    if (chatChips) {
        chatChips.addEventListener('click', (e) => {
            const chip = e.target.closest('.chat-chip');
            if (!chip) return;
            addMsg(chip.textContent, 'user');
            botReply(chip.dataset.question);
        });
    }

    const sendCustom = () => {
        if (!chatInput) return;
        const txt = chatInput.value.trim();
        if (!txt) return;
        addMsg(txt, 'user');
        chatInput.value = '';
        const lo = txt.toLowerCase();
        let key = null;
        if (lo.match(/rate|price|service|cost|package/)) key = 'services';
        else if (lo.match(/avail|busy|time|schedule/))   key = 'availability';
        else if (lo.match(/work|hire|contact|email/))    key = 'contact';
        else if (lo.match(/fact|sociology|fun|hobby/))   key = 'fact';
        botReply(key);
    };

    if (chatSend)  chatSend.addEventListener('click', sendCustom);
    if (chatInput) chatInput.addEventListener('keypress', e => { if (e.key === 'Enter') sendCustom(); });

    // ==========================================
    // PORTFOLIO LIGHTBOX MODAL
    // ==========================================
    const lightbox      = document.getElementById('portfolioLightbox');
    const lightboxImg   = document.getElementById('lightboxImg');
    const lightboxTag   = document.getElementById('lightboxTag');
    const lightboxTitle = document.getElementById('lightboxTitle');
    const lightboxDesc  = document.getElementById('lightboxDesc');
    const lightboxClose = document.getElementById('lightboxClose');
    const viewFullBtn   = document.querySelector('.portfolio-view-btn');

    if (viewFullBtn && lightbox) {
        viewFullBtn.addEventListener('click', (e) => {
            e.preventDefault();
            const card = viewFullBtn.closest('.portfolio-card');
            if (!card) return;
            const imgEl = card.querySelector('.portfolio-img');
            if (lightboxImg)   lightboxImg.src         = imgEl ? imgEl.src : '';
            if (lightboxTag)   lightboxTag.textContent  = card.querySelector('.portfolio-tag')?.textContent || '';
            if (lightboxTitle) lightboxTitle.textContent = card.querySelector('.portfolio-item-title')?.textContent || '';
            if (lightboxDesc)  lightboxDesc.textContent  = card.querySelector('.portfolio-item-desc')?.textContent || '';
            lightbox.classList.add('active');
        });
    }

    if (lightboxClose && lightbox) {
        lightboxClose.addEventListener('click', () => lightbox.classList.remove('active'));
        lightbox.addEventListener('click', (e) => { if (e.target === lightbox) lightbox.classList.remove('active'); });
    }

    // Close lightbox with Escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && lightbox) lightbox.classList.remove('active');
    });

});
