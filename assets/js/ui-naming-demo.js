(function () {
  var root = document.querySelector(".post");
  if (!root) return;

  function on(sel, type, fn) {
    root.querySelectorAll(sel).forEach(function (el) {
      el.addEventListener(type, fn);
    });
  }

  on("[data-ui-toast-btn]", "click", function (e) {
    var toast = e.currentTarget
      .closest(".ui-demo")
      .querySelector("[data-ui-toast]");
    if (!toast) return;
    toast.classList.add("is-on");
    clearTimeout(toast._hide);
    toast._hide = setTimeout(function () {
      toast.classList.remove("is-on");
    }, 2000);
  });

  on("[data-toast-btn]", "click", function (e) {
    var toast = e.currentTarget
      .closest(".ui-demo")
      .querySelector("[data-toast]");
    if (!toast) return;
    toast.classList.remove("is-on", "is-popping");
    void toast.offsetWidth;
    toast.classList.add("is-on", "is-popping");
    clearTimeout(toast._hide);
    toast.addEventListener(
      "animationend",
      function (e) {
        if (e.animationName !== "ui-toast-pop") return;
        toast.classList.remove("is-popping");
      },
      { once: true },
    );
    toast._hide = setTimeout(function () {
      toast.classList.remove("is-popping");
      requestAnimationFrame(function () {
        toast.classList.remove("is-on");
      });
    }, 2200);
  });

  on("[data-snackbar-btn]", "click", function () {
    var bar = root.querySelector("[data-snackbar]");
    if (!bar) return;
    bar.classList.add("is-on");
    clearTimeout(bar._hide);
    bar._hide = setTimeout(function () {
      bar.classList.remove("is-on");
    }, 2800);
  });

  on("[data-snackbar-undo]", "click", function () {
    var bar = root.querySelector("[data-snackbar]");
    if (bar) bar.classList.remove("is-on");
  });

  on("[data-chip-filter]", "click", function (e) {
    e.currentTarget.classList.toggle("is-on");
    var demo = e.currentTarget.closest(".ui-demo");
    var hint = demo.querySelector("[data-chip-filter-hint]");
    if (!hint) return;
    var selected = [];
    demo.querySelectorAll("[data-chip-filter].is-on").forEach(function (el) {
      selected.push(el.textContent);
    });
    hint.textContent = selected.length
      ? selected.join(", ")
      : "선택된 필터 없음";
  });

  on("[data-chip-enter]", "keydown", function (e) {
    var input = e.currentTarget;
    var field = input.closest("[data-chip-field]");
    if (e.key === "Enter") {
      e.preventDefault();
      var value = input.value.replace(/^\s+|\s+$/g, "");
      if (!value) return;
      var chip = document.createElement("span");
      chip.className = "ui-demo-chip ui-demo-chip-token";
      chip.appendChild(document.createTextNode(value));
      var btn = document.createElement("button");
      btn.type = "button";
      btn.setAttribute("data-chip-remove", "");
      btn.setAttribute("aria-label", "삭제");
      btn.appendChild(document.createTextNode("×"));
      chip.appendChild(btn);
      field.insertBefore(chip, input);
      input.value = "";
      return;
    }
    if (e.key !== "Backspace" && e.key !== "Delete") return;
    if (input.value.length) return;
    var tokens = field.querySelectorAll(".ui-demo-chip-token");
    if (!tokens.length) return;
    e.preventDefault();
    tokens[tokens.length - 1].remove();
  });

  root.addEventListener("click", function (e) {
    var btn = e.target.closest("[data-chip-remove]");
    if (!btn || !root.contains(btn)) return;
    var chip = btn.closest(".ui-demo-chip-token");
    if (chip) chip.remove();
  });

  (function () {
    var frame = root.querySelector("[data-carousel-frame]");
    var track = root.querySelector("[data-carousel-track]");
    var dotsWrap = root.querySelector("[data-carousel-dots]");
    if (!frame || !track || !dotsWrap) return;

    var slides = Array.prototype.slice.call(
      track.querySelectorAll(".ui-demo-slide"),
    );
    var real = slides.length;
    if (!real) return;
    var dots = Array.prototype.slice.call(
      dotsWrap.querySelectorAll(".ui-demo-carousel-dot"),
    );
    var firstClone = slides[0].cloneNode(true);
    var lastClone = slides[real - 1].cloneNode(true);
    firstClone.setAttribute("aria-hidden", "true");
    lastClone.setAttribute("aria-hidden", "true");
    track.insertBefore(lastClone, slides[0]);
    track.appendChild(firstClone);

    var index = 1;
    var busy = false;
    var timer = 0;
    var doneTimer = 0;
    var pid = null;
    var x0 = 0;
    var y0 = 0;
    var dx = 0;
    var axis = "";

    function width() {
      return frame.clientWidth || 1;
    }

    function apply(offset) {
      track.style.transform =
        "translateX(" + (-index * width() + (offset || 0)) + "px)";
    }

    function currentReal() {
      if (index === 0) return real - 1;
      if (index === real + 1) return 0;
      return index - 1;
    }

    function syncDots() {
      var current = currentReal();
      dots.forEach(function (dot, i) {
        dot.classList.toggle("is-on", i === current);
      });
    }

    function snap(i) {
      track.style.transition = "none";
      index = i;
      apply(0);
      void track.offsetWidth;
      track.style.transition = "";
      syncDots();
    }

    function arm() {
      clearTimeout(timer);
      timer = setTimeout(function () {
        move(1);
      }, 3000);
    }

    function onMoved() {
      clearTimeout(doneTimer);
      doneTimer = 0;
      if (index === 0) snap(real);
      else if (index === real + 1) snap(1);
      busy = false;
      arm();
    }

    function move(step) {
      if (!step || busy) return;
      busy = true;
      clearTimeout(timer);
      clearTimeout(doneTimer);
      index += step;
      track.style.transition = "";
      apply(0);
      syncDots();
      doneTimer = setTimeout(onMoved, 320);
    }

    function goTo(target) {
      var cur = currentReal();
      if (target === cur) return;
      var fwd = (target - cur + real) % real;
      var back = (cur - target + real) % real;
      if (fwd <= back) move(fwd);
      else move(-back);
    }

    snap(1);
    arm();
    window.addEventListener("resize", function () {
      snap(index);
    });

    dots.forEach(function (dot, i) {
      dot.addEventListener("click", function (e) {
        e.stopPropagation();
        goTo(i);
      });
    });

    frame.addEventListener("pointerdown", function (e) {
      if (e.target.closest(".ui-demo-carousel-dot")) return;
      if (busy || pid !== null) return;
      pid = e.pointerId;
      x0 = e.clientX;
      y0 = e.clientY;
      dx = 0;
      axis = "";
      clearTimeout(timer);
    });

    frame.addEventListener("pointermove", function (e) {
      if (e.pointerId !== pid) return;
      var mx = e.clientX - x0;
      var my = e.clientY - y0;
      if (!axis) {
        if (Math.abs(mx) < 8 && Math.abs(my) < 8) return;
        axis = Math.abs(mx) > Math.abs(my) ? "x" : "y";
        if (axis === "x") {
          track.style.transition = "none";
          try {
            frame.setPointerCapture(pid);
          } catch (err) {}
        }
      }
      if (axis !== "x") return;
      dx = mx;
      apply(dx);
    });

    function endPointer(e) {
      if (e.pointerId !== pid) return;
      pid = null;
      if (axis !== "x") {
        arm();
        axis = "";
        dx = 0;
        return;
      }
      var threshold = Math.min(40, width() * 0.15);
      if (dx <= -threshold) move(1);
      else if (dx >= threshold) move(-1);
      else {
        busy = true;
        clearTimeout(doneTimer);
        track.style.transition = "";
        apply(0);
        doneTimer = setTimeout(onMoved, 320);
      }
      axis = "";
      dx = 0;
    }

    frame.addEventListener("pointerup", endPointer);
    frame.addEventListener("pointercancel", endPointer);
  })();

  on("[data-lego-btn]", "click", function () {
    var stage = root.querySelector("[data-lego]");
    if (!stage) return;
    stage.classList.add("is-skeleton");
    clearTimeout(stage._show);
    stage._show = setTimeout(function () {
      stage.classList.remove("is-skeleton");
    }, 1500);
  });

  function playBurgerMorph(stage) {
    if (!stage) return;
    clearTimeout(stage._hold);

    var icon = stage.querySelector(".ui-demo-burger-morph-icon");
    var img = stage.querySelector(".ui-demo-burger-morph-img");
    [icon, img].forEach(function (el) {
      if (!el) return;
      el.style.transition = "none";
    });
    stage.classList.remove("is-grow");
    void stage.offsetWidth;
    [icon, img].forEach(function (el) {
      if (!el) return;
      el.style.transition = "";
    });

    requestAnimationFrame(function () {
      requestAnimationFrame(function () {
        stage.classList.add("is-grow");
        stage._hold = setTimeout(function () {
          stage.classList.remove("is-grow");
        }, 1800);
      });
    });
  }

  var burgerMorph = root.querySelector("[data-burger-morph]");
  if (burgerMorph) playBurgerMorph(burgerMorph);

  root.addEventListener("click", function (e) {
    var btn = e.target.closest("[data-burger-morph-btn]");
    if (!btn || !root.contains(btn)) return;
    playBurgerMorph(root.querySelector("[data-burger-morph]"));
  });

  on("[data-burger-btn]", "click", function (e) {
    var box = e.currentTarget.closest(".ui-demo-burger");
    var open = box.classList.toggle("is-open");
    e.currentTarget.setAttribute("aria-expanded", open ? "true" : "false");
  });
})();
