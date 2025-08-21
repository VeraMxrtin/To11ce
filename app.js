// JAVASCRIPT DEL FORMULARIO DE CONTACTO Y
console.log("✅ app.js cargado correctamente");

// 🚀 Contact Form
document.getElementById("contact-form").addEventListener("submit", async function(e) {
  e.preventDefault();

  const data = {
    name: document.getElementById("contact-name").value,
    email: document.getElementById("contact-email").value,
    subject: document.getElementById("contact-subject").value,
    message: document.getElementById("contact-message").value,
  };

  try {
    const response = await fetch("https://hook.us2.make.com/nmonu8iybpslr0kvxjmmndw4ndx8im3l", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data)
    });

    if (response.ok) {
      showCustomAlert("Mensaje enviado exitosamente ", "success");
      document.getElementById("contact-form").reset();
    } else {
      showCustomAlert("Error al enviar el mensaje ", "error");
    }
  } catch (error) {
    showCustomAlert("Error de conexión ", "error");
  }
});

// Alerta custom (con estilos inline, sin depender de Tailwind)
function showCustomAlert(message, type) {
  const alert = document.createElement("div");
  alert.textContent = message;

  // estilos básicos
  alert.style.position = "fixed";
  alert.style.bottom = "20px";
  alert.style.right = "20px";
  alert.style.padding = "12px 20px";
  alert.style.borderRadius = "8px";
  alert.style.fontWeight = "bold";
  alert.style.color = "white";
  alert.style.zIndex = "9999";
  alert.style.boxShadow = "0 4px 10px rgba(0,0,0,0.3)";
  alert.style.fontSize = "14px";

  // color segun éxito/error
  alert.style.backgroundColor = type === "success" ? "#e67913ff" : "#000000ff"; 

  document.body.appendChild(alert);

  // desaparecer después de 3s
  setTimeout(() => {
    alert.style.transition = "opacity 0.5s";
    alert.style.opacity = "0";
    setTimeout(() => alert.remove(), 500);
  }, 2000);
}// FINAL DE FORMU CONTACTO

// newsletter.js ESTATICO ESTATICO
const form = document.getElementById("newsletter-form");
const messageContainer = document.getElementById("message-container");
const messageBox = document.getElementById("newsletter-message");

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const email = document.getElementById("newsletter-email").value;

  // Aquí va tu fetch a Make o API
  fetch("TU_URL_DE_MAKE", {
    method: "POST",
    body: JSON.stringify({ email }),
    headers: { "Content-Type": "application/json" },
  })
  .then((res) => res.ok ? "success" : "error")
  .then((type) => {
    // Configura el mensaje
    messageBox.textContent = type === "success" ? "¡Suscripción exitosa!" : "Ocurrió un error, intenta nuevamente";
    messageBox.className = ""; // Limpia clases
    messageBox.classList.add(
  "inline-block",
  "px-6",
  "py-2",
  "rounded-lg",
  "font-semibold",
  "shadow-md",
  "text-white",
  "opacity-0",
  "transition-opacity",
  "duration-500",
  type === "success" 
    ? "bg-black border border-[#FF6600]" // Fondo negro, borde anaranjado
    : "bg-red-600" // Error sigue igual
);

    // Abrir espacio y mostrar
    messageContainer.style.maxHeight = messageBox.scrollHeight + 12 + "px"; // 12 = padding extra
    setTimeout(() => {
      messageBox.style.opacity = 1;
    }, 50);

    // Desaparece después de 3s
    setTimeout(() => {
      messageBox.style.opacity = 0;
      setTimeout(() => { messageContainer.style.maxHeight = "0"; }, 500);
    }, 3000);
  })
  .catch(() => alert("Error en la conexión"));
}); // final del FORM NEWSLETTER ESTATICO

