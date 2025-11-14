document.addEventListener('DOMContentLoaded', function() {
    // Auto-close alerts after 5 seconds
    setTimeout(function() {
      document.querySelectorAll('.alert').forEach(function(alert) {
        if (alert.querySelector('.btn-close')) {
          alert.querySelector('.btn-close').click();
        }
      });
    }, 5000);
  });