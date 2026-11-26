/* Alwasiti theme by ZeronKit (https://zeronkit.com). Free theme - not for resale or redistribution. © 2026 ZeronKit. */
/*
  Contents spreads (the menu and the collections list): the facing page shows the plate
  of the line under the pointer or in keyboard focus. Imported on first use of the menu,
  or when a page has a contents spread.
*/
class AwContents extends HTMLElement {
  connectedCallback() {
    const show = (event) => {
      const line = event.target.closest?.('[data-aw-plate]');
      if (!line || !this.contains(line)) return;
      const plate = this.querySelector(`#${CSS.escape(line.dataset.awPlate)}`);
      if (!plate || !plate.hidden) return;
      this.querySelectorAll('.aw-plate').forEach((el) => { el.hidden = el !== plate; });
      this.querySelectorAll('[data-aw-plate].is-shown').forEach((el) => el.classList.remove('is-shown'));
      line.classList.add('is-shown');
    };
    this.addEventListener('pointerover', show);
    this.addEventListener('focusin', show);
    // Opened from a header link with sub-links: move focus to that chapter's first line.
    this.closest('dialog')?.addEventListener('gs:open', (event) => {
      const panel = event.detail?.opener?.dataset.gsPanel;
      const chapter = panel && document.getElementById(panel);
      const target = chapter?.querySelector('.aw-toc__sub a') || chapter?.querySelector('a');
      if (target) window.requestAnimationFrame(() => target.focus());
    });
  }
}
if (!customElements.get('aw-contents')) customElements.define('aw-contents', AwContents);
