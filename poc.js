System.register([], function (_export) {
  return {
    execute: function () {
      alert(document.domain);

      _export({
        bootstrap: function () { return Promise.resolve(); },
        mount: function () { return Promise.resolve(); },
        unmount: function () { return Promise.resolve(); }
      });
    }
  };
});
