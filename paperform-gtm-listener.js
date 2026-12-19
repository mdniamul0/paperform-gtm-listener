/* Paperform listener by MD Niamul - mdniamul.com */
(function () {
  if (window.__mdnPaperformBasic) return; // tag added twice: run once
  window.__mdnPaperformBasic = true;
  window.dataLayer = window.dataLayer || [];

  var EVENT_NAME = 'paperform_submit';
  var seen = {};

  // Paperform's embed script fires a PaperformSubmission event on the form
  // iframe after a submission is saved. It only listens to messages from
  // its own iframe, so a fake message from another site cannot trigger it.
  document.addEventListener('PaperformSubmission', function (e) {
    var d = (e && e.detail && typeof e.detail === 'object') ? e.detail : {};
    var formId = d.form_id ? String(d.form_id) : '';
    var key = d.submission_id ? 's:' + d.submission_id : 'f:' + formId;
    var now = new Date().getTime();
    if (seen[key] && now - seen[key] < 3000) return; // same submit seen twice
    seen[key] = now;
    window.dataLayer.push({
      event: EVENT_NAME,
      form_id: formId,
      page_path: window.location.pathname
    });
  }, true);
})();
