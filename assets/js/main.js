(function () {
  "use strict";

  var prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  /* 顶栏：离开顶部后加一层细边和浅阴影 ------------------------------- */
  var header = document.querySelector("[data-header]");
  if (header) {
    var headerTick = false;
    var paintHeader = function () {
      header.classList.toggle("is-scrolled", window.scrollY > 8);
      headerTick = false;
    };
    window.addEventListener("scroll", function () {
      if (headerTick) return;
      headerTick = true;
      window.requestAnimationFrame(paintHeader);
    }, { passive: true });
    paintHeader();
  }

  /* 移动端菜单：点外面、按 Esc 或跳转后都收起 -------------------------- */
  var menuToggle = document.querySelector(".menu-toggle");
  var mobileMenu = document.getElementById("mobile-menu");

  if (menuToggle && mobileMenu) {
    var setMenu = function (open, returnFocus) {
      mobileMenu.hidden = !open;
      menuToggle.setAttribute("aria-expanded", String(open));
      menuToggle.setAttribute("aria-label", open ? "关闭菜单" : "打开菜单");

      if (open) {
        var firstLink = mobileMenu.querySelector("a");
        if (firstLink) firstLink.focus();
      } else if (returnFocus) {
        menuToggle.focus();
      }
    };

    menuToggle.addEventListener("click", function () {
      setMenu(mobileMenu.hidden, false);
    });

    mobileMenu.addEventListener("click", function (event) {
      if (event.target.closest("a")) setMenu(false, false);
    });

    document.addEventListener("click", function (event) {
      if (mobileMenu.hidden) return;
      if (header && header.contains(event.target)) return;
      setMenu(false, false);
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && !mobileMenu.hidden) {
        event.preventDefault();
        setMenu(false, true);
      }
    });

    var desktopQuery = window.matchMedia("(min-width: 1021px)");
    var onBreakpoint = function (event) {
      if (event.matches && !mobileMenu.hidden) setMenu(false, false);
    };
    if (typeof desktopQuery.addEventListener === "function") {
      desktopQuery.addEventListener("change", onBreakpoint);
    } else if (typeof desktopQuery.addListener === "function") {
      desktopQuery.addListener(onBreakpoint);
    }
  }

  /* 入场：只给视口里的内容揭开遮罩；不支持或减少动效时直接显示 -------- */
  var revealItems = Array.prototype.slice.call(document.querySelectorAll("[data-reveal]"));

  if (prefersReducedMotion.matches || !("IntersectionObserver" in window)) {
    revealItems.forEach(function (item) {
      item.classList.add("is-visible");
    });
  } else {
    var revealObserver = new IntersectionObserver(function (entries, observer) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      });
    }, { rootMargin: "0px 0px -7% 0px", threshold: 0.08 });

    revealItems.forEach(function (item) {
      revealObserver.observe(item);
    });
  }

  /* 界面导览：真实按钮 semantics + 方向键 / Home / End ----------------- */
  var stage = document.querySelector("[data-tour-stage]");
  var tabs = Array.prototype.slice.call(document.querySelectorAll("[data-tour]"));
  var screens = Array.prototype.slice.call(document.querySelectorAll("[data-screen]"));

  if (stage && tabs.length && screens.length) {
    var order = tabs.map(function (tab) {
      return tab.getAttribute("data-tour");
    });
    var currentNumber = stage.querySelector("[data-tour-current]");
    var prevButton = stage.querySelector("[data-tour-prev]");
    var nextButton = stage.querySelector("[data-tour-next]");
    var currentIndex = 0;

    var selectScreen = function (nextIndex, options) {
      var settings = options || {};
      var count = order.length;
      currentIndex = ((nextIndex % count) + count) % count;
      var activeName = order[currentIndex];

      tabs.forEach(function (tab, index) {
        var isActive = index === currentIndex;
        tab.setAttribute("aria-selected", String(isActive));
        tab.tabIndex = isActive ? 0 : -1;
      });

      screens.forEach(function (screen) {
        var isActive = screen.getAttribute("data-screen") === activeName;
        screen.hidden = !isActive;
        screen.classList.remove("is-active");

        if (isActive) {
          // Force the entrance animation to restart when revisiting a screen.
          void screen.offsetWidth;
          screen.classList.add("is-active");
        }
      });

      stage.setAttribute("data-tone", activeName);
      if (currentNumber) {
        currentNumber.textContent = String(currentIndex + 1).padStart(2, "0");
      }

      if (settings.focus) {
        tabs[currentIndex].focus({ preventScroll: true });
      }

      if (settings.reveal) {
        var rect = stage.getBoundingClientRect();
        var headerOffset = 88;
        var stageIsAbove = rect.top < headerOffset;
        var stageIsBelow = rect.bottom > window.innerHeight;
        if (stageIsAbove || (stageIsBelow && rect.height > window.innerHeight - headerOffset)) {
          stage.scrollIntoView({
            behavior: prefersReducedMotion.matches ? "auto" : "smooth",
            block: "start"
          });
        }
      }
    };

    tabs.forEach(function (tab, index) {
      tab.addEventListener("click", function () {
        selectScreen(index);
      });

      tab.addEventListener("keydown", function (event) {
        var target = null;
        if (event.key === "ArrowRight" || event.key === "ArrowDown") target = currentIndex + 1;
        if (event.key === "ArrowLeft" || event.key === "ArrowUp") target = currentIndex - 1;
        if (event.key === "Home") target = 0;
        if (event.key === "End") target = order.length - 1;
        if (target === null) return;
        event.preventDefault();
        selectScreen(target, { focus: true });
      });
    });

    if (prevButton) {
      prevButton.addEventListener("click", function () {
        selectScreen(currentIndex - 1, { reveal: true });
      });
    }

    if (nextButton) {
      nextButton.addEventListener("click", function () {
        selectScreen(currentIndex + 1, { reveal: true });
      });
    }

    // After the page has loaded, quietly warm the remaining five screenshots
    // so switching tabs never waits on the network.
    var warmScreens = function () {
      screens.forEach(function (screen) {
        var image = screen.querySelector("img");
        if (!image) return;
        var preload = new Image();
        preload.src = image.currentSrc || image.src;
      });
    };
    if ("requestIdleCallback" in window) {
      window.requestIdleCallback(warmScreens, { timeout: 2400 });
    } else {
      window.setTimeout(warmScreens, 900);
    }
  }

  /* SHA-256 复制：安全上下文用 Clipboard API，否则退回选择复制 ------- */
  var copyButton = document.querySelector("[data-copy-target]");

  if (copyButton) {
    var copyTargetId = copyButton.getAttribute("data-copy-target");
    var copyTarget = copyTargetId ? document.getElementById(copyTargetId) : null;
    var copyLabel = copyButton.querySelector("span");
    var copyBox = copyButton.closest(".hash-box");
    var copyStatus = copyBox ? copyBox.querySelector(".copy-status") : null;
    var copyResetTimer = null;

    var legacyCopy = function (text) {
      var helper = document.createElement("textarea");
      helper.value = text;
      helper.setAttribute("readonly", "");
      helper.setAttribute("aria-hidden", "true");
      helper.style.position = "fixed";
      helper.style.top = "0";
      helper.style.left = "-9999px";
      helper.style.opacity = "0";
      document.body.appendChild(helper);
      helper.select();
      helper.setSelectionRange(0, helper.value.length);
      var copied = false;
      try {
        copied = document.execCommand("copy");
      } catch (error) {
        copied = false;
      }
      document.body.removeChild(helper);
      return copied;
    };

    var showCopyFeedback = function (message, label, ok) {
      if (copyLabel) copyLabel.textContent = label;
      if (copyStatus) copyStatus.textContent = message;
      copyButton.classList.toggle("is-copied", ok);
      window.clearTimeout(copyResetTimer);
      copyResetTimer = window.setTimeout(function () {
        if (copyLabel) copyLabel.textContent = "复制";
        if (copyStatus) copyStatus.textContent = "";
        copyButton.classList.remove("is-copied");
      }, 2600);
    };

    copyButton.addEventListener("click", function () {
      if (!copyTarget) return;
      var hash = copyTarget.textContent.trim();

      var fallback = function () {
        var copied = legacyCopy(hash);
        if (copied) {
          showCopyFeedback("SHA-256 已复制到剪贴板。", "已复制", true);
        } else {
          showCopyFeedback("浏览器没有允许自动复制，请手动选中上方文字。", "请手动复制", false);
        }
      };

      if (navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
        navigator.clipboard.writeText(hash).then(function () {
          showCopyFeedback("SHA-256 已复制到剪贴板。", "已复制", true);
        }).catch(fallback);
      } else {
        fallback();
      }
    });
  }
})();
