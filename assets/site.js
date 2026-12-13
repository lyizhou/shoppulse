(function () {
  var config = window.SHOPPULSE || {};

  document.querySelectorAll('[data-store-link]').forEach(function (node) {
    if (config.storeUrl && config.storeUrl !== '#') {
      node.setAttribute('href', config.storeUrl);
      node.setAttribute('target', '_blank');
      node.setAttribute('rel', 'noopener noreferrer');
    }
  });

  document.querySelectorAll('[data-checkout]').forEach(function (node) {
    var plan = node.getAttribute('data-checkout');
    var url = plan === 'lifetime' ? config.checkoutLifetimeUrl : plan === 'monthly' ? config.checkoutMonthlyUrl : '';
    if (url) {
      node.setAttribute('href', url);
      node.setAttribute('target', '_blank');
      node.setAttribute('rel', 'noopener noreferrer');
    } else {
      node.setAttribute('href', '#pricing');
    }
  });

  document.querySelectorAll('[data-support]').forEach(function (node) {
    var email = config.supportEmail || 'support@shoppulse.app';
    node.textContent = email;
    if (node.tagName === 'A') node.setAttribute('href', 'mailto:' + email);
  });

  document.querySelectorAll('[data-year]').forEach(function (node) {
    node.textContent = new Date().getFullYear();
  });
})();
