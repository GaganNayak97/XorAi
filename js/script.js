// ============================================
// jQuery toggle class (existing functionality)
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
// XorAI - Full Functional Webapp
// ============================================
(function() {
  'use strict';

  // --- Elements ---
  var themeToggle = document.getElementById('themeToggle');
  var themeBtnSidebar = document.getElementById('themeBtnSidebar');
  var sidebarThemeText = document.getElementById('sidebarThemeText');
  var sendBtn = document.getElementById('sendBtn');
  var mainInput = document.getElementById('mainInput');
  var attachBtn = document.getElementById('attachBtn');
  var fileInput = document.getElementById('fileInput');
  var filterBtn = document.getElementById('filterBtn');
  var filterPanel = document.getElementById('filterPanel');
  var closeFilter = document.getElementById('closeFilter');
  var cancelFilter = document.getElementById('cancelFilter');
  var applyFilter = document.getElementById('applyFilter');
  var menuBtn = document.getElementById('menuBtn');
  var closeSidebar = document.getElementById('closeSidebar');
  var sidebarOverlay = document.getElementById('sidebarOverlay');
  var sidebar = document.getElementById('sidebar');
  var chatMessages = document.getElementById('chatMessages');
  var fileCountBadge = document.getElementById('fileCountBadge');
  var filesStack = document.getElementById('filesStack');
  var toast = document.getElementById('toast');
  var searchInput = document.getElementById('searchInput');

  // --- State ---
  var uploadedFiles = [];
  var isLightTheme = localStorage.getItem('theme') === 'light';
  var filters = {
    summarize: false,
    rephrase: false,
    convert: false,
    analyze: false
  };

  // --- Theme Functions ---
  function setTheme(light) {
    isLightTheme = light;
    if (light) {
      document.body.classList.add('light-theme');
      localStorage.setItem('theme', 'light');
      sidebarThemeText.textContent = 'Dark Mode';
    } else {
      document.body.classList.remove('light-theme');
      localStorage.setItem('theme', 'dark');
      sidebarThemeText.textContent = 'Light Mode';
    }
  }

  // Initialize theme
  setTheme(isLightTheme);

  themeToggle.addEventListener('click', function() {
    setTheme(!isLightTheme);
    showToast('Theme switched to ' + (isLightTheme ? 'Light' : 'Dark') + ' Mode');
  });

  themeBtnSidebar.addEventListener('click', function() {
    setTheme(!isLightTheme);
    // Close sidebar after toggle
    closeSidebarMenu();
  });

  // --- Sidebar Functions ---
  function openSidebar() {
    sidebar.classList.add('open');
    sidebarOverlay.classList.add('open');
  }

  function closeSidebarMenu() {
    sidebar.classList.remove('open');
    sidebarOverlay.classList.remove('open');
  }

  menuBtn.addEventListener('click', openSidebar);
  closeSidebar.addEventListener('click', closeSidebarMenu);
  sidebarOverlay.addEventListener('click', closeSidebarMenu);

  // --- Filter Panel Functions ---
  function openFilter() {
    filterPanel.classList.add('open');
  }

  function closeFilterPanel() {
    filterPanel.classList.remove('open');
  }

  filterBtn.addEventListener('click', openFilter);
  closeFilter.addEventListener('click', closeFilterPanel);
  cancelFilter.addEventListener('click', closeFilterPanel);

  // Filter checkboxes
  var filterCheckboxes = document.querySelectorAll('.filter-option input[type="checkbox"]');
  filterCheckboxes.forEach(function(cb) {
    cb.addEventListener('change', function() {
      var label = cb.parentElement.textContent.trim().toLowerCase();
      if (label.includes('summarize')) filters.summarize = cb.checked;
      if (label.includes('rephrase')) filters.rephrase = cb.checked;
      if (label.includes('convert')) filters.convert = cb.checked;
      if (label.includes('analyze')) filters.analyze = cb.checked;
    });
  });

  applyFilter.addEventListener('click', function() {
    var activeFilters = Object.keys(filters).filter(function(k) { return filters[k]; });
    closeFilterPanel();
    if (activeFilters.length > 0) {
      showToast('Filters applied: ' + activeFilters.join(', '));
    } else {
      showToast('No filters selected');
    }
  });

  // --- File Upload Functions ---
  attachBtn.addEventListener('click', function() {
    fileInput.click();
  });

  fileInput.addEventListener('change', function(e) {
    var files = Array.from(e.target.files);
    if (files.length === 0) return;

    files.forEach(function(file) {
      uploadedFiles.push({
        name: file.name,
        size: file.size,
        type: file.type,
        id: Date.now() + Math.random()
      });
    });

    updateFileUI();
    showToast(uploadedFiles.length + ' file(s) uploaded');
  });

  function updateFileUI() {
    fileCountBadge.textContent = uploadedFiles.length + ' files';
    
    // Update files stack visual
    if (uploadedFiles.length > 0) {
      filesStack.style.opacity = '1';
    } else {
      filesStack.style.opacity = '0.08';
    }
  }

  function removeFile(index) {
    uploadedFiles.splice(index, 1);
    updateFileUI();
    showToast('File removed');
  }

  // --- Send Message Functions ---
  function addMessage(text, type) {
    var msgDiv = document.createElement('div');
    msgDiv.className = 'message ' + type;
    var time = new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'});

    var contentDiv = document.createElement('div');
    contentDiv.className = 'message-content';
    contentDiv.textContent = text;

    var metaDiv = document.createElement('div');
    metaDiv.className = 'message-meta';
    metaDiv.textContent = type === 'user' ? 'You • ' + time : 'XorAI • ' + time;

    msgDiv.appendChild(contentDiv);
    msgDiv.appendChild(metaDiv);
    chatMessages.appendChild(msgDiv);
    chatMessages.scrollTop = chatMessages.scrollHeight;

    return msgDiv;
  }

  function showTyping() {
    var typingDiv = document.createElement('div');
    typingDiv.className = 'message ai loading';
    typingDiv.innerHTML = '<div class="typing"><span></span><span></span><span></span></div>';
    chatMessages.appendChild(typingDiv);
    chatMessages.scrollTop = chatMessages.scrollHeight;
    return typingDiv;
  }

  function removeTyping(el) {
    if (el && el.parentElement) {
      el.parentElement.removeChild(el);
    }
  }

  function processMessage(text) {
    // Add user message
    addMessage(text, 'user');
    mainInput.value = '';

    // Show typing
    var typingEl = showTyping();

    // Simulate AI processing
    setTimeout(function() {
      removeTyping(typingEl);

      var response = generateAIResponse(text, uploadedFiles);
      addMessage(response, 'ai');
    }, 1500);
  }

  function generateAIResponse(text, files) {
    var response = "";

    if (files.length > 0) {
      response = "I've processed " + files.length + " file(s): " + files.map(function(f) { return f.name; }).join(', ') + ".\n\n";
    }

    if (filters.summarize) {
      response += "📋 Summary: Based on your input \"" + text + "\", here's a concise summary of the key points.\n\n";
    }
    if (filters.rephrase) {
      response += "🔄 Rephrased: " + text + " can be expressed differently as shown above.\n\n";
    }
    if (filters.convert) {
      response += "🔄 Converted: Your request has been converted into the requested format.\n\n";
    }
    if (filters.analyze) {
      response += "📊 Analysis: Detailed analysis of your input has been completed.\n\n";
    }

    if (!filters.summarize && !filters.rephrase && !filters.convert && !filters.analyze) {
      response = "I received your message: \"" + text + "\". How would you like me to help you with this? You can use filters to summarize, rephrase, convert, or analyze your content.";
    }

    return response;
  }

  sendBtn.addEventListener('click', function() {
    var text = mainInput.value.trim();
    if (!text) {
      showToast('Please type a message first!');
      return;
    }
    processMessage(text);
  });

  mainInput.addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
      var text = mainInput.value.trim();
      if (!text) return;
      processMessage(text);
    }
  });

  // --- Search Functions ---
  searchInput.addEventListener('input', function(e) {
    var query = e.target.value.toLowerCase();
    var messages = chatMessages.querySelectorAll('.message');
    messages.forEach(function(msg) {
      var text = msg.textContent.toLowerCase();
      if (text.includes(query) || query === '') {
        msg.style.display = 'flex';
      } else {
        msg.style.display = 'none';
      }
    });
  });

  // --- Toast Function ---
  function showToast(message) {
    toast.textContent = message;
    toast.classList.add('show');
    setTimeout(function() {
      toast.classList.remove('show');
    }, 3000);
  }

  // --- Initial Welcome Message ---
  setTimeout(function() {
    addMessage("Hello! I'm XorAI. Upload files and give me any task - I'll summarize, rephrase, convert, or analyze them in seconds.", 'ai');
  }, 500);

})();
