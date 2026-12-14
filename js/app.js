/* ---------- Chat widget ---------- */
(function () {
  const widget = document.querySelector('.chat-widget');
  if (!widget) return;

  const ds = widget.dataset;
  const toggle = widget.querySelector('.chat-toggle');
  const win = widget.querySelector('.chat-window');
  const msgs = widget.querySelector('.chat-messages');
  const form = widget.querySelector('.chat-form');
  const input = widget.querySelector('.chat-input');
  const closeBtn = widget.querySelector('.chat-close');

  widget.querySelector('.chat-title').textContent = ds.botName || 'Bot';
  input.placeholder = ds.placeholder || 'Type a message...';
  form.querySelector('.chat-send').textContent = ds.sendLabel || 'Send';
  toggle.setAttribute('aria-label', ds.openLabel || 'Open chat');
  closeBtn.setAttribute('aria-label', ds.closeLabel || 'Close chat');

  // Build keyword rules from data-faq-N attributes: "kw1|kw2=>response"
  const rules = [];
  for (const key in ds) {
    if (key.startsWith('faq')) {
      const [kw, reply] = ds[key].split('=>');
      if (kw && reply) {
        rules.push({ words: kw.toLowerCase().split('|').map(w => w.trim()), reply });
      }
    }
  }

  let greeted = false;

  function addMsg(text, who) {
    const el = document.createElement('div');
    el.className = 'chat-msg ' + who;
    el.textContent = text; // safe — no HTML injection
    msgs.appendChild(el);
    msgs.scrollTop = msgs.scrollHeight;
    return el;
  }

  function botReply(userText) {
    const typing = document.createElement('div');
    typing.className = 'chat-msg bot typing';
    typing.innerHTML = '<span></span><span></span><span></span>';
    msgs.appendChild(typing);
    msgs.scrollTop = msgs.scrollHeight;

    setTimeout(() => {
      typing.remove();
      const lower = userText.toLowerCase();
      const hit = rules.find(r => r.words.some(w => w && lower.includes(w)));
      addMsg(hit ? hit.reply : (ds.fallback || "I'm not sure about that."), 'bot');
    }, 700);
  }

  function open() {
    widget.classList.add('is-open');
    win.setAttribute('aria-hidden', 'false');
    if (!greeted) {
      addMsg(ds.welcomeMessage || 'Hi! How can I help?', 'bot');
      greeted = true;
    }
    input.focus();
  }

  function close() {
    widget.classList.remove('is-open');
    win.setAttribute('aria-hidden', 'true');
  }

  toggle.addEventListener('click', () =>
    widget.classList.contains('is-open') ? close() : open());
  closeBtn.addEventListener('click', close);

  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && widget.classList.contains('is-open')) close();
  });

  form.addEventListener('submit', e => {
    e.preventDefault();
    const text = input.value.trim();
    if (!text) return;
    addMsg(text, 'user');
    input.value = '';
    botReply(text);
  });
})();