// INICIO DEL FORM NEWSLETTER FLOTANTE 
document.addEventListener("DOMContentLoaded", function () {
  const form = document.getElementById("popup-newsletter-form");
  const emailInput = document.getElementById("popup-newsletter-email");
  const messageBox = document.getElementById("popup-newsletter-message");
  const popup = document.getElementById("newsletter-popup");
  const closeBtn = document.getElementById("close-popup");

  // 🔹 TU URL DEL WEBHOOK DE MAKE
  const MAKE_WEBHOOK_URL = "https://hook.us2.make.com/rgqhmuc3krk9q16kaujbotucshfdsv65"; // <-- cámbiala por la tuya

  // Cerrar popup
  closeBtn.addEventListener("click", () => {
    popup.classList.add("hidden");
  });

  // Manejo del formulario
  form.addEventListener("submit", async function (e) {
    e.preventDefault();

    const email = emailInput.value.trim();

    if (!email) {
      showMessage("Por favor, ingresa un correo válido.", "error");
      return;
    }

    try {
      // 🔹 Enviar el email a Make
      const response = await fetch(MAKE_WEBHOOK_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ email: email })
      });

      if (!response.ok) {
        throw new Error("Error en la petición a Make");
      }

      showMessage("¡Suscripción exitosa!", "success");
      form.reset();

    } catch (error) {
      console.error("Error:", error);
      showMessage("Error al suscribirse.", "error");
    }
  });

  // Función para mostrar mensajes
  function showMessage(text, type) {
    messageBox.textContent = text;
    messageBox.classList.remove("hidden");

    if (type === "success") {
      messageBox.classList.add("bg-[#FF6600]", "text-white");
    } else {
      messageBox.classList.add("bg-black-600", "text-white");
    }

    // Se oculta en 3s
    setTimeout(() => {
      messageBox.classList.add("hidden");
      messageBox.classList.remove("bg-[#FF6600]", "bg-red-600", "text-white");
    }, 3000);
  }
});
// FINL DEL FORM NEWSLETTER FLOTANTE


// Mostrar popup después de 10s
setTimeout(() => {
    const popup = document.getElementById('newsletter-popup');
    popup.classList.remove('hidden');
}, 10000);

// Cerrar popup
document.getElementById('close-popup').addEventListener('click', () => {
    document.getElementById('newsletter-popup').classList.add('hidden');
});

        // Filter buttons - this would be connected to actual filtering functionality
        const filterButtons = document.querySelectorAll('.filter-btn');
        
        filterButtons.forEach(button => {
            button.addEventListener('click', () => {
                filterButtons.forEach(btn => {
                    btn.classList.remove('bg-vibrant-orange', 'text-deep-black');
                    if (btn.classList.contains('category-tech')) {
                        btn.classList.add('text-vibrant-orange');
                        btn.classList.remove('text-metallic-silver');
                    } else if (btn.classList.contains('category-makeup')) {
                        btn.classList.add('text-metallic-silver');
                        btn.classList.remove('text-vibrant-orange');
                    }
                });
                
                if (button.textContent.trim() === 'Todo') {
                    button.classList.add('bg-vibrant-orange', 'text-deep-black');
                    button.classList.remove('text-vibrant-orange', 'text-metallic-silver');
                } else {
                    button.classList.remove('text-vibrant-orange', 'text-metallic-silver');
                    button.classList.add('bg-vibrant-orange', 'text-deep-black');
                }
            });
        });
    
        // JS PARA LAS PREGUNTAS
         document.querySelectorAll(".faq-question").forEach(button => {
        button.addEventListener("click", () => {
            const answer = button.nextElementSibling; // El div con la respuesta
            const icon = button.querySelector("i");

            // Cerrar otros FAQ si quieres que solo uno se abra
            document.querySelectorAll(".faq-answer").forEach(ans => {
                if (ans !== answer) {
                    ans.classList.add("hidden");
                    ans.previousElementSibling.querySelector("i").classList.remove("rotate-180");
                }
            });

            // Toggle de este FAQ
            answer.classList.toggle("hidden");
            icon.classList.toggle("rotate-180");
        });
    });

    // efectopara bajar a otra seccion
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener("click", function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute("href"));

        // Efecto animación
        target.classList.add("opacity-0", "transition", "duration-700");
        target.scrollIntoView({ behavior: "smooth", block: "start" });
        setTimeout(() => {
        target.classList.remove("opacity-0");
        }, 400); // tiempo del scroll
    });
    });