// ============================================
// jQuery toggle class
// ============================================
$(document).on("click", ".jtc", function () {
  var $trigger = $(this);
  var targetSelector = $trigger.attr("jtc");
  var toggleClass = $trigger.attr("tc");

  if (!toggleClass) return;

  if (targetSelector === "empty") {
    $trigger.toggleClass(toggleClass);
    return;
  }

  if (!targetSelector) return;

  $(targetSelector).toggleClass(toggleClass);
});

// jquery remove class
$(document).on("click", ".jrc", function () {
  var $trigger = $(this);
  var targetSelector = $trigger.attr("jrc");
  var removeClass = $trigger.attr("rc");

  if (!targetSelector || !removeClass) return;

  $(targetSelector).removeClass(removeClass);
});

// jquery add class
$(document).on("click", ".jac", function () {
  var $trigger = $(this);
  var targetSelector = $trigger.attr("jac");
  var addClass = $trigger.attr("ac");

  if (!targetSelector || !addClass) return;

  $(targetSelector).addClass(addClass);
});

// jquery add remove class custom code
$(document).on("click", ".jrac", function () {
  var $trigger = $(this);
  var targetSelector = $trigger.attr("jrac");
  var addClass = $trigger.attr("ac");
  var removeClass = $trigger.attr("rc");

  if (!targetSelector) return;

  var $target = $(targetSelector);
  if (!$target.length) return;

  if (removeClass) {
    $target.removeClass(removeClass);
  }

  if (addClass) {
    $target.addClass(addClass);
  }
});

// ============================================
// Chat Interface Button Functionality
// ============================================
(function() {
  // Theme Toggle
  var themeToggle = document.querySelector('.theme-toggle');
  if (themeToggle) {
    function setTheme(isLight) {
      if (isLight) {
        document.body.classList.add('light-theme');
        localStorage.setItem('theme', 'light');
      } else {
        document.body.classList.remove('light-theme');
        localStorage.setItem('theme', 'dark');
      }
    }

    var saved = localStorage.getItem('theme');
    if (saved === 'light') {
      setTheme(true);
    }

    themeToggle.addEventListener('click', function() {
      var isLight = document.body.classList.contains('light-theme');
      setTheme(!isLight);
    });
  }

  // Send Button
  var sendBtn = document.querySelector('.send-btn');
  var mainInput = document.querySelector('.main-input');

  function handleSend() {
    var text = mainInput ? mainInput.value.trim() : '';
    if (text) {
      console.log('Message sent:', text);
      mainInput.value = '';
      alert('Message sent: ' + text);
    } else {
      alert('Please type a message first!');
    }
  }

  if (sendBtn) {
    sendBtn.addEventListener('click', handleSend);
  }

  if (mainInput) {
    mainInput.addEventListener('keypress', function(e) {
      if (e.key === 'Enter') {
        handleSend();
      }
    });
  }

  // Filter Button
  var filterBtn = document.querySelector('.filter-btn');
  if (filterBtn) {
    filterBtn.addEventListener('click', function() {
      alert('Filter options clicked!');
    });
  }

  // Attach Button
  var attachBtn = document.querySelector('.attach-btn');
  if (attachBtn) {
    attachBtn.addEventListener('click', function() {
      alert('Attach file clicked!');
    });
  }

  // Menu Button
  var menuBtn = document.querySelector('.menu-btn');
  if (menuBtn) {
    menuBtn.addEventListener('click', function() {
      alert('Menu clicked!');
    });
  }
})();
