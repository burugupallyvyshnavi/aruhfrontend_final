// =========================
// CHAT BOX FUNCTIONALITY
// =========================
document.addEventListener("DOMContentLoaded", () => {
  const chatBubble = document.getElementById("chat-bubble");
  const chatBox = document.getElementById("chat-box");
  const closeChat = document.getElementById("close-chat");
  const sendBtn = document.getElementById("send-btn");
  const chatInput = document.getElementById("chat-input");
  const chatBody = document.querySelector(".chat-body");

  if (chatBubble && chatBox && closeChat) {
    chatBubble.addEventListener("click", () => {
      chatBox.style.display = "flex";
      chatBubble.style.display = "none";
    });

    closeChat.addEventListener("click", () => {
      chatBox.style.display = "none";
      chatBubble.style.display = "flex";
    });

    sendBtn.addEventListener("click", () => {
      const message = chatInput.value.trim();
      if (message) {
        const userMsg = document.createElement("p");
        userMsg.textContent = "You: " + message;
        chatBody.appendChild(userMsg);
        chatInput.value = "";
        chatBody.scrollTop = chatBody.scrollHeight;
      }
    });
  }
});


// =========================
// GET FREE QUOTE POPUP
// =========================
document.addEventListener("DOMContentLoaded", () => {
  const quoteBtn = document.querySelector(".quote-btn");
  const designerModal = document.getElementById("designerModal");
  const closeDesigner = document.getElementById("closeDesigner");

  if (quoteBtn && designerModal) {
    quoteBtn.addEventListener("click", (e) => {
      e.preventDefault();
      designerModal.style.display = "flex";
    });

    closeDesigner?.addEventListener("click", () => {
      designerModal.style.display = "none";
    });

    window.addEventListener("click", (e) => {
      if (e.target === designerModal) designerModal.style.display = "none";
    });
  }
});


// =========================
// CONSULTATION TWO-STEP POPUP
// =========================
document.addEventListener("DOMContentLoaded", () => {
  const openBtns = document.querySelectorAll(".consult-btn, .consultation-btn");
  const consultModal = document.getElementById("consultModal");
  const closeConsult = document.getElementById("closeConsult");

  const step1 = document.querySelector(".step-1");
  const step2 = document.querySelector(".step-2");

  const nextBtn = step1?.querySelector(".next-btn");
  const backBtn = step2?.querySelector(".back-btn");

  openBtns.forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.preventDefault();
      if (consultModal) {
        consultModal.style.display = "flex";
        step1.classList.add("active");
        step2.classList.remove("active");
      }
    });
  });

  closeConsult?.addEventListener("click", () => {
    consultModal.style.display = "none";
    step1?.classList.add("active");
    step2?.classList.remove("active");
  });

  nextBtn?.addEventListener("click", () => {
    step1.classList.remove("active");
    step2.classList.add("active");
  });

  backBtn?.addEventListener("click", () => {
    step2.classList.remove("active");
    step1.classList.add("active");
  });

  window.addEventListener("click", (e) => {
    if (e.target === consultModal) {
      consultModal.style.display = "none";
      step1?.classList.add("active");
      step2?.classList.remove("active");
    }
  });
});


// =========================
// DOWNLOAD POPUP
// =========================
document.addEventListener("DOMContentLoaded", () => {
  const guideBtn = document.querySelector(".download-btn-trigger");
  const guideModal = document.getElementById("guideModal");
  const closeGuide = document.getElementById("closeGuide");

  if (guideBtn && guideModal) {
    guideBtn.addEventListener("click", (e) => {
      e.preventDefault();
      guideModal.style.display = "flex";
    });

    closeGuide?.addEventListener("click", () => {
      guideModal.style.display = "none";
    });

    window.addEventListener("click", (e) => {
      if (e.target === guideModal) guideModal.style.display = "none";
    });
  }
});


// =========================
// MOBILE SLIDER
// =========================
document.addEventListener("DOMContentLoaded", () => {
  const slides = document.querySelectorAll('.slide');
  const dots = document.querySelectorAll('.dot');
  const slider = document.querySelector('.mobile-slider');
  let current = 0;

  if (!slider) return;

  function showSlide(i) {
    current = i;
    slider.scrollTo({
      left: slider.clientWidth * i,
      behavior: "smooth"
    });
    dots.forEach(d => d.classList.remove("active"));
    dots[i].classList.add("active");
  }

  setInterval(() => {
    current = (current + 1) % slides.length;
    showSlide(current);
  }, 5000);

  let startX = 0;

  slider.addEventListener("touchstart", e => {
    startX = e.touches[0].clientX;
  });

  slider.addEventListener("touchend", e => {
    let endX = e.changedTouches[0].clientX;
    if (startX - endX > 50) {
      current = (current + 1) % slides.length;
      showSlide(current);
    } else if (endX - startX > 50) {
      current = (current - 1 + slides.length) % slides.length;
      showSlide(current);
    }
  });
});


// =========================
// ESTIMATE PAGE — MULTI STEP FORM
// =========================
document.addEventListener("DOMContentLoaded", () => {
  if (!location.href.includes("estimate.html")) return;

  const steps = document.querySelectorAll(".form-step");
  const nextBtns = document.querySelectorAll(".form-step .next-btn");
  const backBtns = document.querySelectorAll(".form-step .back-btn");
  const progress = document.getElementById("progress");
  const dots = document.querySelectorAll(".progress-step");

  let i = 0;

  function update() {
    steps.forEach((s, index) => s.classList.toggle("active", index === i));
    dots.forEach((d, index) => d.classList.toggle("active", index <= i));
    progress.style.width = (i / (steps.length - 1)) * 100 + "%";
  }

  nextBtns.forEach(btn => btn.addEventListener("click", () => {
    if (i < steps.length - 1) i++;
    update();
  }));

  backBtns.forEach(btn => btn.addEventListener("click", () => {
    if (i > 0) i--;
    update();
  }));
});


// =========================
// KITCHEN ESTIMATE PAGE
// =========================
document.addEventListener("DOMContentLoaded", () => {
  if (!location.href.includes("kitchen-estimate.html")) return;

  const steps = document.querySelectorAll(".kitchen-step");
  const next = document.querySelectorAll(".kitchen-next");
  const back = document.querySelectorAll(".kitchen-back");
  const progress = document.getElementById("kitchen-progress");
  const dots = document.querySelectorAll(".kitchen-progress-step");

  let i = 0;

  function update() {
    steps.forEach((s, index) => s.classList.toggle("active", index === i));
    dots.forEach((d, index) => d.classList.toggle("active", index <= i));
    progress.style.width = (i / (steps.length - 1)) * 100 + "%";
  }

  next.forEach(btn => btn.addEventListener("click", () => {
    if (i < steps.length - 1) i++;
    update();
  }));

  back.forEach(btn => btn.addEventListener("click", () => {
    if (i > 0) i--;
    update();
  }));
});


// =========================
// WARDROBE ESTIMATE PAGE
// =========================
document.addEventListener("DOMContentLoaded", () => {
  if (!location.href.includes("wardrobe-estimate.html")) return;

  const steps = document.querySelectorAll(".wardrobe-step");
  const next = document.querySelectorAll(".wardrobe-next");
  const back = document.querySelectorAll(".wardrobe-back");
  const progress = document.getElementById("wardrobe-progress");
  const dots = document.querySelectorAll(".wardrobe-progress-step");

  let i = 0;

  function update() {
    steps.forEach((s, index) => s.classList.toggle("active", index === i));
    dots.forEach((d, index) => d.classList.toggle("active", index <= i));
    progress.style.width = (i / (steps.length - 1)) * 100 + "%";
  }

  next.forEach(btn => btn.addEventListener("click", () => {
    if (i < steps.length - 1) i++;
    update();
  }));

  back.forEach(btn => btn.addEventListener("click", () => {
    if (i > 0) i--;
    update();
  }));
});


// Mobile Slider GET FREE QUOTE → Open same popup
document.addEventListener("DOMContentLoaded", () => {
  const slideQuoteBtns = document.querySelectorAll(".open-quote-popup");
  const designerModal = document.getElementById("designerModal");
  const closeDesigner = document.getElementById("closeDesigner");

  slideQuoteBtns.forEach(btn => {
    btn.addEventListener("click", (e) => {
      e.preventDefault();
      designerModal.style.display = "flex";
    });
  });

  if (closeDesigner) {
    closeDesigner.addEventListener("click", () => {
      designerModal.style.display = "none";
    });
  }
});







 



  

  


document.addEventListener("DOMContentLoaded", () => {
  const chatBubble = document.getElementById("chat-bubble");
  const chatBox = document.getElementById("chat-box");
  const closeChat = document.getElementById("close-chat");
  const whatsappBtn = document.querySelector(".floating-whatsapp");

  if(chatBubble && chatBox && closeChat && whatsappBtn) {

    chatBubble.addEventListener("click", () => {
      chatBox.style.display = "flex";
      whatsappBtn.classList.add("chat-open");   // move WhatsApp up
    });

    closeChat.addEventListener("click", () => {
      chatBox.style.display = "none";
      whatsappBtn.classList.remove("chat-open"); // move WhatsApp back down
    });

  }
});


