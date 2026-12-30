window.__ModuleLoader__.load({id:'dsh-plugin-composable-workforce',factory:(require)=>{var module={exports:{}};var exports=module.exports;
const sheet=document.createElement('style');sheet.dataset.plugin='composable-workforce';sheet.textContent="/* src/ui/object-settings-transfer.css */\n.wf-root .wf-settings-transfer {\n  display: flex;\n  flex: 0 0 auto;\n  align-items: center;\n  flex-wrap: wrap;\n  gap: 6px;\n  max-width: 100%;\n  min-width: 0;\n}\n.wf-root .wf-settings-transfer-error {\n  flex-basis: 100%;\n  max-width: 280px;\n  color: var(--wf-red);\n  font: var(--dsw-font-xxs-12);\n  overflow-wrap: anywhere;\n}\n\n/* src/ui/team-org-chart.css */\n.wf-team-org {\n  position: relative;\n  width: 100%;\n  min-width: 0;\n  max-width: 100%;\n  overflow: hidden;\n  border: 1px solid var(--dsw-alias-border-l2);\n  border-radius: 12px;\n  background: var(--wf-panel);\n}\n.wf-team-org-viewport {\n  width: 100%;\n  height: clamp(300px, 42vh, 560px);\n  overflow: hidden;\n  cursor: grab;\n  touch-action: none;\n  outline-offset: -3px;\n}\n.wf-team-org-viewport.is-panning {\n  cursor: grabbing;\n  user-select: none;\n}\n.wf-root .wf-team-org .wf-team-org-viewport.is-panning .wf-team-org-node {\n  cursor: grabbing;\n}\n.wf-team-org-canvas {\n  position: relative;\n  transform-origin: 0 0;\n}\n.wf-team-org-controls {\n  display: flex;\n  align-items: center;\n  justify-content: flex-end;\n  gap: 2px;\n  padding: 4px 8px;\n  border-bottom: 1px solid var(--dsw-alias-border-l2);\n  background: var(--wf-panel);\n}\n.wf-root .wf-team-org-controls button {\n  display: inline-flex;\n  width: 28px;\n  height: 28px;\n  align-items: center;\n  justify-content: center;\n  padding: 0;\n  border: 0;\n  border-radius: 4px;\n  background: transparent;\n  color: var(--wf-text);\n  font-size: 20px;\n  line-height: 1;\n  cursor: pointer;\n}\n.wf-root .wf-team-org-controls button:hover {\n  background: var(--dsw-alias-interactive-bg-hover);\n}\n.wf-team-org-controls output {\n  min-width: 38px;\n  text-align: center;\n  color: var(--wf-muted);\n  font: var(--dsw-font-xs-13);\n}\n.wf-team-org-lines {\n  position: absolute;\n  inset: 0;\n  overflow: visible;\n  pointer-events: none;\n  fill: none;\n  stroke: var(--wf-line);\n  stroke-width: 1.5;\n  stroke-linejoin: round;\n}\n.wf-root .wf-team-org-node {\n  position: absolute;\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  justify-content: center;\n  gap: 4px;\n  padding: 8px 12px;\n  border: 1px solid var(--dsw-alias-border-l2);\n  border-radius: 12px;\n  background: var(--dsw-alias-bg-layer-3);\n  text-align: center;\n  color: var(--wf-text);\n  font: var(--dsw-font-s-14);\n}\n.wf-root .wf-team-org-node:hover {\n  background: var(--dsw-alias-interactive-bg-hover);\n}\n.wf-root .wf-team-org-node.is-selected {\n  border-color: var(--wf-accent);\n  background: var(--wf-accent-bg);\n}\n.wf-team-org-node strong {\n  display: -webkit-box;\n  width: 100%;\n  overflow: hidden;\n  overflow-wrap: anywhere;\n  -webkit-box-orient: vertical;\n  -webkit-line-clamp: 2;\n  font: 600 15px/21px var(--dsw-font-family);\n}\n.wf-team-org-node:has(.wf-team-org-template) strong {\n  -webkit-line-clamp: 1;\n}\n.wf-team-org-node-meta {\n  display: flex;\n  align-items: center;\n  gap: 6px;\n  color: var(--wf-muted);\n  font: var(--dsw-font-xs-13);\n}\n.wf-team-org-template {\n  display: block;\n  width: 100%;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n  color: var(--wf-muted);\n  font: var(--dsw-font-xs-13);\n}\n.wf-team-org-empty {\n  display: flex;\n  min-height: 180px;\n  align-items: center;\n  justify-content: center;\n  flex-direction: column;\n  gap: 12px;\n  border: 1px solid var(--dsw-alias-border-l2);\n  border-radius: 12px;\n  color: var(--wf-muted);\n  font: var(--dsw-font-s-14);\n}\n\n/* src/ui/librarian-toggle.css */\n.wf-librarian {\n  min-width: 0;\n  padding: 16px;\n  margin-bottom: 16px;\n  border: 1px solid var(--wf-line);\n  border-radius: 12px;\n  background: var(--wf-panel);\n}\n.wf-librarian-heading {\n  display: flex;\n  flex-wrap: wrap;\n  align-items: center;\n  gap: 12px;\n}\n.wf-librarian-heading label {\n  display: flex;\n  flex: 1;\n  align-items: center;\n  gap: 8px;\n  cursor: pointer;\n}\n.wf-librarian-heading label:has(input:disabled) {\n  cursor: not-allowed;\n}\n.wf-librarian-heading strong {\n  font-weight: 500;\n}\n.wf-librarian > p {\n  margin-top: 8px;\n  color: var(--wf-muted);\n  font: var(--dsw-font-xs-13);\n  overflow-wrap: anywhere;\n}\n.wf-root .wf-librarian-switch {\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  min-height: 26px;\n  padding: 0;\n  border: 0;\n  border-radius: var(--wf-control-radius);\n  background: transparent;\n  color: light-dark(#697585, #adb0b6);\n  font-size: 12px;\n  white-space: nowrap;\n}\n.wf-root .wf-librarian-switch:focus-visible {\n  outline: 2px solid var(--wf-accent);\n  outline-offset: 3px;\n}\n.wf-root .wf-librarian-switch:disabled {\n  cursor: default;\n  opacity: .5;\n}\n.wf-librarian-switch-track {\n  display: inline-flex;\n  flex-shrink: 0;\n  align-items: center;\n  width: 18.2px;\n  height: 11.2px;\n  padding: 1.1px;\n  border: 1px solid var(--wf-line);\n  border-radius: 7px;\n  background: var(--wf-input);\n  transition: background .15s;\n}\n.wf-librarian-switch-track > span {\n  flex-shrink: 0;\n  width: 7px;\n  height: 7px;\n  border-radius: 50%;\n  background: var(--wf-muted);\n  transition: transform .15s;\n}\n.wf-librarian-switch[aria-checked=true] .wf-librarian-switch-track {\n  background: var(--wf-accent);\n  border-color: var(--wf-accent);\n}\n.wf-librarian-switch[aria-checked=true] .wf-librarian-switch-track > span {\n  transform: translateX(7px);\n  background: var(--wf-bg);\n}\n@media (prefers-reduced-motion: reduce) {\n  .wf-librarian-switch-track,\n  .wf-librarian-switch-track > span {\n    transition: none;\n  }\n}\n\n/* src/ui/team-editor.css */\n.wf-team-editor {\n  display: flex;\n  flex: 1;\n  flex-direction: column;\n  min-width: 0;\n  min-height: 0;\n  background: var(--wf-panel);\n}\n.wf-team-toolbar {\n  display: flex;\n  flex-shrink: 0;\n  align-items: center;\n  gap: 10px;\n  padding: 20px 24px 12px;\n  border-bottom: 1px solid var(--wf-line);\n}\n.wf-team-toolbar > div {\n  flex: 1;\n  min-width: 0;\n}\n.wf-team-toolbar h2 {\n  font: 600 18px/1.4 var(--dsw-font-family);\n  min-width: 0;\n}\n.wf-root .wf-team-name {\n  height: 32px;\n  width: 100%;\n  padding: 2px 8px;\n  margin-left: -8px;\n  background: transparent;\n  border-color: transparent;\n  font: inherit;\n  text-overflow: ellipsis;\n}\n.wf-root .wf-team-name:hover {\n  border-color: var(--wf-line);\n}\n.wf-root .wf-team-name:focus {\n  border-color: var(--wf-accent);\n  background: var(--wf-input);\n}\n.wf-team-toolbar > .wf-button,\n.wf-team-toolbar > .wf-librarian-switch {\n  flex-shrink: 0;\n}\n.wf-team-toolbar > div > span {\n  color: var(--wf-muted);\n  font: var(--dsw-font-xs-13);\n}\n.wf-team-content {\n  overflow: auto;\n  flex: 1;\n  min-height: 0;\n  padding: 24px;\n}\n.wf-team-settings {\n  min-width: 0;\n  border: 1px solid var(--dsw-alias-border-l2);\n  border-radius: 12px;\n  background: var(--dsw-alias-bg-layer-3);\n  padding: 14px 16px;\n  margin: 0 0 24px;\n}\n.wf-team-settings > .wf-inline-add {\n  margin-top: 12px;\n}\n.wf-team-workflow-fields {\n  min-width: 0;\n  border: 0;\n  padding: 0;\n  margin: 0;\n}\n.wf-team-sheet[hidden] {\n  display: none;\n}\n.wf-team-workflows .wf-team-section-title {\n  margin-bottom: 10px;\n}\n.wf-team-workflows .wf-team-section-title > span {\n  color: var(--wf-muted);\n  font: var(--dsw-font-xs-13);\n}\n.wf-team-workflow-form {\n  background: var(--wf-panel);\n  border: 1px solid var(--wf-line);\n  border-radius: 12px;\n  padding: 16px;\n  margin-top: 12px;\n}\n.wf-team-workflow-heading,\n.wf-team-workflow-step-heading {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n}\n.wf-team-workflow-heading > .wf-field,\n.wf-team-workflow-step-heading > strong {\n  flex: 1;\n}\n.wf-team-workflow-step {\n  border-top: 1px solid var(--wf-line-soft);\n  padding-top: 12px;\n  margin-top: 12px;\n}\n.wf-team-workflow-step-heading {\n  margin-bottom: 12px;\n}\n.wf-team-workflow-step > .wf-field {\n  margin-top: 12px;\n}\n.wf-team-workflow-form > .wf-inline-add {\n  margin-top: 14px;\n}\n.wf-team-workflow-heading + .wf-field {\n  margin-top: 12px;\n}\n.wf-workflow-requirements {\n  margin-top: 14px;\n}\n.wf-workflow-requirements summary {\n  cursor: pointer;\n  color: var(--wf-muted);\n}\n.wf-workflow-requirements > .wf-field {\n  margin-top: 14px;\n}\n.wf-team-chart-pane {\n  min-width: 0;\n  overflow: hidden;\n}\n.wf-team-section-title {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 8px;\n  margin-bottom: 16px;\n}\n.wf-team-section-title h3 {\n  font: 600 15px/21px var(--dsw-font-family);\n}\n.wf-team-nav .wf-team-nav-heading {\n  gap: 7px;\n  padding-left: 7px;\n  padding-right: 7px;\n}\n.wf-team-nav-heading > .is-open {\n  transform: rotate(90deg);\n}\n.wf-team-nav-heading > small {\n  color: var(--wf-muted);\n  font: var(--dsw-font-xs-13);\n}\n.wf-team-nav-members {\n  list-style: none;\n  padding: 0 0 0 13px;\n  margin: 2px 0 4px 10px;\n  border-left: 1px solid var(--wf-line);\n}\n.wf-team-nav-members .wf-team-nav-members {\n  margin-left: 6px;\n  padding-left: 7px;\n}\n.wf-team-nav-member {\n  display: flex;\n  align-items: center;\n  width: 100%;\n  min-height: 32px;\n  gap: 8px;\n  border-radius: 12px;\n  padding: 5px 8px;\n  background: transparent;\n  text-align: left;\n  color: var(--wf-muted);\n  font: var(--dsw-font-s-14);\n}\n.wf-team-nav-member > span {\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n}\nbutton.wf-team-nav-member:hover {\n  background: var(--dsw-alias-interactive-bg-hover);\n  color: var(--wf-text);\n}\nbutton.wf-team-nav-member.is-active {\n  background: var(--dsw-specific-sidebar-nav-item-active);\n  color: var(--wf-text);\n}\n.wf-team-nav-member.is-read-only {\n  cursor: default;\n}\n.wf-team-nav-member.is-read-only > svg {\n  flex-shrink: 0;\n}\n.wf-team-chart-pane .wf-team-org-node.is-read-only {\n  cursor: default;\n}\n.wf-team-chart-pane .wf-team-org-node.is-read-only:hover {\n  background: var(--dsw-alias-bg-layer-3);\n}\n.wf-team-nav-empty {\n  padding: 8px 24px;\n  font: var(--dsw-font-xs-13);\n  color: var(--wf-muted);\n}\n@media (max-width: 600px) {\n  .wf-team-toolbar {\n    padding: 16px 16px 12px;\n    flex-wrap: wrap;\n  }\n  .wf-module-tabs.wf-team-tabs {\n    padding-inline: 16px;\n  }\n  .wf-team-content {\n    padding: 16px;\n  }\n}\n.wf-team-nav-heading,\n.wf-team-nav-member {\n  position: relative;\n}\n.wf-team-nav .wf-team-nav-heading {\n  min-height: 34px;\n  padding-block: 6px;\n}\n.wf-team-nav-member[data-movable=true] {\n  cursor: grab;\n  touch-action: none;\n  user-select: none;\n}\n.wf-team-nav-member.is-dragging {\n  opacity: .45;\n}\n.wf-team-nav .wf-drop-inside {\n  background: var(--wf-accent-bg);\n  box-shadow: inset 0 0 0 1px var(--wf-accent);\n}\n.wf-drop-before::before,\n.wf-drop-after::after {\n  content: \"\";\n  position: absolute;\n  left: 0;\n  right: 0;\n  height: 2px;\n  background: var(--wf-accent);\n  pointer-events: none;\n}\n.wf-drop-before::before {\n  top: 0;\n}\n.wf-drop-after::after {\n  bottom: 0;\n}\n.wf-sidebar > .wf-sidebar-heading {\n  margin-top: 12px;\n  margin-bottom: 6px;\n}\n.wf-sidebar > .wf-search {\n  height: 30px;\n  flex-shrink: 0;\n}\n.wf-root .wf-sidebar > .wf-search input {\n  height: 28px;\n}\n.wf-team-members {\n  margin-bottom: 24px;\n}\n.wf-team-member-add {\n  display: flex;\n  gap: 12px;\n  align-items: flex-end;\n  margin-bottom: 16px;\n}\n.wf-team-member-add > .wf-field {\n  flex: 1;\n  margin: 0;\n}\n.wf-team-member-add > button {\n  flex: none;\n}\n.wf-team-member-row {\n  display: grid;\n  grid-template-columns: minmax(100px, 1fr) minmax(100px, 1fr) 28px;\n  gap: 12px;\n  align-items: end;\n  padding-block: 12px;\n  border-bottom: 1px solid var(--wf-line-soft);\n}\n.wf-team-member-row > .wf-field {\n  margin: 0;\n}\n.wf-team-member-row > button {\n  margin-bottom: 4px;\n}\n@media (max-width: 600px) {\n  .wf-team-member-row {\n    grid-template-columns: minmax(0, 1fr) 28px;\n  }\n  .wf-team-member-row > .wf-field:nth-child(2) {\n    grid-row: 2;\n  }\n  .wf-team-member-row > button {\n    grid-column: 2;\n    grid-row: 1;\n  }\n  .wf-team-member-add {\n    flex-wrap: wrap;\n  }\n}\n.wf-team-editor-compact {\n  container: team-editor / inline-size;\n}\n.wf-team-editor-compact > .wf-team-toolbar {\n  flex-wrap: wrap;\n  gap: 8px;\n  padding: 8px 16px;\n}\n.wf-team-editor-compact > .wf-team-toolbar > .wf-team-identity {\n  flex: 1 1 160px;\n}\n.wf-team-editor-compact > .wf-team-toolbar > .wf-object-header-actions {\n  display: flex;\n  flex: 0 0 auto;\n  align-items: center;\n  justify-content: flex-end;\n  flex-wrap: wrap;\n  gap: 6px;\n  max-width: 100%;\n  margin-left: auto;\n}\n.wf-team-editor-compact .wf-object-header-actions > .wf-button,\n.wf-team-editor-compact .wf-object-header-actions .wf-settings-transfer > .wf-button {\n  flex: 0 0 auto;\n  height: 28px;\n  padding-inline: 10px;\n  font-size: 12px;\n}\n.wf-team-editor-compact .wf-team-identity > h2 {\n  display: flex;\n}\n.wf-team-editor-compact .wf-team-identity > span {\n  display: block;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n}\n.wf-team-editor-compact .wf-team-name {\n  height: 28px;\n}\n.wf-team-editor-compact .wf-team-toolbar > .wf-button {\n  height: 28px;\n  padding-inline: 10px;\n  font-size: 12px;\n}\n.wf-team-editor-compact > .wf-team-content {\n  padding: 12px 16px;\n}\n.wf-team-editor-compact .wf-team-members {\n  margin-bottom: 12px;\n}\n.wf-team-editor-compact .wf-team-member-add {\n  flex-wrap: nowrap;\n  align-items: center;\n  gap: 8px;\n  margin-bottom: 10px;\n}\n.wf-team-editor-compact .wf-team-member-add > select {\n  flex: 1;\n  height: 30px;\n}\n.wf-team-editor-compact .wf-team-member-add > .wf-button {\n  height: 30px;\n  padding-inline: 10px;\n  font-size: 12px;\n}\n.wf-team-member-grid {\n  display: grid;\n  grid-template-columns: repeat(2, minmax(0, 1fr));\n  gap: 8px;\n}\n.wf-team-editor-compact .wf-team-member-row {\n  min-width: 0;\n  grid-template-columns: minmax(0, 1fr) minmax(0, 1fr) 28px;\n  gap: 8px;\n  padding: 8px;\n  border: 1px solid var(--wf-line);\n  border-radius: var(--wf-control-radius);\n}\n.wf-team-editor-compact .wf-team-member-row > .wf-field {\n  min-width: 0;\n  gap: 3px;\n  grid-row: auto;\n}\n.wf-team-editor-compact .wf-team-member-row > .wf-field > input,\n.wf-team-editor-compact .wf-team-member-row > .wf-field > select {\n  height: 30px;\n  padding-inline: 8px;\n}\n.wf-team-editor-compact .wf-team-member-row > .wf-field > .wf-field-label {\n  font-size: 12px;\n}\n.wf-team-editor-compact .wf-team-member-row > .wf-icon-button {\n  height: 30px;\n  width: 28px;\n  grid-column: auto;\n  grid-row: auto;\n  margin-bottom: 0;\n}\n@container team-editor (max-width: 700px) {\n  .wf-team-member-grid {\n    grid-template-columns: minmax(0, 1fr);\n  }\n  .wf-team-editor-compact > .wf-team-toolbar > .wf-team-identity {\n    flex-basis: 100%;\n    display: flex;\n    align-items: center;\n    gap: 8px;\n  }\n  .wf-team-editor-compact .wf-team-identity > h2 {\n    flex: 1;\n  }\n  .wf-team-editor-compact .wf-team-identity > span {\n    flex-shrink: 0;\n    max-width: 48%;\n  }\n}\n@container team-editor (max-width: 400px) {\n  .wf-team-editor-compact > .wf-team-toolbar {\n    flex-wrap: wrap;\n    padding-inline: 12px;\n  }\n  .wf-team-editor-compact > .wf-team-toolbar > .wf-team-identity {\n    flex-basis: 100%;\n  }\n  .wf-team-editor-compact > .wf-team-content {\n    padding-inline: 12px;\n  }\n  .wf-team-editor-compact .wf-team-member-row {\n    grid-template-columns: minmax(0, 1fr) 28px;\n  }\n  .wf-team-editor-compact .wf-team-member-row > .wf-field:nth-child(2) {\n    grid-column: 1;\n    grid-row: 2;\n  }\n  .wf-team-editor-compact .wf-team-member-row > .wf-icon-button {\n    grid-column: 2;\n    grid-row: 1;\n  }\n}\n.wf-team-removal-dialog {\n  width: min(440px, calc(100vw - 32px));\n  max-height: calc(100vh - 48px);\n  overflow: auto;\n  padding: 16px;\n  color: var(--wf-text);\n  background: var(--wf-panel);\n  border: 1px solid var(--wf-line);\n  border-radius: var(--wf-control-radius);\n}\n.wf-team-removal-dialog::backdrop {\n  background: rgb(0 0 0 / 50%);\n}\n.wf-team-removal-dialog > header {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 12px;\n}\n.wf-team-removal-dialog h2 {\n  margin: 0;\n  font-size: 16px;\n}\n.wf-team-removal-dialog form > p {\n  margin-block: 12px;\n}\n.wf-team-removal-dialog ul {\n  max-height: 160px;\n  overflow: auto;\n  margin-block: 12px;\n  padding-left: 20px;\n}\n.wf-team-removal-dialog footer {\n  display: flex;\n  justify-content: flex-end;\n  gap: 8px;\n  margin-top: 16px;\n}\n\n/* src/ui/library-reorder.css */\n[data-library-order-id] {\n  position: relative;\n}\n[data-library-movable=true] {\n  cursor: grab;\n  user-select: none;\n}\n[data-library-movable=true]:active {\n  cursor: grabbing;\n}\n.wf-library-order-dragging {\n  opacity: .5;\n}\n.wf-library-order-before::before,\n.wf-library-order-after::after {\n  content: \"\";\n  position: absolute;\n  left: 0;\n  right: 0;\n  height: 2px;\n  background: var(--wf-accent);\n  pointer-events: none;\n}\n.wf-library-order-before::before {\n  top: 0;\n}\n.wf-library-order-after::after {\n  bottom: 0;\n}\n.wf-library-order-status {\n  position: absolute;\n  width: 1px;\n  height: 1px;\n  padding: 0;\n  margin: -1px;\n  overflow: hidden;\n  clip-path: inset(50%);\n  white-space: nowrap;\n}\n.wf-sidebar[aria-busy=true] [data-library-order-id] {\n  cursor: progress;\n}\n\n/* src/ui/employee-editor.css */\n.wf-employee-fields {\n  display: flex;\n  flex-direction: column;\n  flex: 1;\n  min-width: 0;\n  min-height: 0;\n  border: 0;\n  padding: 0;\n  margin: 0;\n}\n.wf-basic-fields.wf-employee-summary {\n  grid-template-columns: repeat(3, minmax(104px, 1fr));\n  overflow-x: auto;\n  padding-bottom: 2px;\n}\n.wf-basic-fields.wf-employee-reporting {\n  grid-template-columns: minmax(0, 1fr);\n}\n.wf-root .wf-employee-name {\n  background: transparent;\n  border-color: transparent;\n  padding: 4px 8px;\n  margin-left: -8px;\n  font: var(--wf-font-heading);\n  text-overflow: ellipsis;\n}\n.wf-root .wf-employee-name:hover {\n  border-color: var(--wf-line);\n}\n.wf-root .wf-employee-name:focus {\n  border-color: var(--wf-accent);\n  background: var(--wf-input);\n}\n.wf-role-definition {\n  min-height: 100%;\n}\n.wf-role-definition > .wf-field {\n  flex: 1;\n}\n.wf-role-definition > .wf-field > textarea {\n  flex: 1;\n  min-height: 120px;\n}\n.wf-field-heading {\n  display: flex;\n  flex-shrink: 0;\n  align-items: center;\n  justify-content: space-between;\n  gap: 8px;\n  min-width: 0;\n}\n.wf-field-heading > .wf-field-label {\n  flex-shrink: 0;\n}\n.wf-role-definition > .wf-field > .wf-field-heading,\n.wf-role-definition > .wf-field > .wf-field-label {\n  flex: 0 0 24px;\n  min-height: 24px;\n  align-items: center;\n}\n.wf-role-autofill-actions {\n  display: flex;\n  align-items: center;\n  justify-content: flex-end;\n  gap: 8px;\n  min-width: 0;\n}\n.wf-root .wf-role-autofill {\n  flex-shrink: 0;\n  height: 24px;\n  padding: 0 8px;\n  font-size: 12px;\n}\n.wf-role-autofill-error {\n  min-width: 0;\n  color: var(--wf-warn);\n  font-size: 12px;\n  line-height: 1.4;\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n@media (max-width: 600px) {\n  .wf-employee-fields .wf-editor-hero {\n    max-height: 42vh;\n    overflow-y: auto;\n  }\n}\n.wf-import-permission-review {\n  margin-top: 12px;\n  padding: 10px 12px;\n  border: 1px solid var(--wf-line);\n  border-radius: 8px;\n}\n.wf-import-permission-review > summary {\n  cursor: pointer;\n  color: var(--wf-warn);\n}\n.wf-import-permission-review > p {\n  margin-top: 8px;\n}\n.wf-import-permission-review > pre {\n  white-space: pre-wrap;\n  overflow-wrap: anywhere;\n  max-height: 180px;\n  overflow: auto;\n  font: 12px/1.5 var(--ds-font-family-code, monospace);\n}\n.wf-model-selector {\n  display: flex;\n  flex-direction: column;\n  gap: 14px;\n  min-width: 0;\n}\n.wf-model-catalog-status {\n  display: flex;\n  align-items: center;\n  gap: 8px 12px;\n  flex-wrap: wrap;\n}\n.wf-model-catalog-status > .wf-field-label {\n  margin: 0;\n}\n.wf-model-catalog-status > .wf-hint {\n  display: inline-flex;\n  align-items: center;\n  gap: 8px;\n}\n.wf-model-catalog-status > .wf-button {\n  margin-left: auto;\n  flex-shrink: 0;\n}\n.wf-model-warning {\n  color: var(--wf-warn);\n  margin: 0;\n  font-size: 12px;\n  line-height: 1.6;\n}\n.wf-model-options {\n  display: flex;\n  flex-direction: column;\n  gap: 16px;\n  min-width: 0;\n  padding: 0;\n  margin: 0;\n  border: 0;\n}\n.wf-model-options > .wf-hint {\n  margin: 0;\n}\n.wf-model-provider > h3 {\n  color: var(--wf-muted);\n  font: var(--wf-font-label);\n  margin: 0 0 8px;\n}\n.wf-model-provider-options {\n  display: flex;\n  flex-direction: column;\n  gap: 6px;\n}\n.wf-model-option {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  min-height: 48px;\n  padding: 10px 12px;\n  border: 1px solid var(--wf-line);\n  border-radius: var(--wf-control-radius);\n  cursor: pointer;\n}\n.wf-model-option:hover {\n  background: var(--dsw-alias-interactive-bg-hover);\n}\n.wf-model-option.is-selected {\n  border-color: var(--wf-accent);\n  background: var(--wf-accent-bg);\n}\n.wf-model-option > input {\n  flex: 0 0 auto;\n}\n.wf-model-option > span {\n  display: flex;\n  flex-direction: column;\n  gap: 3px;\n  min-width: 0;\n  overflow-wrap: anywhere;\n}\n.wf-model-option strong {\n  font: var(--wf-font-label);\n  color: var(--wf-text);\n}\n.wf-model-option small {\n  font-size: 12px;\n  color: var(--wf-dim);\n}\n.wf-model-option.is-unavailable {\n  cursor: default;\n  border-color: var(--wf-line);\n}\n.wf-model-options:disabled .wf-model-option {\n  cursor: wait;\n  opacity: .65;\n}\n.wf-root .wf-employee-editor {\n  min-height: 0;\n}\n.wf-root .wf-employee-editor .wf-editor-hero {\n  padding: 8px 16px;\n  flex: none;\n}\n.wf-root .wf-employee-editor .wf-employee-title-row {\n  gap: 8px;\n  min-height: 36px;\n  flex-wrap: wrap;\n}\n.wf-root .wf-employee-editor .wf-employee-identity {\n  flex: 1 1 180px;\n}\n.wf-root .wf-employee-editor .wf-employee-name {\n  height: 32px;\n  padding-block: 2px;\n}\n.wf-root .wf-employee-editor .wf-employee-actions {\n  display: flex;\n  flex: 0 0 auto;\n  flex-wrap: wrap;\n  align-items: center;\n  justify-content: flex-end;\n  gap: 6px;\n  max-width: 100%;\n  margin-left: auto;\n}\n.wf-root .wf-employee-editor .wf-employee-actions .wf-button {\n  height: 32px;\n  padding-inline: 12px;\n}\n.wf-root .wf-employee-editor .wf-employee-actions > .wf-settings-transfer {\n  flex: 0 1 auto;\n}\n.wf-root .wf-employee-editor .wf-employee-settings-error {\n  flex-shrink: 0;\n  margin: 8px 16px 0;\n}\n.wf-employee-save-state {\n  color: var(--wf-dim);\n  font: var(--dsw-font-xxs-12);\n  white-space: nowrap;\n}\n.wf-root .wf-employee-editor .wf-basic-fields {\n  margin-top: 8px;\n  gap: 8px;\n}\n.wf-root .wf-employee-editor .wf-module-tabs {\n  padding-inline: 16px;\n  gap: 18px;\n}\n.wf-root .wf-employee-editor .wf-module-tabs button {\n  min-height: 36px;\n  padding-block: 6px;\n}\n.wf-root .wf-employee-editor .wf-module-content {\n  padding: 12px 16px 16px;\n}\n.wf-root .wf-employee-editor .wf-module-content[data-module=responsibilities] {\n  display: flex;\n}\n.wf-root .wf-employee-editor .wf-module-content[data-module=knowledge] {\n  display: flex;\n  overflow: hidden;\n}\n.wf-root .wf-employee-editor .wf-module-content[data-module=knowledge] > * {\n  flex: 1;\n  min-width: 0;\n  min-height: 0;\n}\n.wf-root .wf-employee-editor .wf-module-form {\n  gap: 14px;\n}\n.wf-root .wf-employee-editor .wf-field {\n  gap: 4px;\n}\n.wf-root .wf-employee-editor .wf-record {\n  padding: 10px 12px;\n  gap: 8px;\n}\n.wf-root .wf-employee-editor .wf-role-definition {\n  flex: 1;\n  min-height: 328px;\n}\n.wf-root .wf-employee-editor .wf-role-definition > .wf-field {\n  flex: 1 0 0;\n  min-height: 100px;\n}\n.wf-root .wf-employee-editor .wf-role-definition > .wf-field > textarea {\n  flex: 1 1 0;\n  height: 0;\n  min-height: 0;\n  resize: none;\n  overflow-y: auto;\n}\n.wf-root .wf-employee-editor .wf-model-selector,\n.wf-root .wf-employee-editor .wf-model-options {\n  gap: 10px;\n}\n.wf-root .wf-employee-editor .wf-model-option {\n  min-height: 40px;\n  padding: 8px 10px;\n  gap: 8px;\n}\n.wf-root .wf-employee-editor .wf-capability-selector {\n  gap: 12px;\n}\n.wf-root .wf-employee-editor .wf-capability-selector .wf-content-heading {\n  margin-bottom: 0;\n  align-items: center;\n  gap: 10px;\n}\n.wf-root .wf-employee-editor .wf-capability-selector .wf-content-heading p {\n  margin: 0;\n}\n.wf-root .wf-employee-editor .wf-capability-group {\n  gap: 8px;\n  padding-bottom: 10px;\n}\n.wf-root .wf-employee-editor .wf-capability-selected {\n  gap: 8px;\n  padding: 8px 10px;\n}\n.wf-root .wf-employee-editor .wf-capability-selected textarea {\n  min-height: 60px;\n}\n.wf-root .wf-employee-editor .wf-capability-selected .wf-button,\n.wf-root .wf-employee-editor .wf-capability-selector .wf-content-heading .wf-button {\n  height: 30px;\n  padding-inline: 10px;\n}\n.wf-root .wf-employee-editor .wf-capability-skill,\n.wf-root .wf-employee-editor .wf-capability-tool {\n  padding: 8px 10px;\n  gap: 8px;\n}\n@container graph-horses (max-width: 700px) {\n  .wf-root .wf-employee-editor .wf-employee-actions {\n    flex-wrap: wrap;\n  }\n  .wf-root .wf-employee-editor .wf-employee-save-state {\n    display: none;\n  }\n}\n@media (max-width: 600px) {\n  .wf-root .wf-employee-editor .wf-editor-hero {\n    padding: 8px 12px;\n    max-height: none;\n  }\n  .wf-root .wf-employee-editor .wf-module-tabs {\n    padding-inline: 12px;\n    gap: 14px;\n  }\n  .wf-root .wf-employee-editor .wf-module-content {\n    padding: 10px 12px;\n  }\n  .wf-root .wf-employee-editor .wf-employee-save-state {\n    display: none;\n  }\n}\n@container graph-horses (max-width: 470px) {\n  .wf-root .wf-employee-editor .wf-module-tabs {\n    display: grid;\n    grid-template-columns: repeat(2, minmax(0, 1fr));\n    gap: 2px 12px;\n    padding-inline: 12px;\n  }\n  .wf-root .wf-employee-editor .wf-module-tabs button {\n    white-space: normal;\n    overflow-wrap: anywhere;\n  }\n}\n\n/* src/ui/getting-started.css */\n.wf-intro {\n  flex: 0 1 auto;\n  min-height: 46px;\n  max-height: 45%;\n  overflow: auto;\n}\n.wf-intro .wf-graph-header {\n  justify-content: space-between;\n}\n.wf-root .wf-intro button {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  gap: 6px;\n  min-height: 30px;\n  padding: 4px 9px;\n  border: 1px solid transparent;\n  border-radius: var(--wf-radius);\n  background: transparent;\n  color: var(--wf-muted);\n  font: var(--dsw-font-xs-13);\n}\n.wf-intro button:focus-visible {\n  outline: 2px solid var(--wf-accent);\n  outline-offset: -2px;\n}\n.wf-root .wf-intro button:hover {\n  background: var(--wf-input);\n  color: var(--wf-text);\n}\n.wf-intro-trigger svg {\n  transform: rotate(90deg);\n}\n.wf-intro-trigger[aria-expanded=true] svg {\n  transform: rotate(-90deg);\n}\n.wf-intro-guide {\n  padding: 1px 20px 12px;\n  font: var(--dsw-font-xs-13);\n  overflow-wrap: anywhere;\n}\n.wf-intro-guide[hidden] {\n  display: none;\n}\n.wf-intro-modes {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 4px;\n}\n.wf-root .wf-intro-modes button[aria-pressed=true] {\n  color: var(--wf-accent);\n  background: var(--wf-accent-bg);\n  font-weight: 500;\n}\n.wf-root .wf-intro-guide p {\n  margin: 10px 0;\n  line-height: 1.6;\n  color: var(--wf-text);\n}\n.wf-intro-sample {\n  display: flex;\n  align-items: center;\n  gap: 6px 12px;\n  padding: 5px 6px 5px 12px;\n  border: 1px solid var(--wf-line);\n  border-radius: var(--wf-radius);\n}\n.wf-intro-sample > span {\n  flex: 1;\n  min-width: 0;\n  user-select: text;\n  color: var(--wf-muted);\n}\n.wf-root .wf-intro-sample button {\n  flex-shrink: 0;\n  color: var(--wf-accent);\n}\n@container graph-horses (max-width: 600px) {\n  .wf-intro-guide {\n    padding: 0 12px 8px;\n  }\n  .wf-intro-sample {\n    flex-direction: column;\n    align-items: flex-start;\n    padding: 8px 12px;\n  }\n  .wf-root .wf-intro-sample button {\n    padding-inline: 0;\n  }\n}\n\n/* src/ui/workflow-diagram.css */\n.wf-workflow-map {\n  min-width: 0;\n}\n.wf-workflow-map-legend {\n  margin: 0 0 12px;\n  color: var(--wf-muted);\n  font: var(--dsw-font-xxs-12);\n}\n.wf-workflow-map-viewport {\n  box-sizing: border-box;\n  width: 100%;\n  min-width: 0;\n  border: 1px solid var(--wf-line);\n  border-radius: var(--wf-control-radius);\n  overflow: auto;\n}\n.wf-workflow-map-canvas {\n  position: relative;\n}\n.wf-workflow-map-canvas > svg {\n  position: absolute;\n  inset: 0;\n  pointer-events: none;\n  color: var(--wf-muted);\n}\n.wf-workflow-map-edge {\n  fill: none;\n  stroke: currentColor;\n  stroke-width: 1.5;\n}\n.wf-workflow-map .wf-workflow-map-return {\n  fill: none;\n  stroke: var(--wf-red);\n  stroke-width: 1.25;\n  stroke-dasharray: 5 4;\n}\n.wf-workflow-map-canvas marker > path {\n  fill: currentColor;\n}\n.wf-workflow-map-canvas marker > .wf-workflow-map-return-marker {\n  fill: var(--wf-red);\n}\n.wf-workflow-map-return-label {\n  fill: var(--wf-red);\n  font: var(--dsw-font-xxs-12);\n  paint-order: stroke;\n  stroke: var(--wf-panel);\n  stroke-width: 5px;\n  stroke-linejoin: round;\n}\n.wf-root .wf-workflow-map .wf-workflow-map-node {\n  position: absolute;\n  box-sizing: border-box;\n  display: flex;\n  flex-direction: column;\n  justify-content: center;\n  align-items: stretch;\n  gap: 5px;\n  padding: 10px 12px;\n  text-align: left;\n  border: 1px solid var(--wf-line);\n  border-radius: var(--wf-control-radius);\n  background: var(--wf-card);\n  color: var(--wf-text);\n}\n.wf-workflow-map .wf-workflow-map-node > strong {\n  display: -webkit-box;\n  overflow: hidden;\n  -webkit-box-orient: vertical;\n  -webkit-line-clamp: 2;\n  font: var(--wf-font-label);\n  line-height: 18px;\n  white-space: normal;\n}\n.wf-workflow-map .wf-workflow-map-node > span {\n  overflow: hidden;\n  white-space: nowrap;\n  text-overflow: ellipsis;\n  color: var(--wf-muted);\n  font: var(--dsw-font-xxs-12);\n}\n.wf-workflow-map .wf-workflow-map-node > small {\n  overflow: hidden;\n  white-space: nowrap;\n  text-overflow: ellipsis;\n  color: var(--wf-red);\n  font: var(--dsw-font-xxs-12);\n}\n.wf-root .wf-workflow-map .wf-workflow-map-node:hover {\n  border-color: var(--wf-muted);\n  background: var(--wf-input);\n}\n.wf-root .wf-workflow-map .wf-workflow-map-node:focus-visible,\n.wf-workflow-map-viewport:focus-visible {\n  outline: 2px solid var(--wf-accent);\n  outline-offset: 2px;\n}\n.wf-workflow-map-empty {\n  margin: 0;\n  padding: 24px 16px;\n  color: var(--wf-muted);\n}\n\n/* src/ui/workflow-template-editor.css */\n.wf-root .wf-workflow-nav-item {\n  min-height: 32px;\n  padding: 5px 8px;\n  gap: 8px;\n}\n.wf-workflow-nav-item > svg {\n  flex-shrink: 0;\n}\n.wf-workflow-template-editor > .wf-team-toolbar {\n  padding: 8px 16px;\n}\n.wf-root .wf-workflow-template-editor .wf-team-name {\n  height: 32px;\n}\n.wf-workflow-template-editor .wf-object-header-actions > .wf-button,\n.wf-workflow-template-editor .wf-object-header-actions .wf-settings-transfer > .wf-button {\n  height: 32px;\n  padding-inline: 12px;\n}\n.wf-workflow-template-editor > .wf-team-content {\n  padding: 12px 16px 16px;\n}\n.wf-workflow-step-list {\n  display: flex;\n  flex-direction: column;\n  gap: 12px;\n}\n.wf-workflow-step-card {\n  display: grid;\n  grid-template-columns: minmax(0, 1fr) minmax(140px, .5fr) auto;\n  gap: 10px 12px;\n  min-width: 0;\n  padding: 12px;\n  border: 1px solid var(--wf-line);\n  border-radius: var(--wf-control-radius);\n}\n.wf-workflow-step-card .wf-field {\n  min-width: 0;\n  gap: 4px;\n  margin: 0;\n}\n.wf-workflow-step-card .wf-field-label {\n  font: var(--wf-font-label);\n}\n.wf-workflow-step-name-control {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  min-width: 0;\n}\n.wf-workflow-step-name-control > span {\n  flex-shrink: 0;\n  color: var(--wf-muted);\n  font: var(--wf-font-control);\n}\n.wf-root .wf-workflow-step-card input,\n.wf-root .wf-workflow-step-card select {\n  height: 32px;\n  padding-inline: 8px;\n}\n.wf-workflow-step-actions {\n  display: flex;\n  align-items: center;\n  align-self: end;\n  gap: 4px;\n  height: 32px;\n}\n.wf-workflow-step-actions > .wf-icon-button {\n  width: 26px;\n  height: 28px;\n}\n.wf-workflow-step-sections {\n  grid-column: 1 / -1;\n  display: grid;\n  grid-template-columns: repeat(3, minmax(0, 1fr));\n  gap: 12px;\n  min-width: 0;\n}\n.wf-root .wf-workflow-step-sections textarea {\n  flex: 1;\n  min-height: 156px;\n}\n.wf-workflow-step-outcome {\n  grid-column: 1 / -1;\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  flex-wrap: wrap;\n  gap: 8px 16px;\n  min-width: 0;\n}\n.wf-workflow-step-outcome > span {\n  color: var(--wf-muted);\n  font: var(--dsw-font-xxs-12);\n}\n.wf-workflow-step-outcome > .wf-field {\n  display: flex;\n  flex-direction: row;\n  align-items: center;\n  gap: 8px;\n  min-width: 0;\n}\n.wf-workflow-step-outcome .wf-field-label {\n  flex-shrink: 0;\n  color: var(--wf-muted);\n}\n.wf-workflow-step-outcome select {\n  max-width: 280px;\n  min-width: 100px;\n}\n.wf-root .wf-workflow-step-card textarea {\n  resize: vertical;\n}\n.wf-workflow-add-step {\n  align-self: flex-start;\n  height: 30px;\n}\n@container team-editor (max-width: 600px) {\n  .wf-workflow-step-card {\n    grid-template-columns: minmax(0, 1fr) auto;\n    gap: 8px;\n    padding: 10px;\n  }\n  .wf-workflow-step-name {\n    grid-column: 1;\n    grid-row: 1;\n  }\n  .wf-workflow-step-actions {\n    grid-column: 2;\n    grid-row: 1;\n  }\n  .wf-workflow-step-assignee {\n    grid-column: 1 / -1;\n  }\n  .wf-workflow-step-sections {\n    grid-template-columns: minmax(0, 1fr);\n    gap: 8px;\n  }\n  .wf-workflow-step-outcome > .wf-field {\n    width: 100%;\n  }\n  .wf-workflow-step-outcome select {\n    flex: 1;\n    max-width: none;\n    width: 100%;\n  }\n}\n.wf-root .wf-workflow-binding-dialog {\n  width: min(520px, calc(100vw - 32px));\n  max-height: calc(100dvh - 48px);\n  margin: auto;\n  padding: 16px;\n  overflow: auto;\n  color: var(--wf-text);\n  background: var(--wf-panel);\n  border: 1px solid var(--wf-line);\n  border-radius: var(--wf-radius);\n}\n.wf-workflow-binding-dialog::backdrop {\n  background: rgb(0 0 0 / 40%);\n}\n.wf-workflow-binding-heading {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 12px;\n  margin-bottom: 16px;\n}\n.wf-workflow-binding-heading > h2 {\n  font: var(--wf-font-heading);\n}\n.wf-workflow-binding-fields {\n  display: flex;\n  flex-direction: column;\n  gap: 12px;\n  min-width: 0;\n  padding: 0;\n  margin: 0;\n  border: 0;\n}\n.wf-workflow-binding-fields .wf-field {\n  margin: 0;\n}\n.wf-workflow-binding-actions {\n  display: flex;\n  justify-content: flex-end;\n  flex-wrap: wrap;\n  gap: 8px;\n  margin-top: 16px;\n}\n@media (max-width: 480px) {\n  .wf-root .wf-workflow-binding-dialog {\n    max-height: calc(100dvh - 24px);\n    padding: 12px;\n  }\n}\n.wf-workflow-save-state {\n  color: var(--wf-dim);\n  font: var(--dsw-font-xxs-12);\n  white-space: nowrap;\n}\n.wf-workflow-template-editor .wf-workflow-identity {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  flex-basis: 320px;\n}\n.wf-workflow-identity > h2 {\n  flex: 1;\n  min-width: 100px;\n}\n.wf-root .wf-workflow-team-button {\n  display: flex;\n  align-items: center;\n  flex: 0 1 auto;\n  min-width: 100px;\n  max-width: 60%;\n  height: 32px;\n  gap: 6px;\n  padding-inline: 10px;\n}\n.wf-workflow-team-button > svg {\n  flex: none;\n}\n.wf-workflow-team-button > span {\n  overflow: hidden;\n  white-space: nowrap;\n  text-overflow: ellipsis;\n}\n.wf-workflow-team-roster {\n  list-style: none;\n  padding: 0;\n  margin: 12px 0 0;\n  max-height: 320px;\n  overflow: auto;\n}\n.wf-workflow-team-roster > li {\n  display: flex;\n  flex-wrap: wrap;\n  justify-content: space-between;\n  gap: 8px;\n  padding-block: 6px;\n  border-bottom: 1px solid var(--wf-line-soft);\n}\n.wf-workflow-team-roster small {\n  color: var(--wf-muted);\n}\n.wf-workflow-diagram {\n  margin-top: 24px;\n  min-width: 0;\n}\n.wf-workflow-diagram > h3 {\n  margin-bottom: 8px;\n  font: var(--wf-font-label);\n}\n.wf-workflow-diagram-viewport {\n  max-height: 440px;\n  overflow: auto;\n  border: 1px solid var(--wf-line);\n  border-radius: var(--wf-control-radius);\n}\n.wf-workflow-diagram-canvas {\n  position: relative;\n  min-width: 0;\n}\n.wf-workflow-diagram-canvas > svg {\n  position: absolute;\n  inset: 0;\n  pointer-events: none;\n  color: var(--wf-muted);\n}\n.wf-workflow-diagram-edge {\n  fill: none;\n  stroke: currentColor;\n  stroke-width: 1.5;\n}\n.wf-workflow-diagram-return {\n  fill: none;\n  stroke: var(--wf-red);\n  stroke-width: 1.5;\n  stroke-dasharray: 5 4;\n}\n.wf-workflow-diagram-return-label {\n  fill: var(--wf-red);\n  font: var(--dsw-font-xxs-12);\n}\n.wf-workflow-diagram-canvas marker > path {\n  fill: currentColor;\n}\n.wf-root .wf-workflow-diagram-node {\n  position: absolute;\n  display: flex;\n  flex-direction: column;\n  justify-content: center;\n  align-items: flex-start;\n  gap: 5px;\n  width: 168px;\n  height: 72px;\n  padding: 10px;\n  text-align: left;\n  border: 1px solid var(--wf-line);\n  border-radius: var(--wf-control-radius);\n  background: var(--wf-card);\n  color: var(--wf-text);\n}\n.wf-workflow-diagram-node > strong,\n.wf-workflow-diagram-node > span {\n  max-width: 100%;\n  overflow: hidden;\n  white-space: nowrap;\n  text-overflow: ellipsis;\n}\n.wf-workflow-diagram-node > strong {\n  font: var(--wf-font-label);\n}\n.wf-workflow-diagram-node > span {\n  color: var(--wf-muted);\n  font: var(--dsw-font-xxs-12);\n}\n.wf-root .wf-workflow-diagram-node:hover {\n  border-color: var(--wf-muted);\n  background: var(--wf-input);\n}\n.wf-step-move-up {\n  transform: rotate(-90deg);\n}\n.wf-step-move-down {\n  transform: rotate(90deg);\n}\n\n/* src/ui/workforce.css */\n.wf-root {\n  --wf-bg: var(--dsw-alias-bg-layer-2);\n  --wf-panel: var(--dsw-alias-bg-layer-2);\n  --wf-line: var(--dsw-alias-border-l2);\n  --wf-line-soft: var(--dsw-alias-border-l1);\n  --wf-text: var(--dsw-alias-label-primary);\n  --wf-muted: var(--dsw-alias-label-secondary);\n  --wf-dim: var(--dsw-alias-label-tertiary);\n  --wf-accent: var(--dsw-alias-brand-primary);\n  --wf-accent-bg: var(--dsw-alias-interactive-bg-active);\n  --wf-green: var(--dsw-alias-state-success-primary);\n  --wf-red: var(--dsw-alias-state-error-primary);\n  --wf-warn: var(--dsw-alias-state-warn-label);\n  --wf-radius: 8px;\n  --dsh-scrollbar-thumb: var(--dsw-alias-scrollbar-bg-l2);\n  --dsh-scrollbar-thumb-hover: var(--dsw-alias-scrollbar-hover-l2);\n  box-sizing: border-box;\n  color: var(--wf-text);\n  font: var(--dsw-font-s-14);\n  letter-spacing: normal;\n  color-scheme: inherit;\n  --wf-card: var(--dsw-alias-bg-layer-3);\n  --wf-input: var(--dsw-alias-bg-layer-3);\n  --wf-font-heading: 600 18px/1.4 var(--dsw-font-family);\n  --wf-font-label: 500 13px/1.5 var(--dsw-font-family);\n  --wf-font-control: 13px/1.5 var(--dsw-font-family);\n  --wf-control-height: 36px;\n  --wf-control-radius: 8px;\n  --wf-card-radius: 12px;\n}\n.wf-root * {\n  box-sizing: border-box;\n}\n.wf-root button,\n.wf-root input,\n.wf-root textarea,\n.wf-root select {\n  font: inherit;\n}\n.wf-root button {\n  cursor: pointer;\n}\n.wf-root button:disabled {\n  cursor: not-allowed;\n  opacity: .4;\n}\n.wf-root button:focus-visible,\n.wf-root input:focus-visible,\n.wf-root textarea:focus-visible,\n.wf-root select:focus-visible,\n.wf-root [tabindex]:focus-visible {\n  outline: 2px solid var(--wf-accent);\n  outline-offset: 3px;\n}\n.wf-root button {\n  border: 0;\n  color: inherit;\n}\n.wf-root input,\n.wf-root select,\n.wf-root textarea {\n  border: 1px solid var(--wf-line);\n  background: var(--wf-input);\n  color: var(--wf-text);\n  min-width: 0;\n  width: 100%;\n  transition: border-color .15s;\n  border-radius: var(--wf-control-radius);\n  padding: 6px 12px;\n  font: var(--wf-font-control);\n  line-height: 1.5;\n}\n.wf-root input:hover,\n.wf-root select:hover,\n.wf-root textarea:hover {\n  border-color: var(--wf-line);\n}\n.wf-root input:focus,\n.wf-root select:focus,\n.wf-root textarea:focus {\n  border-color: var(--wf-accent);\n  outline: none;\n  box-shadow: none;\n}\n.wf-root input::placeholder,\n.wf-root textarea::placeholder {\n  color: var(--wf-dim);\n}\n.wf-root textarea {\n  resize: vertical;\n  line-height: 1.5;\n  min-height: 72px;\n}\n.wf-root input[type=checkbox],\n.wf-root input[type=radio] {\n  width: 15px;\n  height: 15px;\n  margin: 0;\n  padding: 0;\n  accent-color: var(--wf-accent);\n  flex: 0 0 auto;\n}\n.wf-root button svg {\n  flex-shrink: 0;\n}\n.wf-root h1,\n.wf-root h2,\n.wf-root h3,\n.wf-root p {\n  margin: 0;\n}\n.wf-root a {\n  color: var(--wf-accent);\n}\n.wf-modal-root {\n  position: fixed;\n  inset: 0;\n  z-index: 1000;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  padding: 24px;\n  background: var(--dsw-alias-bg-mask-1);\n  backdrop-filter: var(--dsw-mask-blur);\n}\n.wf-panel {\n  position: relative;\n  display: flex;\n  flex-direction: column;\n  width: 100%;\n  height: 100%;\n  min-height: 560px;\n  overflow: hidden;\n  background: var(--wf-bg);\n  border: 1px solid var(--dsw-alias-border-inverted);\n  border-radius: 24px;\n  outline: none;\n  box-shadow: var(--dsw-shadow-lv3);\n}\n.wf-modal-root .wf-panel {\n  width: min(1120px, 100%);\n  height: min(800px, calc(100vh - 48px));\n  max-height: calc(100vh - 48px);\n  min-height: 0;\n}\n.wf-modal-root .wf-expanded {\n  width: 100%;\n  height: 100%;\n  max-height: 100%;\n}\n.wf-header {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  flex-shrink: 0;\n  padding: 0 24px;\n  background: var(--wf-panel);\n  border-bottom: 1px solid var(--wf-line);\n  height: 54px;\n}\n.wf-header-title {\n  display: flex;\n  align-items: baseline;\n  gap: 12px;\n  min-width: 0;\n  flex: 1;\n}\n.wf-header h1 {\n  letter-spacing: normal;\n  font: var(--dsw-font-base-strong-16);\n}\n.wf-header-title > span {\n  color: var(--wf-muted);\n  border-left: 0;\n  padding-left: 0;\n  min-width: 0;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n  font: var(--dsw-font-xxs-12);\n}\n.wf-header-actions {\n  display: flex;\n  gap: 5px;\n  margin-left: auto;\n  flex-shrink: 0;\n}\n.wf-icon-button {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  background: transparent;\n  flex-shrink: 0;\n  width: 28px;\n  height: 28px;\n  padding: 0;\n  border-radius: 50%;\n  color: var(--wf-text) !important;\n}\n.wf-icon-button:hover {\n  background: var(--dsw-alias-interactive-bg-hover);\n  color: var(--wf-text) !important;\n}\n.wf-body {\n  display: flex;\n  min-height: 0;\n  flex: 1;\n  overflow: hidden;\n}\n.wf-sidebar {\n  width: 188px;\n  flex-shrink: 0;\n  padding: 16px 12px;\n  border-right: 1px solid var(--wf-line);\n  background: transparent;\n  overflow-y: auto;\n  display: flex;\n  flex-direction: column;\n}\n.wf-search {\n  display: flex;\n  align-items: center;\n  color: var(--wf-dim);\n  border: 1px solid var(--wf-line);\n  border-radius: 8px;\n  gap: 6px;\n  height: 32px;\n  padding: 0 8px;\n  background: var(--dsw-alias-bg-layer-1);\n}\n.wf-search input {\n  border: 0;\n  background: transparent;\n  box-shadow: none !important;\n  font: var(--dsw-font-s-14);\n  padding: 0;\n  height: 30px;\n}\n.wf-search input:focus {\n  border: 0;\n}\n.wf-sidebar-heading {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  margin: 23px 8px 9px;\n  color: var(--wf-dim);\n  letter-spacing: normal;\n  font-weight: 500;\n  height: 18px;\n  font: var(--dsw-font-xxs-12);\n}\n.wf-sidebar-heading > span:last-child:not(:first-child) {\n  font: 12px var(--ds-font-family-code);\n  color: var(--wf-dim);\n}\n.wf-nav-item {\n  width: 100%;\n  display: flex;\n  align-items: center;\n  text-align: left;\n  background: transparent;\n  margin: 2px 0;\n  border-radius: 12px;\n  gap: 8px;\n  color: var(--wf-text) !important;\n  padding: 9px 12px;\n}\n.wf-nav-item:hover,\n.wf-nav-flat:hover,\n.wf-sidebar-add:hover {\n  background: var(--dsw-alias-interactive-bg-hover);\n}\n.wf-nav-item.is-active {\n  background: var(--dsw-specific-sidebar-nav-item-active);\n  color: var(--wf-text) !important;\n  box-shadow: none;\n}\n.wf-avatar {\n  width: 32px;\n  height: 32px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  background: var(--wf-card);\n  border: 1px solid var(--wf-line);\n  border-radius: 8px;\n  color: var(--wf-muted);\n  flex-shrink: 0;\n}\n.is-active > .wf-avatar {\n  border-color: var(--wf-line);\n  background: var(--dsw-alias-interactive-bg-active);\n  color: var(--wf-text);\n}\n.wf-nav-label {\n  min-width: 0;\n  flex: 1;\n}\n.wf-nav-label strong {\n  display: block;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n  font: var(--dsw-font-s-14);\n}\n.wf-nav-label small {\n  display: block;\n  color: var(--wf-muted);\n  margin-top: 2px;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n  font: var(--dsw-font-xxs-12);\n}\n.wf-sidebar-add {\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  margin: 12px 5px 0;\n  border: 1px solid var(--wf-line) !important;\n  background: transparent;\n  height: 36px;\n  padding: 0 14px;\n  gap: 4px;\n  border-radius: 18px;\n  font: var(--dsw-font-s-14);\n  color: var(--wf-text) !important;\n}\n.wf-sidebar-add.is-active {\n  color: var(--wf-accent) !important;\n  border-color: var(--wf-line) !important;\n}\n.wf-nav-flat {\n  width: 100%;\n  display: flex;\n  align-items: center;\n  background: transparent;\n  border-radius: 12px;\n  text-align: left;\n  min-height: 40px;\n  font: var(--dsw-font-s-14);\n  gap: 8px;\n  padding: 9px 12px;\n  color: var(--wf-text) !important;\n}\n.wf-nav-flat.is-active {\n  background: var(--dsw-specific-sidebar-nav-item-active);\n  color: var(--wf-text) !important;\n}\n.wf-nav-flat > span:last-child:not(:nth-child(2)),\n.wf-nav-flat > small {\n  margin-left: auto;\n  color: var(--wf-dim);\n  font: var(--dsw-font-xxs-12);\n}\n.wf-ellipsis {\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n.wf-sidebar-empty {\n  color: var(--wf-dim);\n  padding: 15px 10px;\n  font: var(--dsw-font-xxs-12);\n}\n.wf-editor {\n  display: flex;\n  flex: 1;\n  flex-direction: column;\n  min-width: 0;\n  overflow: hidden;\n}\n.wf-editor-hero {\n  padding: 20px 24px;\n  background: transparent;\n  border-bottom: 1px solid var(--wf-line-soft);\n}\n.wf-title-row {\n  display: flex;\n  align-items: center;\n  gap: 13px;\n}\n.wf-title-row > div {\n  min-width: 0;\n  flex: 1;\n}\n.wf-title-row h2 {\n  letter-spacing: normal;\n  font: var(--wf-font-heading);\n}\n.wf-title-row p {\n  color: var(--wf-muted);\n  font-size: var(--dsw-font-xs-13-font-size);\n  margin-top: 5px;\n  white-space: nowrap;\n  text-overflow: ellipsis;\n  overflow: hidden;\n}\n.wf-pill {\n  padding: 4px 9px;\n  border: 1px solid var(--wf-line);\n  border-radius: 20px;\n  color: var(--wf-muted);\n  white-space: nowrap;\n  font: var(--dsw-font-xxs-12);\n}\n.wf-pill-green {\n  background: var(--dsw-alias-state-success-tertiary);\n  border-color: var(--dsw-alias-state-success-secondary);\n  color: var(--wf-green);\n}\n.wf-basic-fields {\n  display: grid;\n  grid-template-columns: 1fr 1fr;\n  margin-top: 16px;\n  gap: 12px;\n}\n.wf-basic-fields .wf-field {\n  margin: 0;\n}\n.wf-basic-fields .wf-field-label {\n  font: var(--wf-font-label);\n  color: var(--wf-text);\n  margin-bottom: 0;\n}\n.wf-basic-fields input,\n.wf-basic-fields select {\n  font: var(--wf-font-control);\n  padding: 0 12px;\n  background: var(--wf-input);\n}\n.wf-module-tabs {\n  display: flex;\n  flex-shrink: 0;\n  border-bottom: 1px solid var(--wf-line);\n  background: transparent;\n  overflow-x: auto;\n  scrollbar-width: none;\n  padding: 0 24px;\n  gap: 22px;\n}\n.wf-module-tabs button {\n  display: flex;\n  align-items: center;\n  gap: 6px;\n  background: transparent;\n  border-radius: 0;\n  white-space: nowrap;\n  position: relative;\n  padding: 7px 1px 9px;\n  font: var(--dsw-font-xs-13);\n  border-bottom: 0;\n  color: var(--dsw-alias-label-tertiary);\n}\n.wf-module-tabs button:hover {\n  color: var(--wf-text);\n}\n.wf-module-tabs button.is-active {\n  color: var(--wf-text);\n}\n.wf-tab-dot {\n  width: 3px;\n  height: 3px;\n  background: var(--wf-card);\n  border-radius: 50%;\n  display: none;\n}\n.wf-tab-dot.is-done {\n  background: var(--wf-green);\n}\n.wf-module-content {\n  overflow-y: auto;\n  flex: 1;\n  min-height: 0;\n  padding: 24px;\n}\n.wf-module-form {\n  display: flex;\n  flex-direction: column;\n  gap: 24px;\n}\n.wf-field {\n  display: flex;\n  flex-direction: column;\n  min-width: 0;\n  gap: 6px;\n}\n.wf-field-label {\n  display: flex;\n  align-items: center;\n  gap: 7px;\n  color: var(--wf-text);\n  font: var(--wf-font-label);\n}\n.wf-count {\n  color: var(--wf-dim);\n  font: 12px var(--ds-font-family-code);\n  font-weight: 400;\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  min-width: 17px;\n  height: 17px;\n  padding: 0 4px;\n  border-radius: 4px;\n  background: var(--wf-card);\n}\n.wf-hint {\n  display: block;\n  color: var(--wf-dim);\n  font: var(--dsw-font-xxs-12);\n}\n.wf-grid-two {\n  display: grid;\n  grid-template-columns: 1fr 1fr;\n  gap: 13px;\n}\n.wf-string-list {\n  display: flex;\n  flex-direction: column;\n  gap: 6px;\n}\n.wf-list-row {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n}\n.wf-line-no {\n  font: 12px var(--ds-font-family-code);\n  color: var(--wf-dim);\n  flex-shrink: 0;\n}\n.wf-list-row input {\n  font: var(--wf-font-control);\n  padding: 0 12px;\n}\n.wf-list-row .wf-icon-button {\n  width: 28px;\n  height: 28px;\n}\n.wf-inline-add {\n  display: inline-flex;\n  align-items: center;\n  align-self: flex-start;\n  gap: 5px;\n  background: transparent;\n  color: var(--wf-accent) !important;\n  font: var(--dsw-font-xs-13);\n  min-height: 28px;\n  padding: 4px 0;\n}\n.wf-inline-add:hover {\n  color: var(--wf-text) !important;\n}\n.wf-record {\n  background: var(--wf-card);\n  border: 1px solid var(--wf-line);\n  display: flex;\n  flex-direction: column;\n  gap: 12px;\n  border-radius: var(--wf-card-radius);\n  padding: 14px 16px;\n}\n.wf-record-title {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  font-size: var(--dsw-font-xs-13-font-size);\n  color: var(--wf-muted);\n}\n.wf-record-title strong {\n  font-size: 15px;\n  line-height: 21px;\n  font-weight: 600;\n}\n.wf-record-title > .wf-icon-button {\n  margin-left: auto;\n}\n.wf-record-title > .wf-tag {\n  margin-left: auto;\n}\n.wf-section-label {\n  display: block;\n  font: var(--dsw-font-xs-strong-13);\n  color: var(--wf-text);\n}\n.wf-toggle-group {\n  background: var(--wf-card);\n  border: 1px solid var(--wf-line);\n  border-radius: var(--wf-card-radius);\n  padding: 0 16px;\n}\n.wf-toggle-row {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 16px;\n  padding: 14px 0;\n  cursor: pointer;\n  min-width: 0;\n}\n.wf-toggle-row + .wf-toggle-row {\n  border-top: 1px solid var(--wf-line-soft);\n}\n.wf-toggle-label {\n  display: block;\n  color: var(--wf-text);\n  font: var(--dsw-font-xs-13);\n}\n.wf-toggle-row .wf-hint {\n  margin-top: 4px;\n}\n.wf-root .wf-switch {\n  appearance: none;\n  position: relative;\n  width: 32px;\n  height: 20px;\n  border-radius: 12px;\n  background: var(--dsw-alias-bg-overlay);\n  border: 1px solid var(--wf-line);\n  padding: 0;\n  margin: 0;\n  cursor: pointer;\n  flex-shrink: 0;\n  transition: background .15s;\n  border-color: transparent;\n}\n.wf-root .wf-switch:before {\n  content: \"\";\n  width: 14px;\n  height: 14px;\n  background: var(--dsw-alias-label-primary-inverted);\n  position: absolute;\n  top: 2px;\n  left: 2px;\n  border-radius: 50%;\n  transition: transform .15s;\n}\n.wf-root .wf-switch:checked {\n  background: var(--dsw-alias-button-primary-fill);\n  border-color: transparent;\n}\n.wf-root .wf-switch:checked:before {\n  transform: translateX(12px);\n  background: var(--dsw-alias-label-primary-foreground);\n}\n.wf-callout {\n  display: flex;\n  align-items: flex-start;\n  gap: 9px;\n  border: 1px solid var(--wf-line);\n  border-radius: 8px;\n  background: var(--wf-card);\n  color: var(--wf-muted);\n  font-size: var(--dsw-font-xs-13-font-size);\n  line-height: 1.5;\n  padding: 13px 14px;\n  margin: 6px 0;\n}\n.wf-callout > svg {\n  flex-shrink: 0;\n  margin-top: 2px;\n}\n.wf-choice-cards {\n  display: grid;\n  grid-template-columns: 1fr 1fr;\n  gap: 12px;\n}\n.wf-choice {\n  cursor: pointer;\n  display: flex;\n  flex-direction: column;\n  align-items: flex-start;\n  gap: 9px;\n  position: relative;\n  border: 1px solid var(--wf-line);\n  color: var(--wf-muted);\n  background: var(--wf-card);\n  border-radius: var(--wf-card-radius);\n  padding: 14px 16px;\n}\n.wf-choice > input {\n  position: absolute;\n  right: 12px;\n  top: 12px;\n}\n.wf-choice strong {\n  font-weight: 500;\n  font-size: var(--dsw-font-xs-13-font-size);\n}\n.wf-choice > span {\n  font-size: var(--dsw-font-xs-13-font-size);\n  line-height: 1.5;\n}\n.wf-choice.is-selected {\n  border-color: var(--wf-line);\n  background: var(--dsw-alias-interactive-bg-active);\n  color: var(--wf-text);\n}\n.wf-check-list {\n  border: 1px solid var(--wf-line);\n  border-radius: 8px;\n  padding: 8px 11px;\n  background: var(--wf-card);\n}\n.wf-check-row {\n  display: flex;\n  align-items: center;\n  gap: 9px;\n  padding: 8px 0;\n  cursor: pointer;\n}\n.wf-check-row > span {\n  flex: 1;\n  font-size: var(--dsw-font-xs-13-font-size);\n}\n.wf-check-row small {\n  margin-left: 10px;\n  color: var(--wf-dim);\n  font-size: var(--dsw-font-xs-13-font-size);\n}\n.wf-editor-actions {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  padding: 14px 24px;\n  border-top: 1px solid var(--wf-line);\n  background: var(--wf-panel);\n  flex-shrink: 0;\n}\n.wf-editor-actions > span {\n  margin-right: auto;\n  color: var(--wf-dim);\n  font: var(--dsw-font-xxs-12);\n}\n.wf-button {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  background: transparent;\n  border: 1px solid var(--wf-line) !important;\n  border-radius: 18px;\n  color: var(--wf-text) !important;\n  white-space: nowrap;\n  font: var(--dsw-font-s-14);\n  height: 36px;\n  gap: 4px;\n  padding: 0 14px;\n}\n.wf-button:hover {\n  background: var(--dsw-alias-interactive-bg-hover);\n  border-color: var(--wf-line) !important;\n}\n.wf-button.wf-primary {\n  background: var(--dsw-alias-button-primary-fill);\n  color: var(--dsw-alias-label-primary-foreground) !important;\n  border-color: transparent !important;\n  box-shadow: none;\n}\n.wf-button.wf-primary:hover {\n  background: var(--dsw-alias-button-primary-hover);\n}\n.wf-root .wf-danger-text {\n  color: var(--wf-red) !important;\n}\n.wf-form-actions {\n  display: flex;\n  align-items: center;\n  justify-content: flex-end;\n  gap: 8px;\n  padding-top: 8px;\n}\n.wf-accent-text {\n  color: var(--wf-accent);\n}\n.wf-status-dot {\n  width: 6px;\n  height: 6px;\n  border-radius: 50%;\n  background: var(--wf-dim);\n  display: inline-block;\n  flex-shrink: 0;\n}\n.wf-toast {\n  position: absolute;\n  top: 68px;\n  left: 50%;\n  transform: translateX(-50%);\n  z-index: 10;\n  background: var(--dsw-alias-bg-layer-3);\n  border: 1px solid var(--wf-line);\n  border-radius: 8px;\n  color: var(--wf-text);\n  font-size: var(--dsw-font-xs-13-font-size);\n  padding: 10px 17px;\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  box-shadow: var(--dsw-shadow-lv2);\n  max-width: 80%;\n  animation: wf-enter .15s ease-out;\n}\n.wf-banner {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  padding: 9px 20px;\n  font-size: var(--dsw-font-xs-13-font-size);\n  flex-shrink: 0;\n}\n.wf-banner > span {\n  flex: 1;\n  overflow-wrap: anywhere;\n}\n.wf-banner-error {\n  background: var(--dsw-alias-interactive-bg-hover-danger);\n  color: var(--wf-red);\n  border-bottom: 1px solid var(--wf-red);\n}\n.wf-loading {\n  flex: 1;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  gap: 12px;\n  min-height: 400px;\n  color: var(--wf-muted);\n  flex-direction: column;\n}\n.wf-spinner {\n  width: 20px;\n  height: 20px;\n  border-radius: 50%;\n  border: 2px solid var(--wf-line);\n  border-top-color: var(--wf-accent);\n  animation: wf-spin .9s linear infinite;\n}\n.wf-empty {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  justify-content: center;\n  min-height: 245px;\n  text-align: center;\n  padding: 40px;\n  color: var(--wf-muted);\n  width: 100%;\n}\n.wf-empty-icon {\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  width: 55px;\n  height: 55px;\n  background: var(--wf-card);\n  border: 1px solid var(--wf-line);\n  border-radius: 14px;\n  color: var(--wf-muted);\n  margin-bottom: 18px;\n}\n.wf-empty h3 {\n  font-size: 15px;\n  font-weight: 500;\n  color: var(--wf-text);\n}\n.wf-empty p {\n  font-size: var(--dsw-font-xs-13-font-size);\n  color: var(--wf-dim);\n  max-width: 390px;\n  margin-top: 7px;\n  line-height: 1.5;\n}\n.wf-tag {\n  display: inline-flex;\n  align-items: center;\n  color: var(--wf-muted);\n  border: 1px solid var(--wf-line);\n  background: var(--wf-card);\n  border-radius: 4px;\n  padding: 2px 6px;\n  white-space: nowrap;\n  font: var(--dsw-font-xxs-12);\n}\n.wf-artifact {\n  border: 1px solid var(--wf-line);\n  background: var(--wf-card);\n  border-radius: 8px;\n  margin-bottom: 10px;\n  padding: 13px;\n}\n.wf-artifact > strong {\n  display: flex;\n  align-items: center;\n  gap: 6px;\n  color: var(--wf-text);\n  font-size: var(--dsw-font-xs-13-font-size);\n  font-weight: 500;\n}\n.wf-artifact > code {\n  display: block;\n  margin-top: 8px;\n  font-size: var(--dsw-font-xs-13-font-size);\n  color: var(--wf-muted);\n  overflow-wrap: anywhere;\n}\n.wf-artifact > pre {\n  font: 12px/1.8 var(--ds-font-family-code);\n  color: var(--wf-text);\n  white-space: pre-wrap;\n  overflow-wrap: anywhere;\n  max-height: 360px;\n  overflow: auto;\n  margin-bottom: 0;\n}\n.wf-error-box {\n  padding: 12px;\n  border: 1px solid var(--wf-red);\n  border-radius: 8px;\n  background: var(--dsw-alias-interactive-bg-hover-danger);\n  color: var(--wf-red);\n  font-size: var(--dsw-font-xs-13-font-size);\n  white-space: pre-wrap;\n}\n@keyframes wf-spin {\n  to {\n    transform: rotate(360deg);\n  }\n}\n@keyframes wf-enter {\n  from {\n    opacity: 0;\n    margin-top: -4px;\n  }\n  to {\n    opacity: 1;\n    margin-top: 0;\n  }\n}\n@keyframes wf-pulse {\n  50% {\n    opacity: .35;\n  }\n}\n@media (min-width: 1450px) {\n  .wf-module-tabs button {\n    padding-left: 12px;\n    padding-right: 12px;\n  }\n  .wf-tab-dot {\n    display: block;\n  }\n}\n@media (max-width: 1120px) {\n  .wf-sidebar {\n    width: 191px;\n  }\n  .wf-editor-hero {\n    padding: 21px;\n  }\n  .wf-module-content {\n    padding: 22px;\n  }\n  .wf-module-tabs {\n    padding: 0 12px;\n  }\n  .wf-module-tabs svg {\n    width: 13px;\n    height: 13px;\n  }\n  .wf-basic-fields {\n    gap: 9px;\n  }\n  .wf-header {\n    padding: 0 19px;\n  }\n}\n@media (max-width: 930px) {\n  .wf-sidebar {\n    width: 184px;\n  }\n  .wf-module-tabs button {\n    flex: 1;\n    justify-content: center;\n  }\n  .wf-header-actions {\n    margin-left: auto;\n  }\n  .wf-header-title > span {\n    max-width: 220px;\n    overflow: hidden;\n    text-overflow: ellipsis;\n    white-space: nowrap;\n  }\n  .wf-modal-root {\n    padding: 14px;\n  }\n  .wf-modal-root .wf-panel {\n    max-height: calc(100vh - 28px);\n    height: calc(100vh - 28px);\n  }\n}\n@media (max-width: 650px) {\n  .wf-modal-root {\n    padding: 0;\n  }\n  .wf-modal-root .wf-panel {\n    height: 100dvh;\n    max-height: 100dvh;\n    border-radius: 0;\n    border: 0;\n  }\n  .wf-header {\n    height: 63px;\n    padding: 0 13px;\n    gap: 9px;\n  }\n  .wf-header-title {\n    gap: 9px;\n  }\n  .wf-header-title > span {\n    max-width: 140px;\n    padding-left: 9px;\n    font-size: var(--dsw-font-xs-13-font-size);\n  }\n  .wf-header-actions {\n    gap: 0;\n  }\n  .wf-sidebar {\n    width: 133px;\n    padding: 13px 7px;\n  }\n  .wf-nav-item {\n    gap: 6px;\n    padding: 8px 6px;\n  }\n  .wf-avatar {\n    width: 26px;\n    height: 26px;\n  }\n  .wf-avatar svg {\n    width: 14px;\n    height: 14px;\n  }\n  .wf-nav-label small {\n    font-size: var(--dsw-font-xs-13-font-size);\n  }\n  .wf-sidebar-heading {\n    font-size: var(--dsw-font-xs-13-font-size);\n    margin-left: 5px;\n    margin-right: 5px;\n  }\n  .wf-nav-flat {\n    gap: 6px;\n    padding: 9px 6px;\n  }\n  .wf-nav-flat svg {\n    width: 14px;\n  }\n  .wf-sidebar-add {\n    margin-left: 0;\n    margin-right: 0;\n  }\n  .wf-search {\n    padding: 0 6px;\n    gap: 4px;\n  }\n  .wf-editor-hero {\n    padding: 16px 14px;\n  }\n  .wf-title-row {\n    gap: 8px;\n  }\n  .wf-title-row p {\n    font-size: var(--dsw-font-xs-13-font-size);\n  }\n  .wf-title-row > .wf-pill {\n    display: none;\n  }\n  .wf-basic-fields {\n    grid-template-columns: 1fr;\n    margin-top: 15px;\n    gap: 9px;\n  }\n  .wf-module-tabs {\n    padding: 0 5px;\n  }\n  .wf-module-tabs button {\n    flex: none;\n  }\n  .wf-module-tabs svg {\n    display: none;\n  }\n  .wf-module-content {\n    padding: 18px 14px;\n  }\n  .wf-field-label {\n    font-size: var(--dsw-font-xs-13-font-size);\n  }\n  .wf-module-form {\n    gap: 19px;\n  }\n  .wf-list-row {\n    gap: 4px;\n  }\n  .wf-line-no {\n    display: none;\n  }\n  .wf-grid-two,\n  .wf-choice-cards {\n    grid-template-columns: 1fr;\n  }\n  .wf-choice {\n    padding: 12px;\n    gap: 6px;\n  }\n  .wf-toggle-label {\n    font-size: var(--dsw-font-xs-13-font-size);\n  }\n  .wf-hint {\n    font-size: var(--dsw-font-xs-13-font-size);\n  }\n  .wf-editor-actions {\n    padding: 11px 12px;\n    gap: 6px;\n  }\n  .wf-editor-actions > span {\n    display: none;\n  }\n  .wf-editor-actions .wf-button {\n    flex: 1;\n    padding: 0 8px;\n  }\n  .wf-form-actions {\n    flex-wrap: wrap;\n  }\n  .wf-callout {\n    font-size: var(--dsw-font-xs-13-font-size);\n    padding: 10px;\n    gap: 6px;\n  }\n  .wf-empty {\n    padding: 26px 12px;\n  }\n  .wf-empty h3 {\n    font-size: var(--dsw-font-xs-13-font-size);\n  }\n  .wf-empty p {\n    font-size: var(--dsw-font-xs-13-font-size);\n  }\n}\n@media (prefers-reduced-motion: reduce) {\n  .wf-root * {\n    animation: none !important;\n    transition: none !important;\n  }\n}\n.wf-root input.wf-switch {\n  appearance: none;\n  padding: 0;\n  width: 32px;\n  height: 20px;\n}\n.wf-root code,\n.wf-root pre {\n  font-family: var(--ds-font-family-code);\n}\n.wf-status-running {\n  color: var(--dsw-alias-state-business-primary);\n}\n.wf-status-succeeded {\n  color: var(--wf-green);\n}\n.wf-status-failed {\n  color: var(--wf-red);\n}\n.wf-status-awaiting-review,\n.wf-status-blocked {\n  color: var(--wf-warn);\n}\n.wf-status-dot.wf-status-running,\n.wf-status-dot.wf-status-succeeded,\n.wf-status-dot.wf-status-failed,\n.wf-status-dot.wf-status-awaiting-review,\n.wf-status-dot.wf-status-blocked {\n  background: currentColor;\n}\n.wf-root input:where(:not([type=checkbox]):not([type=radio])),\n.wf-root select {\n  height: var(--wf-control-height);\n  padding: 0 12px;\n}\n.wf-root .wf-search input {\n  height: 30px;\n  padding: 0;\n}\n.wf-root input:disabled,\n.wf-root select:disabled,\n.wf-root textarea:disabled {\n  color: var(--dsw-alias-label-tertiary);\n  cursor: default;\n}\n.wf-root input:disabled:hover,\n.wf-root select:disabled:hover,\n.wf-root textarea:disabled:hover {\n  border-color: var(--wf-line);\n}\n.wf-module-tabs button.is-active::after {\n  content: \"\";\n  position: absolute;\n  right: 0;\n  bottom: -1px;\n  left: 0;\n  height: 2px;\n  border-radius: 2px 2px 0 0;\n  background: var(--wf-text);\n}\n\n/* src/ui/graph-horses.css */\n.wf-graph-workspace {\n  container: graph-horses / inline-size;\n  display: flex;\n  flex-direction: column;\n  width: 100%;\n  height: 100%;\n  min-width: 0;\n  min-height: 0;\n  overflow: hidden;\n  background: var(--wf-bg);\n}\n.wf-graph-header {\n  display: flex;\n  align-items: center;\n  gap: 16px;\n  padding: 10px 20px;\n  flex: none;\n}\n.wf-graph-header > .wf-graph-brand {\n  flex: 0 0 auto;\n  min-width: 0;\n}\n.wf-graph-header h1 {\n  font: var(--wf-font-heading, 600 18px/1.4 var(--dsw-font-family));\n}\n.wf-graph-sections {\n  display: flex;\n  gap: 20px;\n  padding: 0 20px;\n  border-bottom: 1px solid var(--wf-line);\n  flex: none;\n}\n.wf-graph-sections > button {\n  display: flex;\n  align-items: center;\n  gap: 7px;\n  min-height: 36px;\n  padding: 0 2px;\n  border-bottom: 2px solid transparent;\n  background: transparent;\n  color: var(--wf-muted);\n  white-space: nowrap;\n}\n.wf-graph-sections > button.is-active {\n  color: var(--wf-text);\n  border-bottom-color: var(--wf-accent);\n}\n.wf-graph-sections > button > span {\n  font: var(--dsw-font-xxs-12);\n  color: var(--wf-dim);\n}\n.wf-graph-content {\n  display: flex;\n  flex: 1;\n  min-width: 0;\n  min-height: 0;\n  overflow: hidden;\n}\n.wf-graph-content > .wf-root {\n  height: 100%;\n  width: 100%;\n  min-height: 0;\n}\n.wf-graph-content > .wf-root > .wf-panel {\n  border: 0;\n  border-radius: 0;\n  box-shadow: none;\n  min-height: 0;\n}\n.wf-graph-content > .wf-root .wf-header {\n  height: 44px;\n  padding-inline: 24px;\n}\n.wf-graph-content > .wf-root .wf-header h1 {\n  font: var(--dsw-font-xs-13);\n  color: var(--wf-muted);\n}\n.wf-library-body {\n  display: flex;\n  width: 100%;\n  height: 100%;\n  min-height: 0;\n}\n.wf-library-main {\n  display: flex;\n  flex: 1;\n  flex-direction: column;\n  min-width: 0;\n  min-height: 0;\n}\n.wf-library-main > .wf-team-editor {\n  min-height: 0;\n}\n.wf-graph-workspace .wf-basic-fields.wf-employee-summary:has(> :nth-child(2):last-child) {\n  grid-template-columns: 1fr 1fr;\n}\n@media (max-width: 900px) {\n  .wf-graph-header {\n    padding: 10px 16px;\n    flex-wrap: wrap;\n  }\n  .wf-graph-sections {\n    padding-inline: 20px;\n  }\n}\n@media (max-width: 600px) {\n  .wf-graph-header {\n    padding: 10px 12px;\n    gap: 8px;\n  }\n  .wf-graph-sections {\n    gap: 16px;\n    padding-inline: 16px;\n    overflow-x: auto;\n  }\n  .wf-graph-sections > button {\n    gap: 4px;\n    font-size: 13px;\n  }\n  .wf-graph-sections > button > svg {\n    display: none;\n  }\n  .wf-graph-content > .wf-root .wf-body,\n  .wf-library-body {\n    flex-direction: column;\n  }\n  .wf-graph-content .wf-sidebar,\n  .wf-library-body > .wf-sidebar {\n    width: 100%;\n    max-height: 156px;\n    min-height: 64px;\n    border-right: 0;\n    border-bottom: 1px solid var(--wf-line);\n    padding: 8px 12px;\n    flex-shrink: 0;\n  }\n  .wf-graph-content .wf-sidebar-heading {\n    margin-top: 4px;\n  }\n  .wf-graph-content .wf-editor,\n  .wf-graph-content .wf-team-editor {\n    min-height: 200px;\n  }\n  .wf-graph-content > .wf-root .wf-header {\n    padding-inline: 16px;\n  }\n  .wf-graph-workspace .wf-basic-fields.wf-employee-summary:has(> :nth-child(2):last-child) {\n    grid-template-columns: 1fr;\n  }\n}\n@container graph-horses (max-width: 900px) {\n  .wf-graph-header {\n    padding: 10px 16px;\n    flex-wrap: wrap;\n  }\n  .wf-graph-sections {\n    padding-inline: 20px;\n  }\n}\n@container graph-horses (max-width: 600px) {\n  .wf-graph-header {\n    padding: 10px 12px;\n    gap: 8px;\n    flex-wrap: wrap;\n  }\n  .wf-graph-sections {\n    gap: 16px;\n    padding-inline: 16px;\n    overflow-x: auto;\n  }\n  .wf-graph-sections > button {\n    gap: 4px;\n    font-size: 13px;\n  }\n  .wf-graph-sections > button > svg {\n    display: none;\n  }\n  .wf-graph-content > .wf-root .wf-body,\n  .wf-library-body {\n    flex-direction: column;\n  }\n  .wf-graph-content .wf-sidebar,\n  .wf-library-body > .wf-sidebar {\n    width: 100%;\n    max-height: 156px;\n    min-height: 64px;\n    border-right: 0;\n    border-bottom: 1px solid var(--wf-line);\n    padding: 8px 12px;\n    flex-shrink: 0;\n  }\n  .wf-graph-content .wf-sidebar-heading {\n    margin-top: 4px;\n  }\n  .wf-graph-content .wf-editor,\n  .wf-graph-content .wf-team-editor {\n    min-height: 200px;\n  }\n  .wf-graph-content > .wf-root .wf-header {\n    padding-inline: 16px;\n  }\n  .wf-basic-fields,\n  .wf-basic-fields.wf-employee-summary,\n  .wf-graph-workspace .wf-basic-fields.wf-employee-summary:has(> :nth-child(2):last-child),\n  .wf-grid-two,\n  .wf-choice-cards {\n    grid-template-columns: minmax(0, 1fr);\n  }\n  .wf-employee-fields .wf-editor-hero {\n    max-height: 42vh;\n    overflow-y: auto;\n  }\n  .wf-editor-hero {\n    padding: 16px;\n  }\n  .wf-module-tabs {\n    padding-inline: 16px;\n    gap: 16px;\n  }\n  .wf-module-content {\n    padding: 18px 16px;\n  }\n  .wf-editor-actions {\n    padding: 12px 16px;\n    gap: 6px;\n    flex-wrap: wrap;\n  }\n  .wf-editor-actions > span {\n    flex-basis: 100%;\n  }\n  .wf-editor-actions .wf-button {\n    flex: 1;\n    padding-inline: 8px;\n  }\n  .wf-team-toolbar {\n    padding: 16px 16px 12px;\n    flex-wrap: wrap;\n  }\n  .wf-team-content {\n    padding: 16px;\n  }\n  .wf-team-member-row {\n    grid-template-columns: minmax(0, 1fr) 28px;\n  }\n  .wf-team-member-row > .wf-field:nth-child(2) {\n    grid-row: 2;\n  }\n  .wf-team-member-row > button {\n    grid-column: 2;\n    grid-row: 1;\n  }\n  .wf-team-member-add {\n    flex-wrap: wrap;\n  }\n  .wf-form-actions {\n    flex-wrap: wrap;\n  }\n}\n\n/* src/ui/execution-review.css */\n.wf-execution-review {\n  display: flex;\n  flex-direction: column;\n  min-width: 0;\n  min-height: 0;\n  height: 100%;\n}\n.wf-execution-review > header {\n  display: flex;\n  align-items: center;\n  gap: 16px;\n  padding: 14px 24px;\n  border-bottom: 1px solid var(--wf-line);\n}\n.wf-execution-review > header > div {\n  flex: 1;\n  min-width: 0;\n}\n.wf-execution-review h2 {\n  font: var(--dsw-font-base-strong-16);\n}\n.wf-execution-review header p {\n  color: var(--wf-muted);\n  font: var(--dsw-font-xs-13);\n  margin-top: 4px;\n}\n.wf-execution-content {\n  overflow: auto;\n  min-height: 0;\n  padding: 16px 24px 32px;\n}\n.wf-execution-content > section {\n  margin-bottom: 20px;\n}\n.wf-execution-content h3,\n.wf-execution-content h4 {\n  margin-bottom: 8px;\n  font: var(--dsw-font-base-strong-16);\n}\n.wf-execution-content h4 {\n  margin-top: 12px;\n  font: var(--dsw-font-xs-13);\n  color: var(--wf-muted);\n}\n.wf-execution-content p,\n.wf-execution-content pre {\n  white-space: pre-wrap;\n  overflow-wrap: anywhere;\n}\n.wf-execution-content pre {\n  font: var(--dsw-font-code-s-12, 12px/1.7 monospace);\n  max-height: 48vh;\n  overflow: auto;\n  margin-block: 10px;\n}\n.wf-execution-content details {\n  margin-block: 10px;\n}\n.wf-execution-content summary {\n  cursor: pointer;\n  color: var(--wf-muted);\n}\n.wf-execution-content ul {\n  padding-left: 20px;\n}\n\n/* src/ui/conversation-workflow-wiki.css */\n.wf-conversation-wiki {\n  --wf-panel: var(--dsw-alias-bg-base);\n  --wf-text: var(--dsw-alias-label-primary);\n  --wf-line: var(--dsw-alias-border-l2);\n  --wf-muted: var(--dsw-alias-label-secondary);\n  display: flex;\n  flex-direction: column;\n  min-width: 0;\n  min-height: 0;\n  padding: 0;\n  max-height: calc(100dvh - 170px);\n  overflow-y: auto;\n}\n.wf-conversation-wiki-empty {\n  margin: 0;\n  padding: 12px 20px;\n  color: var(--wf-muted);\n}\n.wf-conversation-wiki-viewer {\n  display: flex;\n  height: min(640px, 67dvh);\n  min-height: 260px;\n  overflow: hidden;\n}\n@media (max-width: 720px) {\n  .wf-conversation-wiki-viewer {\n    height: 64dvh;\n  }\n}\n@media (max-width: 520px) {\n  .wf-conversation-wiki {\n    max-height: calc(100dvh - 130px);\n  }\n}\n\n/* src/ui/conversation-workflow.css */\n.wf-conversation-workflow-picker {\n  position: relative;\n  display: flex;\n  align-items: center;\n  min-width: 0;\n}\n.wf-conversation-workflow-trigger {\n  max-width: 220px;\n}\n.wf-conversation-workflow-trigger > span {\n  min-width: 0;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n.wf-conversation-workflow-trigger > svg {\n  flex: none;\n}\n.wf-conversation-workflow-chevron {\n  transform: rotate(-90deg);\n}\n.wf-conversation-workflow-trigger:disabled {\n  cursor: default;\n  opacity: .55;\n}\n.wf-conversation-workflow-menu {\n  position: absolute;\n  z-index: 40;\n  bottom: calc(100% + 8px);\n  left: 0;\n  width: 280px;\n  max-width: calc(100vw - 40px);\n  border: 1px solid var(--dsw-alias-border-l2);\n  border-radius: 10px;\n  background: var(--dsw-alias-bg-layer-2, var(--dsw-alias-bg-base));\n  box-shadow: var(--dsw-elevation-soft);\n  padding: 4px;\n  color: var(--dsw-alias-label-primary);\n  font: var(--dsw-font-xxs-12);\n}\n.wf-conversation-workflow-options {\n  max-height: min(320px, 60vh);\n  overflow-y: auto;\n  outline: none;\n}\n.wf-conversation-workflow-option {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 12px;\n  min-height: 36px;\n  padding: 6px 10px;\n  border-radius: 6px;\n  cursor: pointer;\n  box-sizing: border-box;\n}\n.wf-conversation-workflow-option > span {\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n}\n.wf-conversation-workflow-option > svg {\n  flex: none;\n}\n.wf-conversation-workflow-option.is-active {\n  background: var(--dsw-alias-interactive-bg-hover);\n}\n.wf-conversation-workflow-option[aria-disabled=true] {\n  opacity: .45;\n  cursor: default;\n}\n.wf-conversation-workflow-error {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  padding: 6px 8px;\n  color: var(--dsw-alias-state-error-primary);\n  font: var(--dsw-font-xxs-12);\n  overflow-wrap: anywhere;\n}\n.wf-conversation-workflow-error button {\n  flex: none;\n  border: 0;\n  padding: 2px 4px;\n  background: transparent;\n  color: var(--dsw-alias-label-primary);\n  cursor: pointer;\n  font: inherit;\n}\n.wf-conversation-workflow-inline-error {\n  max-width: 200px;\n  padding: 0 4px;\n}\n.wf-conversation-workflow-inline-error > span {\n  max-width: 120px;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n}\n.wf-conversation-workflow-recovery {\n  position: absolute;\n  bottom: calc(100% + 8px);\n  left: 0;\n  z-index: 40;\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  width: 300px;\n  max-width: calc(100vw - 48px);\n  padding: 10px;\n  border: 1px solid var(--dsw-alias-border-l2);\n  border-radius: 8px;\n  background: var(--dsw-alias-bg-layer-2, var(--dsw-alias-bg-base));\n  color: var(--dsw-alias-label-secondary);\n  font: var(--dsw-font-xxs-12);\n  line-height: 1.5;\n  box-shadow: var(--dsw-elevation-soft);\n}\n.wf-conversation-workflow-recovery button {\n  flex: none;\n  padding: 4px 6px;\n  border: 1px solid var(--dsw-alias-border-l2);\n  border-radius: 6px;\n  background: transparent;\n  color: var(--dsw-alias-label-primary);\n  font: inherit;\n  cursor: pointer;\n}\n.wf-conversation-workflow-recovery button:focus-visible {\n  outline: 2px solid var(--dsw-alias-state-business-primary);\n  outline-offset: 2px;\n}\n.wf-conversation-workflow-bar {\n  display: flex;\n  align-items: center;\n  flex: none;\n  --wf-workflow-gap: 8px;\n  gap: var(--wf-workflow-gap);\n  width: 1440px;\n  min-width: 0;\n  max-width: min(76vw, 1440px, max(88px, calc(100vw - 352px)));\n  max-width: min(76cqw, 1440px, max(88px, calc(100cqw - 352px)));\n  margin-inline-end: 28px;\n}\n.wf-conversation-workflow-steps {\n  display: flex;\n  align-items: center;\n  flex: 1;\n  gap: 0;\n  min-width: 0;\n  overflow: hidden;\n}\n.wf-conversation-workflow-step {\n  position: relative;\n  display: inline-flex;\n  flex-direction: column;\n  align-items: center;\n  justify-content: center;\n  flex: 1 1 88px;\n  min-width: 0;\n  max-width: 110px;\n  gap: 3px;\n  height: 52px;\n  padding: 2px 4px;\n  border: 0;\n  border-radius: 4px;\n  background: transparent;\n  color: var(--dsw-alias-label-secondary);\n  font: var(--dsw-font-xxs-12);\n  white-space: nowrap;\n  cursor: pointer;\n}\n.wf-conversation-workflow-step::after {\n  content: \"\";\n  position: absolute;\n  top: 16px;\n  left: calc(50% + 14px);\n  width: calc(100% - 28px);\n  height: 1px;\n  background: var(--dsw-alias-border-l2);\n  pointer-events: none;\n}\n.wf-conversation-workflow-step:last-of-type::after {\n  display: none;\n}\n.wf-conversation-workflow-dot {\n  position: relative;\n  z-index: 1;\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  width: 28px;\n  height: 28px;\n  flex: none;\n  border-radius: 50%;\n  corner-shape: round;\n  box-sizing: border-box;\n  color: var(--dsw-static-neutral-1000, #000);\n  background: var(--dsw-alias-label-tertiary);\n  border: 1px solid var(--dsw-alias-border-l2);\n}\n.wf-conversation-workflow-dot::before {\n  content: \"\";\n  position: absolute;\n  inset: 3px;\n  border: 1px solid currentColor;\n  border-radius: inherit;\n  corner-shape: round;\n  opacity: .35;\n  pointer-events: none;\n}\n.wf-conversation-workflow-step-number {\n  position: relative;\n  font: var(--dsw-font-xxs-12);\n  font-weight: 600;\n  font-variant-numeric: tabular-nums;\n  line-height: 1;\n}\n.wf-conversation-workflow-step-label,\n.wf-conversation-workflow-contact {\n  display: block;\n  width: 100%;\n  min-width: 0;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n  text-align: center;\n}\n.wf-conversation-workflow-step.is-completed .wf-conversation-workflow-dot,\n.wf-conversation-workflow-dot.is-completed {\n  background: #fff;\n  border-color: var(--dsw-alias-label-tertiary);\n}\n.wf-conversation-workflow-step.is-current .wf-conversation-workflow-dot,\n.wf-conversation-workflow-dot.is-current {\n  background: var(--dsw-alias-state-business-primary);\n  border-color: var(--dsw-alias-state-business-primary);\n}\n.wf-conversation-workflow-step.is-current {\n  color: var(--dsw-alias-state-business-primary);\n}\n.wf-conversation-workflow-more,\n.wf-conversation-workflow-details-trigger {\n  flex: none;\n  padding: 4px;\n  border: 0;\n  border-radius: 4px;\n  background: transparent;\n  color: var(--dsw-alias-label-secondary);\n  font: var(--dsw-font-xxs-12);\n  cursor: pointer;\n}\n.wf-conversation-workflow-more {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  width: 16px;\n  padding: 0;\n  cursor: default;\n  pointer-events: none;\n  user-select: none;\n}\n.wf-conversation-workflow-details-trigger {\n  position: relative;\n  z-index: 2;\n  white-space: nowrap;\n}\n.wf-conversation-workflow-contact {\n  position: absolute;\n  color: var(--dsw-alias-label-secondary);\n  font: var(--dsw-font-xxs-12);\n  line-height: 1.5;\n  text-align: left;\n  pointer-events: none;\n}\n.wf-conversation-workflow-contact[data-visible=false] {\n  visibility: hidden;\n}\n.wf-conversation-workflow-details-trigger:hover {\n  background: var(--dsw-alias-interactive-bg-hover);\n  color: var(--dsw-alias-label-primary);\n}\n.wf-conversation-workflow-step:hover:not(:disabled) {\n  background: var(--dsw-alias-interactive-bg-hover);\n}\n.wf-conversation-workflow-step:focus-visible,\n.wf-conversation-workflow-error button:focus-visible {\n  outline: 2px solid var(--dsw-alias-state-business-primary);\n  outline-offset: -2px;\n}\n.wf-conversation-workflow-step:disabled {\n  cursor: default;\n  opacity: .6;\n}\n.wf-conversation-workflow-details-trigger:focus-visible {\n  outline: 2px solid var(--dsw-alias-state-business-primary);\n  outline-offset: -2px;\n}\n.wf-conversation-details {\n  width: min(880px, calc(100vw - 32px));\n  max-height: calc(100dvh - 40px);\n  padding: 0;\n  border: 1px solid var(--dsw-alias-border-l2);\n  border-radius: 10px;\n  background: var(--dsw-alias-bg-base);\n  color: var(--dsw-alias-label-primary);\n  box-shadow: var(--dsw-elevation-soft);\n  font: var(--dsw-font-xxs-12);\n}\n.wf-conversation-details::backdrop {\n  background: rgb(0 0 0 / .45);\n}\n.wf-conversation-details > header {\n  display: flex;\n  align-items: start;\n  justify-content: space-between;\n  gap: 16px;\n  padding: 16px 20px;\n  border-bottom: 1px solid var(--dsw-alias-border-l2);\n}\n.wf-conversation-details h2 {\n  margin: 0;\n  font-size: 16px;\n  font-weight: 600;\n}\n.wf-conversation-details h3 {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  margin: 0 0 8px;\n  font-size: 13px;\n  font-weight: 500;\n}\n.wf-conversation-details h3 > span,\n.wf-conversation-details header p {\n  font-size: 12px;\n  font-weight: 400;\n  color: var(--dsw-alias-label-secondary);\n}\n.wf-conversation-details header p {\n  margin: 6px 0 0;\n}\n.wf-conversation-details-actions {\n  display: flex;\n  flex: none;\n  align-items: center;\n  gap: 6px;\n}\n.wf-conversation-details button {\n  padding: 5px 10px;\n  border: 1px solid var(--dsw-alias-border-l2);\n  border-radius: 6px;\n  color: inherit;\n  background: transparent;\n  font: inherit;\n  cursor: pointer;\n}\n.wf-conversation-details button:hover:not(:disabled) {\n  background: var(--dsw-alias-interactive-bg-hover);\n}\n.wf-conversation-details button:disabled {\n  opacity: .5;\n  cursor: default;\n}\n.wf-conversation-details button:focus-visible,\n.wf-conversation-details select:focus-visible,\n.wf-conversation-details textarea:focus-visible {\n  outline: 2px solid var(--dsw-alias-state-business-primary);\n  outline-offset: 2px;\n}\n.wf-conversation-details-body {\n  padding: 16px 20px;\n  max-height: calc(100dvh - 145px);\n  overflow-y: auto;\n}\n.wf-conversation-details-select {\n  display: flex;\n  align-items: end;\n  gap: 12px;\n  margin-bottom: 16px;\n}\n.wf-conversation-details-select label {\n  display: flex;\n  flex: 1;\n  min-width: 0;\n  align-items: center;\n  gap: 12px;\n  color: var(--dsw-alias-label-secondary);\n  white-space: nowrap;\n}\n.wf-conversation-details select {\n  flex: 1;\n  min-width: 0;\n  padding: 6px 8px;\n  border: 1px solid var(--dsw-alias-border-l2);\n  border-radius: 6px;\n  background: var(--dsw-alias-bg-layer-2);\n  color: var(--dsw-alias-label-primary);\n  font: inherit;\n}\n.wf-conversation-details-select > button {\n  flex: none;\n}\n.wf-conversation-details-requirements {\n  display: grid;\n  grid-template-columns: repeat(3, minmax(0, 1fr));\n  gap: 16px;\n}\n.wf-conversation-details-requirements > section {\n  min-width: 0;\n}\n.wf-conversation-details p,\n.wf-conversation-details li {\n  line-height: 1.65;\n  overflow-wrap: anywhere;\n}\n.wf-conversation-details-requirements p {\n  margin: 0;\n  white-space: pre-wrap;\n}\n.wf-conversation-details ul {\n  margin: 0;\n  padding-left: 18px;\n}\n.wf-conversation-details-return {\n  margin: 12px 0 0;\n  color: var(--dsw-alias-label-tertiary);\n}\n.wf-conversation-delivery {\n  margin-top: 16px;\n  padding-top: 16px;\n  border-top: 1px solid var(--dsw-alias-border-l2);\n}\n.wf-conversation-delivery pre {\n  max-height: 240px;\n  overflow: auto;\n  margin: 8px 0;\n  white-space: pre-wrap;\n  overflow-wrap: anywhere;\n  font: inherit;\n  line-height: 1.65;\n}\n.wf-conversation-delivery code {\n  margin-left: 8px;\n  color: var(--dsw-alias-label-secondary);\n}\n.wf-conversation-delivery details {\n  margin: 8px 0;\n}\n.wf-conversation-review textarea {\n  width: 100%;\n  box-sizing: border-box;\n  padding: 8px;\n  margin-top: 12px;\n  border: 1px solid var(--dsw-alias-border-l2);\n  border-radius: 6px;\n  background: transparent;\n  color: inherit;\n  font: inherit;\n  resize: vertical;\n}\n.wf-conversation-review > div {\n  display: flex;\n  align-items: center;\n  justify-content: end;\n  gap: 8px;\n  margin-top: 8px;\n}\n.wf-conversation-review > div > span {\n  flex: 1;\n  color: var(--dsw-alias-label-tertiary);\n}\n.wf-conversation-details .is-destructive,\n.wf-conversation-details-error {\n  color: var(--dsw-alias-state-error-primary);\n}\n.wf-conversation-details-error {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 12px;\n}\n.wf-conversation-details-fold {\n  margin-top: 16px;\n  border-top: 1px solid var(--dsw-alias-border-l2);\n  padding-top: 12px;\n}\n.wf-conversation-details summary {\n  cursor: pointer;\n}\n.wf-conversation-details-fold > button,\n.wf-conversation-details-fold > div {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 12px;\n  width: 100%;\n  box-sizing: border-box;\n  padding: 8px;\n  margin-top: 4px;\n  text-align: left;\n}\n.wf-conversation-details-fold > button > span,\n.wf-conversation-details-fold > div > span {\n  min-width: 0;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n}\n.wf-conversation-details small {\n  flex: none;\n  color: var(--dsw-alias-label-secondary);\n}\n@media (max-width: 720px) {\n  .wf-conversation-workflow-trigger {\n    max-width: 160px;\n  }\n  .wf-conversation-workflow-bar {\n    max-width: min(46vw, max(88px, calc(100vw - 352px)));\n    max-width: min(46cqw, max(88px, calc(100cqw - 352px)));\n    --wf-workflow-gap: 4px;\n  }\n  .wf-conversation-workflow-inline-error {\n    max-width: 120px;\n  }\n  .wf-conversation-details-requirements {\n    grid-template-columns: 1fr;\n    gap: 12px;\n  }\n  .wf-conversation-details > header,\n  .wf-conversation-details-body {\n    padding: 12px;\n  }\n  .wf-conversation-details-select label {\n    flex-direction: column;\n    align-items: stretch;\n    gap: 4px;\n  }\n}\n\n/* src/ui/conversation-workflow-details.css */\n.wf-conversation-details {\n  width: min(1120px, calc(100vw - 32px));\n}\n.wf-conversation-details > header {\n  align-items: center;\n  padding: 14px 20px 10px;\n  border-bottom: 0;\n}\n.wf-conversation-details > header > div:first-child {\n  min-width: 0;\n}\n.wf-conversation-details h2 {\n  overflow-wrap: anywhere;\n}\n.wf-conversation-details-tabs {\n  display: flex;\n  flex: none;\n  align-items: center;\n  gap: 4px;\n  padding: 0 20px 12px;\n  border-bottom: 1px solid var(--dsw-alias-border-l2);\n}\n.wf-conversation-details-tabs button {\n  min-height: 30px;\n  padding: 5px 12px;\n  border-color: transparent;\n  color: var(--dsw-alias-label-secondary);\n}\n.wf-conversation-details-tabs button.is-active {\n  border-color: var(--dsw-alias-border-l2);\n  background: var(--dsw-alias-interactive-bg-hover);\n  color: var(--dsw-alias-label-primary);\n}\n.wf-conversation-details-body {\n  padding: 0;\n  overflow: auto;\n  max-height: calc(100dvh - 155px);\n}\n.wf-conversation-details-body > p {\n  margin: 12px 20px;\n}\n.wf-conversation-details-layout {\n  display: grid;\n  grid-template-columns: minmax(220px, 27%) minmax(0, 1fr);\n  grid-template-rows: minmax(0, 1fr);\n  max-height: min(680px, calc(100dvh - 170px));\n}\n.wf-conversation-details-flow {\n  padding: 12px 10px;\n  min-width: 0;\n  min-height: 0;\n  overflow: auto;\n  border-right: 1px solid var(--dsw-alias-border-l2);\n}\n.wf-conversation-details-flow-title {\n  margin: 0 8px 8px;\n  color: var(--dsw-alias-label-secondary);\n  font-weight: 500;\n  overflow-wrap: anywhere;\n}\n.wf-conversation-details-flow-canvas {\n  position: relative;\n  padding: 4px 0;\n  box-sizing: border-box;\n}\n.wf-conversation-details-flow ol {\n  list-style: none;\n  position: relative;\n  margin: 0;\n  padding: 0;\n}\n.wf-conversation-details-flow li {\n  position: relative;\n  padding: 0 0 8px;\n}\n.wf-conversation-details-flow li:last-child {\n  padding-bottom: 0;\n}\n.wf-conversation-details-flow li:not(:last-child)::after {\n  content: \"\";\n  position: absolute;\n  top: 32px;\n  bottom: -12px;\n  left: 22px;\n  width: 1px;\n  background: var(--dsw-alias-border-l2);\n  pointer-events: none;\n}\n.wf-conversation-details-flow button {\n  display: flex;\n  align-items: start;\n  gap: 10px;\n  width: 100%;\n  padding: 8px;\n  border-color: transparent;\n  text-align: left;\n}\n.wf-conversation-details-flow button[aria-current] {\n  border-color: var(--dsw-alias-state-business-primary);\n  background: var(--dsw-alias-interactive-bg-hover);\n}\n.wf-conversation-details-step-copy {\n  display: flex;\n  flex-direction: column;\n  min-width: 0;\n  gap: 3px;\n}\n.wf-conversation-details-step-copy > span {\n  line-height: 1.5;\n  overflow-wrap: anywhere;\n}\n.wf-conversation-details-step-copy small {\n  font-size: 11px;\n  line-height: 1.5;\n  overflow-wrap: anywhere;\n}\n.wf-conversation-details-return-lines {\n  position: absolute;\n  inset: 0 auto auto 0;\n  width: 100%;\n  overflow: hidden;\n  pointer-events: none;\n  color: var(--dsw-alias-label-tertiary);\n}\n.wf-conversation-details-return-lines > path {\n  fill: none;\n  stroke: currentColor;\n  stroke-width: 1;\n  stroke-dasharray: 3 3;\n  stroke-linecap: round;\n  stroke-linejoin: round;\n}\n.wf-conversation-details-return-lines marker path {\n  fill: currentColor;\n}\n.wf-conversation-details-content {\n  padding: 16px 20px;\n  min-width: 0;\n  min-height: 0;\n  overflow: auto;\n}\n.wf-conversation-details-section + .wf-conversation-details-section {\n  margin-top: 18px;\n  padding-top: 16px;\n  border-top: 1px solid var(--dsw-alias-border-l2);\n}\n.wf-conversation-details-section > h3 {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  margin: 0 0 12px;\n  font-weight: 600;\n}\n.wf-conversation-details-step-heading {\n  display: flex;\n  align-items: start;\n  justify-content: space-between;\n  gap: 12px;\n  margin-bottom: 10px;\n}\n.wf-conversation-details-step-heading > div {\n  min-width: 0;\n}\n.wf-conversation-details-step-heading > button {\n  flex: none;\n}\n.wf-conversation-details-step-heading h4 {\n  display: flex;\n  align-items: baseline;\n  flex-wrap: wrap;\n  gap: 8px;\n  margin: 0;\n  font-size: 13px;\n  font-weight: 500;\n  overflow-wrap: anywhere;\n}\n.wf-conversation-details-step-heading h4 > span {\n  font-size: 11px;\n  font-weight: 400;\n  color: var(--dsw-alias-label-secondary);\n}\n.wf-conversation-details-step-heading p {\n  margin: 4px 0 0;\n  color: var(--dsw-alias-label-secondary);\n}\n.wf-conversation-details-instruction {\n  margin: 0 0 10px;\n}\n.wf-conversation-details-instruction > summary {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  width: fit-content;\n  max-width: 100%;\n  list-style: none;\n}\n.wf-conversation-details-instruction > summary::-webkit-details-marker {\n  display: none;\n}\n.wf-conversation-details-instruction > summary::after {\n  content: \"\";\n  flex: none;\n  width: 0;\n  height: 0;\n  border-block: 4px solid transparent;\n  border-inline-start: 5px solid currentColor;\n  color: var(--dsw-alias-label-secondary);\n}\n.wf-conversation-details-instruction[open] > summary::after {\n  transform: rotate(90deg);\n}\n.wf-conversation-details-instruction > summary h3 {\n  margin: 0;\n  font-weight: 600;\n}\n.wf-conversation-details-instruction[open] > .wf-conversation-details-requirements {\n  margin-top: 10px;\n}\n.wf-conversation-details-requirement-folds > details[open] > ul,\n.wf-conversation-details-requirement-folds > details[open] > p {\n  margin-top: 10px;\n}\n.wf-conversation-details-section > .wf-conversation-details-requirements,\n.wf-conversation-details-instruction > .wf-conversation-details-requirements {\n  display: flex;\n  flex-direction: column;\n  gap: 10px;\n  margin: 0;\n}\n.wf-conversation-details-requirements > div {\n  display: grid;\n  grid-template-columns: 84px minmax(0, 1fr);\n  gap: 12px;\n  align-items: baseline;\n}\n.wf-conversation-details-requirements dt {\n  color: var(--dsw-alias-label-secondary);\n  line-height: 1.65;\n}\n.wf-conversation-details-requirements dd {\n  min-width: 0;\n  margin: 0;\n  white-space: pre-wrap;\n  line-height: 1.65;\n  overflow-wrap: anywhere;\n}\n.wf-conversation-details .wf-conversation-text-button {\n  border: 0;\n  padding: 0;\n  color: var(--dsw-alias-state-business-primary);\n  text-align: left;\n  white-space: normal;\n}\n.wf-conversation-details .wf-conversation-text-button:hover:not(:disabled) {\n  background: transparent;\n  text-decoration: underline;\n}\n.wf-conversation-details-tasks {\n  margin-top: 10px;\n  color: var(--dsw-alias-label-secondary);\n}\n.wf-conversation-details-tasks > ul {\n  display: grid;\n  gap: 4px;\n  margin: 8px 0 0;\n}\n.wf-conversation-details-tasks li > span {\n  color: var(--dsw-alias-label-primary);\n}\n.wf-conversation-details-tasks li > small {\n  margin-inline-start: 8px;\n  font-size: 11px;\n}\n.wf-conversation-details-empty,\n.wf-conversation-details-muted {\n  margin: 6px 0 0;\n  padding: 0;\n  color: var(--dsw-alias-label-secondary);\n}\n.wf-conversation-delivery-history {\n  display: grid;\n  gap: 4px;\n  max-height: 196px;\n  overflow-y: auto;\n}\n.wf-conversation-delivery-history > button {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 12px;\n  width: 100%;\n  min-width: 0;\n  text-align: left;\n  padding: 7px 9px;\n}\n.wf-conversation-delivery-history > button[aria-pressed=true] {\n  border-color: var(--dsw-alias-state-business-primary);\n  background: var(--dsw-alias-interactive-bg-hover);\n}\n.wf-conversation-delivery-history > button > span {\n  min-width: 0;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n}\n.wf-conversation-delivery-history small {\n  display: flex;\n  flex: none;\n  align-items: center;\n  gap: 8px;\n  font-size: 11px;\n}\n.wf-conversation-details-section > .wf-conversation-delivery {\n  margin-top: 10px;\n  padding-top: 0;\n  border-top: 0;\n}\n.wf-conversation-delivery-meta {\n  display: flex;\n  flex-wrap: wrap;\n  align-items: center;\n  justify-content: space-between;\n  gap: 4px 12px;\n  margin: 0 0 8px;\n  color: var(--dsw-alias-label-secondary);\n  font-size: 11px;\n}\n.wf-conversation-delivery-response {\n  margin: 8px 0;\n}\n.wf-conversation-acceptance {\n  padding: 8px 10px;\n  margin: 8px 0;\n  border-left: 2px solid var(--dsw-alias-border-l2);\n  background: var(--dsw-alias-interactive-bg-hover);\n  color: var(--dsw-alias-label-secondary);\n}\n.wf-conversation-acceptance > span {\n  display: block;\n  white-space: pre-wrap;\n  color: var(--dsw-alias-label-primary);\n}\n.wf-conversation-results-label {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  margin: 14px 0 8px;\n  font-size: 12px;\n  font-weight: 500;\n}\n.wf-conversation-results-label > span {\n  color: var(--dsw-alias-label-secondary);\n  font-weight: 400;\n}\n.wf-conversation-artifacts,\n.wf-conversation-confirmed-items {\n  display: grid;\n  gap: 6px;\n}\n.wf-conversation-artifacts > details,\n.wf-conversation-confirmed-items > details {\n  min-width: 0;\n  margin: 0;\n  padding: 8px 10px;\n  border: 1px solid var(--dsw-alias-border-l2);\n  border-radius: 6px;\n}\n.wf-conversation-artifacts summary,\n.wf-conversation-confirmed-items summary {\n  overflow-wrap: anywhere;\n}\n.wf-conversation-artifacts summary > span,\n.wf-conversation-confirmed-items summary {\n  font-weight: 500;\n}\n.wf-conversation-artifacts summary > code {\n  display: block;\n  margin: 3px 0 0 14px;\n  color: var(--dsw-alias-label-secondary);\n  font-size: 11px;\n  overflow-wrap: anywhere;\n}\n.wf-conversation-artifacts pre,\n.wf-conversation-confirmed-items pre {\n  max-height: 320px;\n  overflow: auto;\n  margin: 10px 0 4px;\n  white-space: pre-wrap;\n  overflow-wrap: anywhere;\n  font: inherit;\n  line-height: 1.65;\n}\n.wf-conversation-artifacts > details > p,\n.wf-conversation-confirmed-items > details > p,\n.wf-conversation-results-provenance {\n  margin: 5px 0;\n  color: var(--dsw-alias-label-secondary);\n  font-size: 11px;\n}\n.wf-conversation-details summary:focus-visible {\n  outline: 2px solid var(--dsw-alias-state-business-primary);\n  outline-offset: 3px;\n}\n@media (max-width: 720px) {\n  .wf-conversation-details-layout {\n    grid-template-columns: 196px minmax(0, 1fr);\n  }\n  .wf-conversation-details-content {\n    padding: 12px;\n  }\n  .wf-conversation-details-flow {\n    padding: 10px 6px;\n  }\n  .wf-conversation-details > header {\n    padding: 12px 12px 8px;\n  }\n  .wf-conversation-details-tabs {\n    padding: 0 12px 10px;\n  }\n  .wf-conversation-details-step-heading {\n    flex-wrap: wrap;\n    gap: 8px;\n  }\n  .wf-conversation-details-requirements > div {\n    grid-template-columns: minmax(0, 1fr);\n    gap: 2px;\n  }\n  .wf-conversation-delivery-history > button {\n    align-items: start;\n    flex-direction: column;\n    gap: 3px;\n  }\n  .wf-conversation-delivery-history > button > span {\n    max-width: 100%;\n  }\n  .wf-conversation-delivery-history small {\n    flex-wrap: wrap;\n  }\n}\n@media (max-width: 520px) {\n  .wf-conversation-details {\n    width: calc(100vw - 16px);\n    max-height: calc(100dvh - 16px);\n  }\n  .wf-conversation-details-body {\n    max-height: calc(100dvh - 125px);\n  }\n  .wf-conversation-details-layout {\n    grid-template-columns: minmax(0, 1fr);\n    grid-template-rows: auto auto;\n    max-height: none;\n  }\n  .wf-conversation-details-flow {\n    max-height: 176px;\n    border-right: 0;\n    border-bottom: 1px solid var(--dsw-alias-border-l2);\n  }\n  .wf-conversation-details > header {\n    gap: 8px;\n  }\n  .wf-conversation-details-actions button {\n    padding: 5px 6px;\n  }\n  .wf-conversation-review > div {\n    flex-wrap: wrap;\n  }\n}\n\n/* src/ui/conversation-workflow-graph.css */\n.wf-conversation-workflow-bar {\n  position: relative;\n  z-index: 2;\n}\n.wf-conversation-workflow-steps[data-graph] {\n  position: relative;\n  display: block;\n  flex: 1 1 auto;\n  overflow: visible;\n}\n.wf-conversation-workflow-alignment-probe {\n  position: absolute;\n  left: 0;\n  visibility: hidden;\n  pointer-events: none;\n  white-space: nowrap;\n  font: var(--dsw-font-xxs-12);\n}\n.wf-conversation-workflow-steps[data-labels-visible=false] .wf-conversation-workflow-step-label {\n  visibility: hidden;\n}\n.wf-conversation-workflow-connections {\n  position: absolute;\n  top: 0;\n  left: 0;\n  z-index: 1;\n  display: block;\n  pointer-events: none;\n  overflow: hidden;\n  color: var(--dsw-alias-label-tertiary);\n}\n.wf-conversation-workflow-connections > path {\n  fill: none;\n  stroke: var(--dsw-alias-border-l2);\n  stroke-width: 1;\n  vector-effect: non-scaling-stroke;\n}\n.wf-conversation-workflow-connections > path[data-kind=reject] {\n  stroke: currentColor;\n  stroke-dasharray: 3 2;\n  opacity: .8;\n}\n.wf-conversation-workflow-steps[data-graph] > .wf-conversation-workflow-step {\n  position: absolute;\n  top: 0;\n  height: 100%;\n  max-width: none;\n  box-sizing: border-box;\n  justify-content: flex-start;\n  padding-bottom: 2px;\n}\n.wf-conversation-workflow-steps[data-graph] > .wf-conversation-workflow-step::after {\n  content: none;\n}\n.wf-conversation-workflow-steps[data-graph] > .wf-conversation-workflow-step[aria-disabled=true] {\n  opacity: .6;\n  cursor: default;\n}\n.wf-conversation-workflow-steps[data-graph] > .wf-conversation-workflow-step[aria-disabled=true]:hover {\n  background: transparent;\n}\n.wf-conversation-workflow-steps[data-graph] > .wf-conversation-workflow-more {\n  position: absolute;\n  height: 28px;\n  box-sizing: border-box;\n}\n.wf-conversation-workflow-step-label {\n  max-width: 100px;\n}\n\n/* src/ui/conversation-employee.css */\n.wf-conversation-employee-seat {\n  flex: none;\n  height: 30px;\n  min-width: 0;\n  max-width: min(220px, 35cqw);\n  margin-inline-end: 28px;\n}\n.wf-conversation-employee {\n  position: fixed;\n  height: 24px;\n  z-index: 40;\n  font: var(--dsw-font-xxs-12);\n  -webkit-app-region: no-drag;\n}\n.wf-conversation-employee-trigger {\n  position: relative;\n  width: 100%;\n  display: flex;\n  align-items: center;\n  gap: 6px;\n  max-width: 100%;\n  height: 24px;\n  padding: 3px 4px;\n  box-sizing: border-box;\n  border: 0;\n  border-radius: 4px;\n  background: transparent;\n  color: var(--dsw-alias-label-secondary);\n  font: inherit;\n  line-height: 18px;\n  text-align: left;\n  cursor: pointer;\n}\n.wf-conversation-employee-trigger > span {\n  min-width: 0;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n}\n.wf-conversation-employee-trigger > svg {\n  flex: none;\n  transform: rotate(90deg);\n}\n.wf-conversation-employee-trigger:hover,\n.wf-conversation-employee-option.is-active {\n  background: var(--dsw-alias-interactive-bg-hover);\n}\n.wf-conversation-employee-trigger:focus-visible,\n.wf-conversation-employee-menu button:focus-visible {\n  outline: 2px solid var(--dsw-alias-state-business-primary);\n  outline-offset: 2px;\n}\n.wf-conversation-employee-popup {\n  position: fixed;\n  z-index: 41;\n  -webkit-app-region: no-drag;\n  width: 240px;\n  max-width: calc(100vw - 32px);\n}\n.wf-conversation-employee-menu {\n  padding: 4px;\n  box-sizing: border-box;\n  max-height: min(320px, calc(100dvh - 110px));\n  overflow-y: auto;\n  border: 1px solid var(--dsw-alias-border-l2);\n  border-radius: 10px;\n  background: var(--dsw-alias-bg-layer-2, var(--dsw-alias-bg-base));\n  color: var(--dsw-alias-label-primary);\n  box-shadow: var(--dsw-elevation-soft);\n  font: var(--dsw-font-xxs-12);\n}\n.wf-conversation-employee-options {\n  max-height: min(310px, calc(100dvh - 120px));\n  overflow-y: auto;\n  position: relative;\n  outline-offset: -2px;\n}\n.wf-conversation-employee-option {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 8px;\n  min-height: 32px;\n  padding: 6px 8px;\n  border-radius: 6px;\n  cursor: pointer;\n  box-sizing: border-box;\n}\n.wf-conversation-employee-option > span {\n  min-width: 0;\n}\n.wf-conversation-employee-option > svg {\n  flex: none;\n}\n.wf-conversation-employee-option[aria-disabled=true] {\n  opacity: .5;\n  cursor: default;\n}\n.wf-conversation-employee-error {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  margin: 8px 0 0;\n  color: var(--dsw-alias-state-error-primary);\n  line-height: 1.5;\n  overflow-wrap: anywhere;\n}\n.wf-conversation-employee-error button {\n  flex: none;\n  background: transparent;\n  color: inherit;\n  border: 0;\n  font: inherit;\n  cursor: pointer;\n}\n@media (max-width: 720px) {\n  .wf-conversation-employee-seat {\n    margin-inline-end: 8px;\n  }\n  .wf-conversation-employee-popup {\n    width: 220px;\n  }\n}\n\n/* src/client/integration.css */\n.wf-native-button {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  gap: 5px;\n  padding: 5px 8px;\n  border: 0;\n  border-radius: 14px;\n  background: transparent;\n  color: var(--dsw-alias-label-primary);\n  font: var(--dsw-font-xxs-12);\n  cursor: pointer;\n  white-space: nowrap;\n}\n.wf-native-button:hover {\n  background: var(--dsw-alias-interactive-bg-hover);\n}\n.wf-native-button:focus-visible {\n  outline: 2px solid var(--dsw-alias-brand-primary);\n  outline-offset: 2px;\n}\n\n/* src/ui/capability-selector.css */\n.wf-capability-selector {\n  display: grid;\n  gap: 16px;\n  min-width: 0;\n}\n.wf-capability-group {\n  display: grid;\n  gap: 4px;\n  padding-bottom: 12px;\n  border-bottom: 1px solid var(--wf-line-soft);\n}\n.wf-capability-group:last-of-type {\n  border-bottom: 0;\n}\n.wf-capability-group-heading,\n.wf-capability-picker-heading {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 12px;\n}\n.wf-capability-group h3,\n.wf-capability-picker h3 {\n  margin: 0;\n  font: var(--wf-font-label);\n  color: var(--wf-text);\n}\n.wf-capability-group h3 small {\n  font-weight: 400;\n  font-size: 12px;\n  color: var(--wf-muted);\n}\n.wf-capability-selector .wf-capability-action {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  flex: 0 0 32px;\n  width: 32px;\n  height: 32px;\n  padding: 0;\n  border: 1px solid var(--wf-line);\n  border-radius: var(--wf-control-radius);\n  background: transparent;\n  color: var(--wf-text);\n  font-size: 20px;\n  line-height: 1;\n  cursor: pointer;\n}\n.wf-capability-selector .wf-capability-action:hover {\n  background: var(--wf-card);\n}\n.wf-capability-selector .wf-capability-action:focus-visible {\n  outline: 2px solid var(--wf-accent);\n  outline-offset: 2px;\n}\n.wf-capability-list,\n.wf-capability-picker-list {\n  list-style: none;\n  margin: 0;\n  padding: 0;\n}\n.wf-capability-selection-row {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  min-height: 36px;\n  padding: 2px 0 2px 12px;\n}\n.wf-capability-selection-row > span {\n  flex: 1;\n  min-width: 0;\n  overflow-wrap: anywhere;\n}\n.wf-capability-selection-name {\n  display: flex;\n  align-items: baseline;\n  flex-wrap: wrap;\n  gap: 4px 8px;\n}\n.wf-capability-source {\n  display: inline-block;\n  width: fit-content;\n  padding: 1px 6px;\n  border: 1px solid var(--wf-line-soft);\n  border-radius: var(--wf-control-radius);\n  color: var(--wf-muted);\n  font-size: 11px;\n  font-weight: 400;\n  white-space: nowrap;\n}\n.wf-capability-empty {\n  color: var(--wf-muted);\n  padding: 4px 12px;\n  font-size: 12px;\n}\n.wf-capability-unavailable {\n  font-size: 12px;\n  color: var(--wf-warn);\n}\n.wf-capability-picker {\n  width: min(520px, calc(100vw - 32px));\n  max-height: min(640px, calc(100dvh - 48px));\n  box-sizing: border-box;\n  margin: auto;\n  padding: 16px;\n  overflow: auto;\n  border: 1px solid var(--wf-line);\n  border-radius: var(--wf-radius);\n  background: var(--wf-bg);\n  color: var(--wf-text);\n}\n.wf-capability-picker::backdrop {\n  background: rgb(0 0 0 / 40%);\n}\n.wf-capability-picker-heading {\n  margin-bottom: 12px;\n}\n.wf-capability-picker-search {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  margin-bottom: 12px;\n}\n.wf-capability-picker-search > input {\n  flex: 1;\n  width: 0;\n  min-width: 0;\n}\n.wf-capability-picker-search > button,\n.wf-capability-picker-list button {\n  flex-shrink: 0;\n}\n.wf-capability-picker-actions {\n  display: flex;\n  justify-content: flex-end;\n  margin-bottom: 8px;\n}\n.wf-capability-mcp-guide {\n  display: grid;\n  gap: 12px;\n  font-size: 13px;\n  line-height: 1.6;\n}\n.wf-capability-mcp-guide h4 {\n  margin: 0;\n  font: var(--wf-font-label);\n}\n.wf-capability-mcp-guide ol {\n  margin: 0;\n  padding-left: 20px;\n}\n.wf-capability-mcp-guide code {\n  overflow-wrap: anywhere;\n}\n.wf-capability-mcp-guide table {\n  border-collapse: collapse;\n  width: 100%;\n}\n.wf-capability-mcp-guide th,\n.wf-capability-mcp-guide td {\n  padding: 8px;\n  border-bottom: 1px solid var(--wf-line-soft);\n  text-align: left;\n}\n.wf-capability-mcp-guide a {\n  color: var(--wf-accent);\n}\n.wf-capability-mcp-guide > button {\n  justify-self: start;\n}\n.wf-capability-picker-list > li {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  padding: 12px 0;\n  border-bottom: 1px solid var(--wf-line-soft);\n}\n.wf-capability-picker-list > li:last-child {\n  border-bottom: 0;\n}\n.wf-capability-picker-list > li > span {\n  display: grid;\n  gap: 4px;\n  flex: 1;\n  min-width: 0;\n  overflow-wrap: anywhere;\n}\n.wf-capability-picker-list strong {\n  font: var(--wf-font-label);\n}\n.wf-capability-picker-list small {\n  color: var(--wf-muted);\n  font-size: 12px;\n}\n.wf-capability-picker-list .wf-capability-unavailable {\n  color: var(--wf-warn);\n}\n@media (max-width: 480px) {\n  .wf-capability-selection-row {\n    gap: 8px;\n    padding-left: 4px;\n  }\n  .wf-capability-unavailable {\n    max-width: 72px;\n  }\n  .wf-capability-picker {\n    padding: 12px;\n  }\n}\n\n/* src/ui/KnowledgeLibrary.css */\n.wf-knowledge-library {\n  --wf-knowledge-action: light-dark(#697585, #adb0b6);\n  display: flex;\n  flex-direction: column;\n  gap: 8px;\n  min-width: 0;\n  min-height: 0;\n  overflow: hidden;\n  container: knowledge / inline-size;\n}\n.wf-knowledge-browser {\n  display: flex;\n  flex: 1 1 0;\n  min-width: 0;\n  min-height: 0;\n  border: 1px solid var(--wf-line);\n  border-radius: var(--wf-radius);\n  overflow: hidden;\n}\n.wf-knowledge-flow {\n  flex-shrink: 0;\n  min-width: 0;\n  margin: 0;\n  padding: 0 3px;\n  color: var(--wf-muted);\n  font-size: 11px;\n  line-height: 18px;\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n.wf-knowledge-map-view {\n  display: flex;\n  flex: 1;\n  flex-direction: column;\n  min-width: 0;\n  min-height: 0;\n  overflow: hidden;\n}\n.wf-knowledge-map-view[hidden] {\n  display: none;\n}\n.wf-knowledge-show-all {\n  align-self: flex-start;\n  flex-shrink: 0;\n  margin: 8px 12px 0;\n  height: 28px;\n  font-size: 12px;\n}\n.wf-knowledge-reader {\n  display: flex;\n  flex: 1 1 auto;\n  flex-direction: column;\n  align-items: stretch;\n  gap: 12px;\n  min-width: 0;\n  min-height: 0;\n  padding: 16px 20px;\n  overflow: auto;\n}\n.wf-knowledge-reader > h3 {\n  font: var(--wf-font-heading);\n  font-size: 17px;\n  overflow-wrap: anywhere;\n}\n.wf-knowledge-reader-heading {\n  display: flex;\n  flex-shrink: 0;\n  align-items: center;\n  justify-content: space-between;\n  gap: 8px;\n}\n.wf-knowledge-reader-heading .wf-tag {\n  font-size: 11px;\n}\n.wf-knowledge-prose {\n  white-space: pre-wrap;\n  font-size: 13px;\n  line-height: 1.75;\n  overflow-wrap: anywhere;\n}\n.wf-knowledge-prose > * + * {\n  margin-top: 12px;\n}\n.wf-knowledge-prose h4,\n.wf-knowledge-prose h5 {\n  margin: 16px 0 8px;\n  font: var(--wf-font-label);\n  font-size: 14px;\n}\n.wf-knowledge-prose ul,\n.wf-knowledge-prose ol {\n  padding-left: 22px;\n  white-space: normal;\n}\n.wf-knowledge-prose li + li {\n  margin-top: 4px;\n}\n.wf-knowledge-prose code {\n  font: 12px/1.65 var(--ds-font-family-code, monospace);\n  background: var(--wf-input);\n  border-radius: 3px;\n  padding: 2px 4px;\n}\n.wf-knowledge-prose pre {\n  padding: 10px;\n  overflow: auto;\n  background: var(--wf-input);\n  border-radius: 4px;\n  white-space: pre;\n}\n.wf-knowledge-prose pre > code {\n  padding: 0;\n}\n.wf-knowledge-prose blockquote {\n  padding: 4px 12px;\n  border-left: 2px solid var(--wf-line);\n  color: var(--wf-muted);\n}\n.wf-knowledge-citations {\n  display: flex;\n  flex-direction: column;\n  gap: 4px;\n  padding-top: 12px;\n  margin-top: auto;\n  border-top: 1px solid var(--wf-line);\n}\n.wf-knowledge-citations > strong {\n  font: var(--wf-font-label);\n  color: var(--wf-muted);\n}\n.wf-knowledge-citations > button {\n  display: flex;\n  align-items: center;\n  gap: 6px;\n  padding: 6px;\n  border-radius: 4px;\n  background: var(--wf-input);\n  text-align: left;\n  font-size: 12px;\n}\n.wf-knowledge-citations > button:hover {\n  background: var(--dsw-alias-interactive-bg-hover);\n}\n.wf-knowledge-citations > button span {\n  flex: 1;\n  min-width: 0;\n  overflow-wrap: anywhere;\n}\n.wf-knowledge-citations > button small {\n  color: var(--wf-dim);\n  white-space: nowrap;\n  font-size: 11px;\n}\n.wf-knowledge-source-text {\n  font: 12px/1.65 var(--ds-font-family-code, monospace);\n  white-space: pre-wrap;\n  margin: 0;\n  overflow-wrap: anywhere;\n}\n.wf-knowledge-excerpt {\n  margin: 0;\n  padding: 8px 12px;\n  background: var(--wf-input);\n  border-left: 2px solid var(--wf-accent);\n  white-space: pre-wrap;\n  overflow-wrap: anywhere;\n}\n.wf-knowledge-excerpt small {\n  display: block;\n  color: var(--wf-muted);\n  font-size: 11px;\n  margin-bottom: 4px;\n}\n.wf-knowledge-empty {\n  display: flex;\n  flex: 1;\n  flex-direction: column;\n  justify-content: center;\n  align-items: center;\n  gap: 10px;\n  min-width: 0;\n  min-height: 0;\n  padding: 24px;\n  overflow: auto;\n  text-align: center;\n  color: var(--wf-muted);\n}\n.wf-knowledge-empty > svg {\n  flex-shrink: 0;\n  color: var(--wf-dim);\n}\n.wf-knowledge-empty > strong {\n  color: var(--wf-text);\n  font: var(--wf-font-label);\n}\n.wf-knowledge-empty > p {\n  max-width: 420px;\n  font-size: 12px;\n  line-height: 1.6;\n}\n.wf-knowledge-categories {\n  display: grid;\n  flex-shrink: 0;\n  grid-template-columns: repeat(4, minmax(0, 1fr));\n  gap: 6px;\n  min-width: 0;\n  padding: 0;\n}\n.wf-knowledge-categories > .wf-knowledge-category {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 8px;\n  min-width: 0;\n  height: 36px;\n  padding: 4px 10px;\n  text-align: left;\n  border: 1px solid var(--wf-line);\n  border-radius: var(--wf-control-radius);\n  background: transparent;\n}\n.wf-knowledge-category > strong {\n  flex: 1 1 auto;\n  min-width: 0;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n  font: var(--wf-font-label);\n  font-size: 14px;\n}\n.wf-root .wf-knowledge-upload.wf-button {\n  flex-shrink: 0;\n  height: 26px;\n  padding: 0 8px;\n  color: var(--wf-knowledge-action) !important;\n  font-size: 12px;\n}\n.wf-knowledge-category > .wf-knowledge-archive {\n  display: inline-flex;\n  flex-shrink: 0;\n  align-items: center;\n  gap: 6px;\n  min-height: 26px;\n  padding: 0;\n  border: 0;\n  border-radius: var(--wf-control-radius);\n  background: transparent;\n  color: var(--wf-knowledge-action);\n  font-size: 12px;\n  white-space: nowrap;\n}\n.wf-knowledge-archive:focus-visible {\n  outline: 2px solid var(--wf-accent);\n  outline-offset: 3px;\n}\n.wf-knowledge-archive:disabled {\n  cursor: default;\n  opacity: .5;\n}\n.wf-knowledge-switch-track {\n  display: inline-flex;\n  flex-shrink: 0;\n  align-items: center;\n  width: 18.2px;\n  height: 11.2px;\n  padding: 1.1px;\n  border: 1px solid var(--wf-line);\n  border-radius: 7px;\n  background: var(--wf-input);\n  transition: background .15s;\n}\n.wf-knowledge-switch-track > span {\n  flex-shrink: 0;\n  width: 7px;\n  height: 7px;\n  border-radius: 50%;\n  background: var(--wf-muted);\n  transition: transform .15s;\n}\n.wf-knowledge-archive[aria-checked=true] .wf-knowledge-switch-track {\n  background: var(--wf-accent);\n  border-color: var(--wf-accent);\n}\n.wf-knowledge-archive[aria-checked=true] .wf-knowledge-switch-track > span {\n  transform: translateX(7px);\n  background: var(--wf-bg);\n}\n.wf-knowledge-archive[aria-busy=true] .wf-knowledge-switch-track {\n  opacity: .5;\n}\n@container knowledge (max-width: 850px) {\n  .wf-knowledge-category > .wf-knowledge-archive > span:last-child {\n    display: none;\n  }\n}\n@container knowledge (max-width: 600px) {\n  .wf-knowledge-categories > .wf-knowledge-category {\n    flex-direction: column;\n    align-items: flex-start;\n    justify-content: space-between;\n    height: 64px;\n    padding: 6px;\n    gap: 4px;\n  }\n  .wf-knowledge-category > strong {\n    flex: 0 0 auto;\n    max-width: 100%;\n    font-size: 12px;\n  }\n  .wf-root .wf-knowledge-upload.wf-button {\n    max-width: 100%;\n    padding: 0 4px;\n    font-size: 11px;\n  }\n}\n@media (prefers-reduced-motion: reduce) {\n  .wf-knowledge-switch-track,\n  .wf-knowledge-switch-track > span {\n    transition: none;\n  }\n}\n.wf-knowledge-library > .wf-banner {\n  display: flex;\n  flex-shrink: 0;\n  align-items: center;\n  gap: 8px;\n  justify-content: space-between;\n}\n.wf-materials-dialog {\n  width: min(620px, calc(100vw - 32px));\n  max-height: min(640px, calc(100dvh - 48px));\n  margin: auto;\n  padding: 16px;\n  border: 1px solid var(--wf-line);\n  border-radius: var(--wf-radius);\n  background: var(--wf-bg);\n  color: var(--wf-text);\n  overflow: hidden;\n}\n.wf-materials-dialog[open] {\n  display: flex;\n  flex-direction: column;\n  gap: 12px;\n}\n.wf-materials-dialog::backdrop {\n  background: rgb(0 0 0 / 40%);\n}\n.wf-materials-heading,\n.wf-materials-actions {\n  display: flex;\n  flex-shrink: 0;\n  align-items: center;\n  gap: 8px;\n}\n.wf-materials-heading {\n  justify-content: space-between;\n}\n.wf-materials-heading > h3 {\n  font: var(--wf-font-label);\n}\n.wf-materials-actions > .wf-hint {\n  flex: 1;\n  min-width: 0;\n}\n.wf-materials-dialog .wf-button {\n  flex-shrink: 0;\n  height: 30px;\n  padding: 0 12px;\n  font-size: 12px;\n}\n.wf-materials-actions > .wf-materials-add {\n  width: 30px;\n  padding: 0;\n  font-size: 20px;\n}\n.wf-root .wf-materials-file {\n  display: none;\n}\n.wf-materials-list {\n  list-style: none;\n  min-height: 0;\n  margin: 0;\n  padding: 0;\n  overflow: auto;\n}\n.wf-materials-list > li {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  padding: 8px 0;\n  border-bottom: 1px solid var(--wf-line-soft);\n}\n.wf-materials-list > li:last-child {\n  border-bottom: 0;\n}\n.wf-materials-list > li > span {\n  flex: 1;\n  min-width: 0;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n  font-size: 13px;\n}\n.wf-materials-list .wf-materials-remove {\n  display: inline-flex;\n  flex-shrink: 0;\n  align-items: center;\n  justify-content: center;\n  width: 30px;\n  height: 30px;\n  padding: 0;\n  border: 1px solid var(--wf-line);\n  border-radius: var(--wf-control-radius);\n  background: transparent;\n  font-size: 20px;\n  line-height: 1;\n}\n.wf-materials-remove:hover {\n  background: var(--dsw-alias-interactive-bg-hover);\n}\n.wf-materials-dialog > .wf-knowledge-reader {\n  padding: 0;\n}\n.wf-materials-dialog > .wf-banner {\n  flex-shrink: 0;\n  padding: 8px 10px;\n}\n@media (max-width: 700px) {\n  .wf-knowledge-reader {\n    padding: 12px;\n  }\n  .wf-knowledge-citations > button {\n    flex-wrap: wrap;\n  }\n}\n@media (max-width: 480px) {\n  .wf-materials-dialog {\n    padding: 12px;\n  }\n  .wf-materials-actions {\n    flex-wrap: wrap;\n  }\n  .wf-materials-actions > .wf-hint {\n    flex-basis: 100%;\n  }\n}\n\n/* src/ui/knowledge-graph.css */\n.wf-knowledge-graph {\n  display: flex;\n  flex: 1;\n  flex-direction: column;\n  min-width: 0;\n  min-height: 0;\n  overflow: hidden;\n  color: var(--wf-text);\n}\n.wf-concept-toolbar {\n  display: flex;\n  flex-shrink: 0;\n  align-items: center;\n  gap: 10px;\n  min-height: 44px;\n  padding: 6px 12px;\n  border-bottom: 1px solid var(--wf-line);\n}\n.wf-concept-toolbar > strong {\n  font: var(--wf-font-label);\n  white-space: nowrap;\n}\n.wf-concept-toolbar form {\n  display: flex;\n  align-items: center;\n  margin-left: auto;\n  width: min(260px, 45%);\n  min-width: 80px;\n  border: 1px solid var(--wf-line);\n  border-radius: var(--wf-control-radius);\n  background: var(--wf-input);\n  overflow: hidden;\n}\n.wf-concept-toolbar input {\n  width: 100%;\n  min-width: 0;\n  height: 30px;\n  padding: 4px 8px;\n  border: 0;\n  outline: 0;\n  background: transparent;\n  color: var(--wf-text);\n  font: inherit;\n  font-size: 12px;\n}\n.wf-concept-toolbar input::placeholder {\n  color: var(--wf-muted);\n}\n.wf-concept-toolbar button,\n.wf-concept-detail header > button {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  flex-shrink: 0;\n  width: 30px;\n  height: 30px;\n  border: 0;\n  border-radius: var(--wf-control-radius);\n  background: transparent;\n  color: var(--wf-muted);\n  cursor: pointer;\n  font-size: 18px;\n}\n.wf-concept-toolbar button:hover,\n.wf-concept-detail header > button:hover {\n  color: var(--wf-text);\n  background: var(--wf-accent-bg);\n}\n.wf-concept-toolbar .wf-concept-rebuild:disabled {\n  width: auto;\n  min-width: 30px;\n  color: var(--wf-muted);\n  font-size: 11px;\n  cursor: wait;\n}\n.wf-concept-toolbar .wf-concept-articles {\n  width: auto;\n  padding-inline: 8px;\n  font-size: 12px;\n  white-space: nowrap;\n}\n.wf-concept-toolbar .wf-concept-articles[aria-pressed=true] {\n  background: var(--wf-accent-bg);\n  color: var(--wf-accent);\n}\n.wf-concept-failed {\n  color: var(--wf-warn);\n  font-size: 11px;\n  white-space: nowrap;\n}\n.wf-concept-controls {\n  display: flex;\n  align-items: center;\n  gap: 2px;\n}\n.wf-concept-body {\n  display: flex;\n  flex: 1;\n  min-width: 0;\n  min-height: 0;\n  position: relative;\n}\n.wf-concept-stage {\n  position: relative;\n  flex: 1;\n  min-width: 0;\n  min-height: 0;\n  overflow: hidden;\n  background-color: var(--wf-panel);\n  background-image: radial-gradient(var(--wf-line) .65px, transparent .65px);\n  background-size: 20px 20px;\n}\n.wf-concept-canvas {\n  display: block;\n  width: 100%;\n  height: 100%;\n  min-height: 200px;\n  touch-action: none;\n  cursor: grab;\n}\n.wf-concept-canvas:active {\n  cursor: grabbing;\n}\n.wf-concept-canvas marker path {\n  fill: var(--wf-muted);\n}\n.wf-concept-canvas marker path.is-active {\n  fill: var(--wf-accent);\n}\n.wf-concept-node {\n  overflow: visible;\n  transition: opacity .15s;\n}\n.wf-concept-node button {\n  width: 100%;\n  height: 100%;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  padding: 4px 10px;\n  border: 1.5px solid var(--wf-line);\n  border-radius: 12px;\n  box-sizing: border-box;\n  background: var(--wf-panel);\n  color: var(--wf-text);\n  box-shadow: 0 3px 12px #0000000a;\n  font: inherit;\n  font-size: 13px;\n  font-weight: 550;\n  line-height: 1.25;\n  text-align: center;\n  overflow: hidden;\n  overflow-wrap: anywhere;\n  cursor: grab;\n  user-select: none;\n}\n.wf-concept-node button:hover,\n.wf-concept-node.is-match button {\n  border-color: var(--wf-accent);\n  background: var(--wf-accent-bg);\n}\n.wf-concept-node.is-selected button {\n  border-color: var(--wf-accent);\n  background: var(--wf-accent-bg);\n  box-shadow: 0 0 0 3px color-mix(in srgb, var(--wf-accent) 15%, transparent);\n}\n.wf-concept-node.is-dimmed,\n.wf-concept-relation.is-dimmed {\n  opacity: .23;\n}\n.wf-concept-node.is-dimmed:focus-within,\n.wf-concept-node.is-dimmed:hover,\n.wf-concept-relation.is-dimmed:focus-within,\n.wf-concept-relation.is-dimmed:hover {\n  opacity: 1;\n}\n.wf-concept-relation {\n  transition: opacity .15s;\n}\n.wf-concept-edge {\n  fill: none;\n  stroke: var(--wf-muted);\n  stroke-width: 1.15;\n  opacity: .6;\n}\n.wf-concept-relation.is-inferred .wf-concept-edge {\n  stroke-dasharray: 5 4;\n}\n.wf-concept-relation.is-active .wf-concept-edge {\n  stroke: var(--wf-accent);\n  stroke-width: 1.8;\n  opacity: 1;\n}\n.wf-concept-edge-hit {\n  fill: none;\n  stroke: transparent;\n  stroke-width: 14px;\n  cursor: pointer;\n}\n.wf-concept-edge-label {\n  overflow: visible;\n}\n.wf-concept-edge-label button {\n  display: block;\n  margin: 0 auto;\n  max-width: 104px;\n  height: 24px;\n  box-sizing: border-box;\n  padding: 2px 6px;\n  border: 1px solid transparent;\n  border-radius: 5px;\n  background: var(--wf-panel);\n  color: var(--wf-muted);\n  font: inherit;\n  font-size: 11px;\n  line-height: 18px;\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  cursor: pointer;\n}\n.wf-concept-edge-label button:hover,\n.wf-concept-edge-label button[aria-pressed=true] {\n  border-color: var(--wf-accent);\n  color: var(--wf-accent);\n}\n.wf-concept-no-match {\n  position: absolute;\n  top: 12px;\n  left: 12px;\n  z-index: 1;\n  padding: 6px 10px;\n  border: 1px solid var(--wf-line);\n  border-radius: var(--wf-control-radius);\n  background: var(--wf-panel);\n  color: var(--wf-muted);\n  font-size: 12px;\n}\n.wf-concept-detail {\n  flex: 0 0 280px;\n  box-sizing: border-box;\n  min-height: 0;\n  overflow: auto;\n  padding: 14px;\n  border-left: 1px solid var(--wf-line);\n  background: var(--wf-panel);\n  scrollbar-gutter: stable;\n}\n.wf-concept-detail header {\n  display: flex;\n  align-items: flex-start;\n  gap: 8px;\n}\n.wf-concept-detail header > div {\n  flex: 1;\n  min-width: 0;\n}\n.wf-concept-detail h3 {\n  margin: 3px 0 0;\n  font: var(--wf-font-label);\n  font-size: 15px;\n  overflow-wrap: anywhere;\n}\n.wf-concept-detail header p {\n  margin: 5px 0 0;\n  color: var(--wf-muted);\n  font-size: 11px;\n  line-height: 1.5;\n  overflow-wrap: anywhere;\n}\n.wf-concept-summary {\n  margin: 14px 0;\n  font-size: 12px;\n  line-height: 1.8;\n  white-space: pre-wrap;\n  overflow-wrap: anywhere;\n}\n.wf-concept-inferred {\n  display: inline-block;\n  margin: 0 0 12px;\n  padding: 2px 6px;\n  border: 1px dashed var(--wf-line);\n  border-radius: 4px;\n  color: var(--wf-muted);\n  font-size: 10px;\n}\n.wf-concept-direction {\n  margin: 12px 0;\n  font-size: 12px;\n  line-height: 1.6;\n  color: var(--wf-muted);\n  overflow-wrap: anywhere;\n}\n.wf-concept-direction > span {\n  color: var(--wf-accent);\n}\n.wf-concept-detail section {\n  margin-top: 18px;\n}\n.wf-concept-detail h4 {\n  margin: 0 0 6px;\n  color: var(--wf-muted);\n  font-size: 11px;\n  font-weight: 500;\n}\n.wf-knowledge-graph .wf-concept-detail-link {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 10px;\n  width: 100%;\n  padding: 9px 0;\n  border: 0;\n  border-bottom: 1px solid var(--wf-line);\n  background: transparent;\n  color: var(--wf-text);\n  font: inherit;\n  font-size: 12px;\n  line-height: 1.6;\n  text-align: left;\n  overflow-wrap: anywhere;\n  cursor: pointer;\n}\n.wf-concept-detail-link > span:last-child {\n  flex-shrink: 0;\n  color: var(--wf-muted);\n}\n.wf-concept-detail-link small {\n  display: block;\n  color: var(--wf-muted);\n  font-size: 10px;\n}\n.wf-concept-detail-link:hover {\n  color: var(--wf-accent);\n}\n.wf-concept-detail-link:disabled {\n  color: var(--wf-muted);\n  cursor: default;\n  opacity: .6;\n}\n.wf-concept-empty {\n  display: flex;\n  flex: 1;\n  flex-direction: column;\n  align-items: center;\n  justify-content: center;\n  gap: 16px;\n  min-height: 160px;\n  overflow: auto;\n  padding: 24px;\n}\n.wf-concept-empty > p {\n  margin: 0;\n  color: var(--wf-muted);\n  font-size: 13px;\n}\n.wf-concept-empty > section {\n  width: min(480px, 100%);\n  overflow: auto;\n}\n.wf-concept-canvas:focus-visible,\n.wf-concept-node button:focus-visible,\n.wf-concept-edge-label button:focus-visible,\n.wf-concept-toolbar button:focus-visible,\n.wf-concept-toolbar input:focus-visible,\n.wf-concept-detail button:focus-visible,\n.wf-concept-empty button:focus-visible {\n  outline: 2px solid var(--wf-accent);\n  outline-offset: 2px;\n}\n@media (max-width: 760px) {\n  .wf-concept-detail {\n    position: absolute;\n    top: 8px;\n    right: 8px;\n    bottom: 8px;\n    width: min(280px, calc(100% - 16px));\n    border: 1px solid var(--wf-line);\n    border-radius: var(--wf-control-radius);\n    box-shadow: 0 8px 32px #0002;\n    z-index: 2;\n  }\n  .wf-concept-toolbar {\n    gap: 5px;\n    padding-inline: 8px;\n  }\n  .wf-concept-toolbar > strong {\n    font-size: 12px;\n  }\n  .wf-concept-toolbar form {\n    width: auto;\n    flex: 1;\n  }\n}\n\n/* src/ui/SharedWikiGraph.css */\n.wf-shared-wiki {\n  display: flex;\n  position: relative;\n  flex: 1;\n  min-width: 0;\n  min-height: 0;\n  overflow: hidden;\n  background: var(--wf-panel);\n  color: var(--wf-text);\n  border-color: var(--wf-line);\n}\n.wf-shared-wiki > iframe {\n  display: block;\n  flex: 1;\n  width: 100%;\n  height: 100%;\n  min-width: 0;\n  min-height: 0;\n  border: 0;\n  background: transparent;\n}\n.wf-shared-wiki > iframe[hidden] {\n  display: none;\n}\n.wf-shared-wiki-status {\n  display: flex;\n  flex: 1;\n  align-items: center;\n  justify-content: center;\n  gap: 12px;\n  padding: 20px;\n  color: var(--wf-muted);\n  font-size: 13px;\n}\n";document.head.appendChild(sheet);
"use strict";
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// src/client/index.tsx
var index_exports = {};
__export(index_exports, {
  GRAPH_HORSES_PANEL_ID: () => GRAPH_HORSES_PANEL_ID,
  apply: () => apply,
  inject: () => inject
});
module.exports = __toCommonJS(index_exports);
var import_react28 = require("react");

// src/ui/i18n.tsx
var import_react = require("react");

// src/ui/locales/common.ts
var commonEn = {
  "\u9009\u62E9\u5BF9\u8BDD\u5458\u5DE5": "Select conversation employee",
  "\u4EC5\u672C\u8F6E": "This turn only",
  "\u5F53\u524D\u6682\u4E0D\u652F\u6301\u5BF9\u8BDD\u5185\u4E34\u65F6\u5458\u5DE5\uFF0C\u8BF7\u7A0D\u540E\u91CD\u8BD5": "Temporary conversation employees are unavailable. Try again shortly.",
  "\u5458\u5DE5\u5F15\u7528\u65E0\u6548\uFF0C\u8BF7\u91CD\u65B0\u9009\u62E9\u5458\u5DE5": "The employee reference is invalid. Select the employee again.",
  "\u65E0": "None",
  "\u5E38\u9A7B\u6B64\u5BF9\u8BDD": "Resident employee for this conversation",
  "\u5E38\u9A7B\u6B64\u5BF9\u8BDD \xB7 \u539F\u751F\u52A9\u624B": "Resident employee \xB7 Native assistant",
  "\u5E38\u9A7B\u5458\u5DE5": "Resident employee",
  "\u5E38\u9A7B\u5458\u5DE5\u4E0D\u53EF\u7528": "Resident employee unavailable",
  "\u4E0D\u5E38\u9A7B \xB7 \u539F\u751F\u52A9\u624B": "No resident \xB7 Native assistant",
  "\u9000\u51FA\u5E38\u9A7B\uFF0C\u4F7F\u7528\u539F\u751F\u52A9\u624B": "End residency, use native assistant",
  "\u4EC5\u5728\u6B64\u5BF9\u8BDD\u751F\u6548\uFF1B@ \u5458\u5DE5\u4ECD\u662F\u5355\u6B21\u59D4\u6D3E\u3002": "Applies only to this conversation. @ mentions remain one-time delegations.",
  "\u5904\u7406\u65B9\u5F0F": "Response mode",
  "\u8F7B\u54A8\u8BE2": "Consultation",
  "\u6267\u884C\u4EFB\u52A1": "Execute task",
  "\u8F7B\u54A8\u8BE2\uFF1A\u63D0\u4F9B\u5C97\u4F4D\u5EFA\u8BAE\uFF0C\u4E0D\u8C03\u7528\u5DE5\u5177\u6216\u81EA\u52A8\u52A0\u8F7D\u6280\u80FD\uFF0C\u4E0D\u81EA\u52A8\u6574\u7406\u77E5\u8BC6\u3002": "Consultation: role advice without tools, automatic skill loading, or automatic knowledge processing.",
  "\u6267\u884C\u4EFB\u52A1\uFF1A\u6309\u5458\u5DE5\u80FD\u529B\u8C03\u7528\u83B7\u51C6\u5DE5\u5177\u548C\u6280\u80FD\uFF0C\u6267\u884C\u7ED3\u679C\u7559\u5728\u5F53\u524D\u5BF9\u8BDD\u3002": "Execute task: use authorized employee tools and skills, with results in this conversation.",
  "\u67E5\u770B\u5458\u5DE5\u8D44\u6599\uFF08\u65E0\u9700\u6A21\u578B\uFF09": "View employee profile (no model call)",
  "\u6A21\u578B\u4E0E\u63A8\u7406\u6CBF\u7528\u5458\u5DE5\u914D\u7F6E\uFF1B\u7B80\u5355\u95EE\u9898\u53EF\u9009\u8F83\u5FEB\u6A21\u578B\u6216\u8F83\u4F4E\u63A8\u7406\u6863\u4F4D\u3002": "Model and reasoning follow the employee configuration. For simple questions, choose a faster model or lower reasoning effort.",
  "\u5DE5\u4F5C\u8FB9\u754C": "Working boundaries",
  "\u5C97\u4F4D\u804C\u8D23": "Role responsibilities",
  "\u4E13\u4E1A\u80FD\u529B": "Professional capabilities",
  "\u6B64\u5BF9\u8BDD\u4E0D\u652F\u6301\u5458\u5DE5\u5E38\u9A7B": "Resident employees are unavailable for this conversation.",
  "\u5F53\u524D\u5BF9\u8BDD\u6B63\u5728\u6267\u884C\uFF0C\u8BF7\u7B49\u5F85\u672C\u8F6E\u7ED3\u675F\u518D\u5207\u6362\u5E38\u9A7B\u5458\u5DE5": "Wait for this conversation to finish its current turn before changing its resident employee.",
  "\u5E38\u9A7B\u5458\u5DE5\u5DF2\u4E0D\u53EF\u7528\uFF0C\u8BF7\u9000\u51FA\u5E38\u9A7B\u540E\u91CD\u65B0\u9009\u62E9": "The resident employee is unavailable. End residency and select an employee again.",
  "\u5E38\u9A7B\u5458\u5DE5\u5DF2\u6682\u505C\uFF0C\u8BF7\u542F\u7528\u5458\u5DE5\u6216\u9000\u51FA\u5E38\u9A7B": "The resident employee is paused. Enable the employee or end residency.",
  "\u5E38\u9A7B\u5458\u5DE5\u5DF2\u52A0\u5165\u9879\u76EE\u56E2\u961F\uFF0C\u8BF7\u9000\u51FA\u5E38\u9A7B\u540E\u91CD\u65B0\u9009\u62E9\u72EC\u7ACB\u5458\u5DE5": "The resident employee has joined a project team. End residency and select an independent employee.",
  "\u5E38\u9A7B\u5458\u5DE5\u5DF2\u66F4\u65B0\uFF0C\u8BF7\u5237\u65B0\u540E\u91CD\u8BD5": "The resident employee has changed. Refresh and try again.",
  "\u6570\u5B57\u5458\u5DE5": "Digital employees",
  "\u672C\u5DE5\u4F5C\u533A\u5DF2\u542F\u7528\u5458\u5DE5": "Enabled employees in this workspace",
  "\u81EA\u7531\u804C\u4E1A\u4EBA\u6A21\u677F": "Freelancer templates",
  "\u5355\u6B21\u59D4\u6D3E": "One-time delegation",
  "\u5458\u5DE5\u5DE5\u4F5C\u5355\u6267\u884C\u6216\u4EA4\u63A5\u4E2D\uFF0C\u8BF7\u7A0D\u5019\u2026": "Employee work order running or handing back to native chat. Please wait\u2026",
  "\u9879\u76EE\u6570\u5B57\u5458\u5DE5": "Project employees",
  "\u4E3B\u529E": "Owner",
  "\u4EA4\u7ED9{name}\u7684\u4EFB\u52A1\u2026": "Task for {name}\u2026",
  "\u4EA4\u7ED9{name}\u7684\u4EFB\u52A1\uFF08\u5C06\u6253\u5F00\u72EC\u7ACB\u5DE5\u4F5C\u5355\uFF09\u2026": "Task for {name} (opens a separate work order)\u2026",
  "\u5458\u5DE5\u4EFB\u52A1\u6682\u4E0D\u652F\u6301\u9644\u4EF6\uFF0C\u8BF7\u5148\u63D0\u4F9B\u9879\u76EE\u6587\u4EF6\u8DEF\u5F84\u3002": "Employee tasks do not support attachments yet. Provide the project file paths instead.",
  "\u8BF7\u63CF\u8FF0\u9700\u8981\u5458\u5DE5\u5B8C\u6210\u7684\u4EFB\u52A1\u3002": "Describe the task for this employee.",
  "DSH \u539F\u751F\u63D2\u4EF6\u7BA1\u7406\u9875\u9762\u6682\u4E0D\u53EF\u7528\uFF0C\u8BF7\u7A0D\u540E\u91CD\u8BD5": "The DSH plugin manager is unavailable. Try again shortly.",
  "\u4F1A\u8BDD\u6B63\u5728\u6062\u590D\uFF0C\u8BF7\u7A0D\u540E\u70B9\u51FB\u201C\u5237\u65B0\u7EE7\u7EED\u201D": "The conversation is recovering. Select \u201CRefresh to continue\u201D shortly.",
  "\u4F1A\u8BDD\u5DF2\u6062\u590D\uFF0C\u8BF7\u5148\u79FB\u9664\u672A\u53D1\u9001\u9644\u4EF6\uFF0C\u518D\u70B9\u51FB\u201C\u5237\u65B0\u7EE7\u7EED\u201D": "The conversation has recovered. Remove unsent attachments, then select \u201CRefresh to continue\u201D.",
  "\u8BF7\u7B49\u5F85\u5F53\u524D\u8F93\u5165\u5904\u7406\u5B8C\u6210\uFF0C\u518D\u70B9\u51FB\u201C\u5237\u65B0\u7EE7\u7EED\u201D": "Wait for the current input to finish processing, then select \u201CRefresh to continue\u201D.",
  "\u5DE5\u4F5C\u6D41\u914D\u7F6E\u5DF2\u66F4\u65B0\uFF0C\u8BF7\u5237\u65B0\u540E\u91CD\u65B0\u9009\u62E9": "The workflow configuration has changed. Refresh and select it again.",
  "\u5DE5\u4F5C\u6D41\u6682\u4E0D\u53EF\u7528": "This workflow is unavailable.",
  "\u8BF7\u5148\u9009\u62E9\u5DE5\u4F5C\u6D41": "Select a workflow first.",
  "\u8BF7\u6C42\u5931\u8D25 ({status})": "Request failed ({status})",
  "\u6392\u961F\u4E2D": "Queued",
  "\u6267\u884C\u4E2D": "Running",
  "\u5DF2\u9000\u56DE": "Returned",
  "\u5F85\u9A8C\u6536": "Awaiting review",
  "\u5DF2\u9A8C\u6536": "Accepted",
  "\u6267\u884C\u5931\u8D25": "Failed",
  "\u5DF2\u53D6\u6D88": "Cancelled",
  "\u4EFB\u52A1\u4E0E\u4EA4\u4ED8": "Tasks and delivery"
};

// src/ui/locales/library.ts
var libraryEn = {
  "\u5FEB\u901F\u4E0A\u624B": "Quick start",
  "\u9009\u62E9\u4F7F\u7528\u65B9\u5F0F": "Choose how to start",
  "\u5728 Chat \u8C03\u7528\u5458\u5DE5": "Ask a freelancer in Chat",
  "\u5728\u9879\u76EE\u4E2D\u7528\u5DE5\u4F5C\u6D41": "Use a project workflow",
  "\u5728\u9879\u76EE\u5BF9\u8BDD\u7684\u8F93\u5165\u6846\u65C1\u6253\u5F00\u5DE5\u4F5C\u6D41\uFF0C\u9009\u62E9\u201C{name}\u201D\uFF0C\u518D\u53D1\u9001\u4EFB\u52A1\u3002": "In a project conversation, open Workflows next to the message box, choose \u201C{name}\u201D and send your task.",
  "\u5728\u4E0B\u65B9\u7684\u5DE5\u4F5C\u6D41\u5E93\u4E2D\u521B\u5EFA\u4E00\u6761\u5DE5\u4F5C\u6D41\uFF0C\u518D\u5230\u9879\u76EE\u5BF9\u8BDD\u91CC\u9009\u62E9\u5B83\u3002": "Create a workflow under Workflows, then select it in your project conversation.",
  "\u6253\u5F00 Chat \u5BF9\u8BDD\uFF0C\u8F93\u5165 @ \u5E76\u4ECE\u5217\u8868\u9009\u62E9\u201C{name}\u201D\uFF0C\u518D\u8F93\u5165\u95EE\u9898\u3002": "Open a Chat conversation, type @, select \u201C{name}\u201D from the list and enter your question.",
  "\u5728\u4E0B\u65B9\u7684\u81EA\u7531\u804C\u4E1A\u4EBA\u5E93\u4E2D\u521B\u5EFA\u5E76\u542F\u7528\u4E00\u4E2A\u5C97\u4F4D\uFF0C\u518D\u56DE\u5230 Chat \u8F93\u5165 @ \u9009\u62E9\u5B83\u3002": "Create and enable a role in the Freelancer library, then type @ in Chat and select it.",
  "\u8BF7\u4E3A\u4E00\u4E2A\u5F85\u529E\u6E05\u5355\u5E94\u7528\u5217\u51FA\u4E09\u6761\u53EF\u9A8C\u6536\u7684\u9700\u6C42\uFF0C\u5148\u4E0D\u4FEE\u6539\u6587\u4EF6\u3002": "List three testable requirements for a to-do app. Leave all files unchanged.",
  "\u5E2E\u6211\u628A\u4E00\u6B21\u4EA7\u54C1\u53D1\u5E03\u62C6\u6210\u4E09\u4E2A\u6B65\u9AA4\uFF0C\u6BCF\u6B65\u7ED9\u51FA\u4E00\u4E2A\u68C0\u67E5\u70B9\u3002": "Break a product launch into three steps with one checkpoint for each step.",
  "\u5DF2\u590D\u5236": "Copied",
  "\u8BF7\u624B\u52A8\u590D\u5236\u793A\u4F8B": "Copy the example manually",
  "\u590D\u5236\u793A\u4F8B": "Copy example",
  "\u81EA\u7531\u804C\u4E1A\u4EBA\u5E93": "Freelancer library",
  "\u81EA\u7531\u804C\u4E1A\u4EBA": "Freelancer",
  "\u56E2\u961F": "Teams",
  "\u5DE5\u4F5C\u6D41": "Workflows",
  "\u5F53\u524D\u914D\u7F6E\u5C1A\u672A\u4FDD\u5B58\uFF0C\u786E\u5B9A\u653E\u5F03\u4FEE\u6539\uFF1F": "You have unsaved changes. Discard them?",
  "\u8D44\u6E90\u5E93": "Libraries",
  "\u91CD\u8BD5": "Retry",
  "\u52A0\u8F7D graph_horses\u2026": "Loading graph_horses\u2026",
  "\u914D\u7F6E\u8BFB\u53D6\u5931\u8D25\u3002": "Could not load settings.",
  "\u91CD\u65B0\u52A0\u8F7D": "Reload",
  "\u64CD\u4F5C\u5DF2\u5B8C\u6210\uFF0C\u4F46\u5237\u65B0\u5931\u8D25\u3002\u8BF7\u5237\u65B0\u6570\u636E\u67E5\u770B\u7ED3\u679C\uFF1A{error}": "The operation completed, but refreshing failed. Reload to view the result: {error}",
  "\u4EBA\u5458\u987A\u5E8F\u5DF2\u4FDD\u5B58": "Freelancer order saved",
  "\u79FB\u9664\u540E\u5C06\u4ECE\u81EA\u7531\u804C\u4E1A\u4EBA\u5E93\u9690\u85CF\uFF0C\u914D\u7F6E\u8BB0\u5F55\u548C\u5DF2\u521B\u5EFA\u7684\u9879\u76EE\u5B9E\u4F8B\u4F1A\u4FDD\u7559\u3002\u786E\u5B9A\u79FB\u9664\uFF1F": "Remove this freelancer from the library? Saved settings and existing project instances will be retained.",
  "\n\u5F53\u524D\u672A\u4FDD\u5B58\u4FEE\u6539\u4E0D\u4F1A\u4FDD\u5B58\u3002": "\nUnsaved changes will be discarded.",
  "\u5DF2\u4ECE\u81EA\u7531\u804C\u4E1A\u4EBA\u5E93\u79FB\u9664": "Removed from the freelancer library",
  "\u5458\u5DE5\u4E0E\u56E2\u961F\u6A21\u677F": "Freelancer and team templates",
  "\u5237\u65B0": "Refresh",
  "\u5237\u65B0\u6570\u636E": "Refresh data",
  "\u5173\u95ED\u9519\u8BEF\u63D0\u793A": "Dismiss error",
  "\u52A0\u8F7D\u6570\u5B57\u5458\u5DE5\u914D\u7F6E\u2026": "Loading freelancer settings\u2026",
  "\u65E0\u6CD5\u8BFB\u53D6\u5458\u5DE5\u914D\u7F6E\u3002": "Could not load freelancer settings.",
  "\u641C\u7D22\u5458\u5DE5": "Search freelancers",
  "\u641C\u7D22\u6A21\u677F": "Search templates",
  "\u6CA1\u6709\u5339\u914D\u7684\u81EA\u7531\u804C\u4E1A\u4EBA": "No matching freelancers",
  "\u5C1A\u65E0\u81EA\u7531\u804C\u4E1A\u4EBA\uFF0C\u521B\u5EFA\u7B2C\u4E00\u4E2A\u5C97\u4F4D\u3002": "No freelancers yet. Create your first role.",
  "\u65B0\u5EFA\u81EA\u7531\u804C\u4E1A\u4EBA": "New freelancer",
  "\u56E2\u961F\u6A21\u677F": "Team templates",
  "\u65B0\u5EFA\u7A7A\u767D\u56E2\u961F\u6A21\u677F": "New blank team template",
  "\u56E2\u961F\u987A\u5E8F\u5DF2\u4FDD\u5B58": "Team order saved",
  "\u5458\u5DE5\u6216\u56E2\u961F\u5173\u7CFB\u5DF2\u88AB\u79FB\u9664\uFF0C\u8BF7\u91CD\u65B0\u9009\u62E9\u3002": "The freelancer or team membership was removed. Select another entry.",
  "\u5458\u5DE5\u914D\u7F6E\u5DF2\u4FDD\u5B58": "Freelancer settings saved",
  "\u6B64\u56E2\u961F\u5DF2\u88AB\u79FB\u9664\uFF0C\u8BF7\u9009\u62E9\u5176\u4ED6\u56E2\u961F\u3002": "This team was removed. Select another team.",
  "\u56E2\u961F\u6A21\u677F\u5DF2\u4FDD\u5B58": "Team template saved",
  "\u56E2\u961F\u6A21\u677F\u5DF2\u79FB\u9664": "Team template removed",
  "\u914D\u7F6E\u6587\u4EF6\u7F3A\u5C11\u81EA\u7531\u804C\u4E1A\u4EBA\u8BBE\u7F6E\u3002": "The file does not contain freelancer settings.",
  "\u8BF7\u5148\u586B\u5199\u5458\u5DE5\u540D\u79F0": "Enter a freelancer name first",
  "\u8BF7\u5148\u5728\u6A21\u578B\u914D\u7F6E\u4E2D\u9009\u62E9\u5C97\u4F4D\u6A21\u578B": "Select a role model in Model settings first",
  "\u5F53\u524D\u73AF\u5883\u6682\u4E0D\u652F\u6301 AI \u667A\u586B": "AI autofill is unavailable in this environment",
  "AI \u667A\u586B\u5931\u8D25\uFF0C\u8BF7\u91CD\u8BD5\u3002": "AI autofill failed. Try again.",
  "\u914D\u7F6E\u4F9D\u8D56\u5C1A\u672A\u8F7D\u5165\uFF0C\u8BF7\u7A0D\u540E\u91CD\u8BD5\u3002": "Setting dependencies have not loaded yet. Try again shortly.",
  "\u4FDD\u5B58\u914D\u7F6E\u5931\u8D25\uFF0C\u8BF7\u91CD\u8BD5\u3002": "Could not save settings. Try again.",
  "\u5458\u5DE5\u6216\u56E2\u961F\u5173\u7CFB\u5DF2\u88AB\u79FB\u9664\uFF0C\u5F53\u524D\u8349\u7A3F\u5DF2\u4FDD\u7559\u3002\u8BF7\u91CD\u65B0\u9009\u62E9\u5458\u5DE5\u3002": "The freelancer or team membership was removed. Your draft is retained. Select another freelancer.",
  "\u6DFB\u52A0\u5458\u5DE5": "Add freelancer",
  "\u5458\u5DE5\u540D\u79F0": "Freelancer name",
  "\u8F93\u5165\u5458\u5DE5\u540D\u79F0": "Enter a freelancer name",
  "\u542F\u7528\u9879\u76EE\u5458\u5DE5": "Enable project freelancer",
  "\u5DF2\u542F\u7528": "Enabled",
  "\u5DF2\u505C\u7528": "Disabled",
  "\u8BF7\u9009\u62E9\u5C97\u4F4D\u6A21\u578B": "Select a role model",
  "\u5DF2\u6062\u590D\u8349\u7A3F \xB7 \u672A\u4FDD\u5B58": "Draft restored \xB7 Unsaved",
  "\u672A\u4FDD\u5B58": "Unsaved",
  "\u79FB\u9664\u81EA\u7531\u804C\u4E1A\u4EBA": "Remove freelancer",
  "\u4ECE\u81EA\u7531\u804C\u4E1A\u4EBA\u5E93\u79FB\u9664\uFF0C\u4FDD\u7559\u914D\u7F6E\u8BB0\u5F55\u548C\u5DF2\u6709\u9879\u76EE\u5B9E\u4F8B": "Remove from the library while retaining saved settings and existing project instances",
  "\u79FB\u9664": "Remove",
  "\u4FDD\u5B58\u914D\u7F6E": "Save settings",
  "\u4FDD\u5B58\u4E2D\u2026": "Saving\u2026",
  "\u4FDD\u5B58": "Save",
  "\u6C47\u62A5\u5BF9\u8C61": "Reports to",
  "\u771F\u4EBA\u9879\u76EE\u8D1F\u8D23\u4EBA": "Human project owner",
  "\u6240\u5C5E\u56E2\u961F": "Team",
  "\u672A\u5206\u56E2": "No team",
  "\u56E2\u961F\u5DF2\u5220\u9664": "Team removed",
  "\u6240\u5C5E\u5C42\u7EA7": "Level",
  "\u7B2C {level} \u7EA7": "Level {level}",
  "\u6240\u5C5E\u4E0A\u7EA7": "Manager",
  "\u65E0\uFF08\u9876\u5C42\u5458\u5DE5\uFF09": "None (top level)",
  "\u8BF7\u9009\u62E9\u7B2C {level} \u7EA7\u5458\u5DE5": "Select a level {level} freelancer",
  "\u6682\u65E0\u7B2C {level} \u7EA7\u5458\u5DE5": "No level {level} freelancers",
  "\u672A\u914D\u7F6E\u5458\u5DE5": "Unconfigured freelancer",
  "\u5458\u5DE5\u914D\u7F6E\u6A21\u5757": "Freelancer settings sections",
  "AI\u667A\u586B": "AI autofill",
  "\u6839\u636E\u5458\u5DE5\u540D\u79F0\uFF0C\u4F7F\u7528\u5F53\u524D\u6A21\u578B\u586B\u5199\u5C97\u4F4D\u5185\u5BB9": "Use the current model to draft role details from the freelancer name",
  "\u586B\u5145\u4E2D\u2026": "Generating\u2026",
  "\u6A21\u578B\u914D\u7F6E": "Model settings",
  "\u8DDF\u968F DSH \u9ED8\u8BA4\u6A21\u578B\uFF0C\u6216\u9009\u62E9\u5C97\u4F4D\u6A21\u578B\u3002": "Use the DSH default model or select a model for this role.",
  "\u5C97\u4F4D\u5B9A\u4E49": "Role definition",
  "\u5B9A\u4E49\u5C97\u4F4D\u89D2\u8272\u3001\u5DE5\u4F5C\u804C\u8D23\u4E0E\u901A\u7528\u5DE5\u4F5C\u89C4\u8303\u3002": "Define the role, responsibilities and working guidelines.",
  "\u80FD\u529B\u7EC4\u5408": "Capabilities",
  "\u914D\u7F6E\u5FC5\u5907 Skill\u3001\u4F18\u5148 Skill\u3001\u4F18\u5148\u63D2\u4EF6\u4E0E\u4F18\u5148 MCP\u3002": "Choose required skills, preferred skills, plugins and MCP servers.",
  "\u8BA4\u77E5\u8BB0\u5FC6": "Cognitive memory",
  "\u6D4F\u89C8\u4E3B\u9898\u77E5\u8BC6\u56FE\u8C31\u3001\u9605\u8BFB\u77E5\u8BC6\u4E0E\u7BA1\u7406\u4E13\u4E1A\u8D44\u6599\u3002": "Explore the knowledge graph, read knowledge and manage reference materials.",
  "\u5C97\u4F4D\u89D2\u8272": "Role",
  "\u63CF\u8FF0\u5458\u5DE5\u7684\u89D2\u8272\u3001\u4E13\u4E1A\u5B9A\u4F4D\u4E0E\u5C97\u4F4D\u76EE\u6807": "Describe the role, expertise and goals",
  "\u5DE5\u4F5C\u804C\u8D23": "Responsibilities",
  "\u63CF\u8FF0\u5458\u5DE5\u9700\u8981\u627F\u62C5\u7684\u5DE5\u4F5C\u548C\u8D23\u4EFB": "Describe the work and responsibilities for this role",
  "\u5DE5\u4F5C\u89C4\u8303\u4E0E\u8FB9\u754C": "Guidelines and boundaries",
  "\u63CF\u8FF0\u901A\u7528\u8D28\u91CF\u89C4\u8303\u3001\u804C\u8D23\u8FB9\u754C\u4E0E\u9700\u8981\u4E0A\u62A5\u7684\u60C5\u51B5\uFF1B\u5177\u4F53\u4EA4\u4ED8\u7269\u548C\u9A8C\u6536\u6761\u4EF6\u5728\u4EFB\u52A1\u4E2D\u8BBE\u7F6E": "Describe quality standards, responsibility boundaries and escalation rules. Set specific deliverables and acceptance criteria in each task.",
  "\u914D\u7F6E\u6587\u4EF6\u8D85\u8FC7 1 MiB\u3002": "The settings file exceeds 1 MiB.",
  "\u5BFC\u5165{kind}\u8BBE\u7F6E\u6587\u4EF6": "Import {kind} settings file",
  "\u5BFC\u5165\u517C\u5BB9\u914D\u7F6E\u5E76\u8986\u76D6\u5F53\u524D\u8868\u5355\uFF0C\u4FDD\u5B58\u540E\u751F\u6548": "Import compatible settings and replace this form. Changes take effect after saving.",
  "\u5BFC\u5165\u4E2D\u2026": "Importing\u2026",
  "\u5BFC\u5165": "Import",
  "\u5BFC\u51FA\u5F53\u524D{kind}\u914D\u7F6E": "Export current {kind} settings",
  "\u5BFC\u51FA": "Export",
  "\u914D\u7F6E\u4F9D\u8D56\u5C1A\u672A\u5C31\u7EEA\uFF0C\u8BF7\u91CD\u65B0\u6253\u5F00\u56E2\u961F\u540E\u4FDD\u5B58\u3002": "Setting dependencies are not ready. Reopen the team and save again.",
  "\u65B0\u5EFA\u56E2\u961F": "New team",
  "\u56E2\u961F\u540D\u79F0": "Team name",
  "\u8F93\u5165\u56E2\u961F\u540D\u79F0": "Enter a team name",
  "\u7EC4\u7EC7\u7ED3\u6784": "Organization",
  " \xB7 \u672A\u4FDD\u5B58": " \xB7 Unsaved",
  "\u79FB\u9664\u56E2\u961F": "Remove team",
  "\u786E\u5B9A\u79FB\u9664\u56E2\u961F\u201C{name}\u201D\uFF1F\u5DF2\u6709\u9879\u76EE\u5458\u5DE5\u4E0D\u4F1A\u88AB\u4FEE\u6539\u3002": "Remove team \u201C{name}\u201D? Existing project freelancers will be retained.",
  "\u672A\u547D\u540D\u56E2\u961F": "Untitled team",
  "\u5BFC\u5165\u6587\u4EF6\u7F3A\u5C11\u56E2\u961F\u914D\u7F6E\u3002": "The imported file does not contain team settings.",
  "\u4FDD\u5B58\u56E2\u961F": "Save team",
  "\u6B64\u56E2\u961F\u5DF2\u88AB\u79FB\u9664\u3002\u5F53\u524D\u8349\u7A3F\u5DF2\u4FDD\u7559\uFF0C\u8BF7\u9009\u62E9\u5176\u4ED6\u56E2\u961F\u3002": "This team was removed. Your draft is retained. Select another team.",
  "\u9009\u62E9\u8981\u5F15\u8FDB\u4EBA\u5458": "Select a freelancer to add",
  "\u5F15\u5165\u56E2\u961F": "Add to team",
  "\u5148\u5728\u81EA\u7531\u804C\u4E1A\u4EBA\u5E93\u4E2D\u914D\u7F6E\u5C97\u4F4D\uFF0C\u518D\u5C06\u5C97\u4F4D\u5F15\u5165\u56E2\u961F\u3002": "Create a role in the freelancer library, then add it to this team.",
  "\u672A\u547D\u540D\u5C97\u4F4D": "Untitled role",
  "\u56E2\u961F\u5C97\u4F4D": "Team role",
  "\u4E0A\u4E00\u7EA7": "Manager",
  "\u56E2\u961F\u8D1F\u8D23\u4EBA / \u65E0\u4E0A\u7EA7": "Team lead / No manager",
  "\u79FB\u9664\u5C97\u4F4D {name}": "Remove role {name}",
  "\u786E\u5B9A\u79FB\u9664\u56E2\u961F\u5C97\u4F4D\u201C{name}\u201D\uFF1F": "Remove team role \u201C{name}\u201D?",
  "\u79FB\u9664\u56E2\u961F\u5C97\u4F4D": "Remove team role",
  "\u5173\u95ED\u5C97\u4F4D\u79FB\u9664": "Close role removal",
  "\u786E\u5B9A\u79FB\u9664\u201C{name}\u201D\uFF1F\u8BF7\u4E3A\u4EE5\u4E0B {count} \u4E2A\u6B65\u9AA4\u9009\u62E9\u63A5\u624B\u4EBA\u3002": "Remove \u201C{name}\u201D? Choose a replacement for the following {count} steps.",
  "\u9700\u8981\u4EA4\u63A5\u7684\u6B65\u9AA4": "Steps requiring reassignment",
  "\u6B65\u9AA4\u63A5\u624B\u4EBA": "Replacement owner",
  "\u9009\u62E9\u63A5\u624B\u4EBA": "Select a replacement",
  "\u8BF7\u5148\u5F15\u5165\u63A5\u624B\u4EBA\uFF0C\u518D\u79FB\u9664\u6B64\u5C97\u4F4D\u3002": "Add a replacement before removing this role.",
  "\u4FDD\u5B58\u56E2\u961F\u540E\u751F\u6548\u3002\u76F4\u5C5E\u4E0B\u5C5E\u6539\u4E3A\u5411\u539F\u4E0A\u4E00\u7EA7\u6C47\u62A5\uFF0C\u5DF2\u6709\u9879\u76EE\u5458\u5DE5\u3001\u77E5\u8BC6\u548C\u4EFB\u52A1\u8BB0\u5F55\u4FDD\u7559\u3002": "Changes take effect after saving. Direct reports will move to the former manager. Existing project freelancers, knowledge and task records will be retained.",
  "\u53D6\u6D88": "Cancel",
  "\u786E\u8BA4\u79FB\u9664": "Confirm removal",
  "\u6682\u65E0\u56E2\u961F\u6210\u5458": "No team members",
  "\u56E2\u961F\u7EC4\u7EC7\u67B6\u6784": "Team organization",
  "\u672A\u9009\u62E9\u5458\u5DE5\u6A21\u677F": "No freelancer template selected",
  "{name} \xB7 \u7B2C {level} \u7EA7": "{name} \xB7 Level {level}",
  "\u914D\u7F6E\u56E2\u961F\u6210\u5458 {name}": "Configure team member {name}",
  "\u6682\u65E0\u5458\u5DE5": "No freelancers",
  "\u5F15\u5165\u5931\u8D25\uFF0C\u8BF7\u68C0\u67E5\u56E2\u961F\u914D\u7F6E\u540E\u91CD\u8BD5\u3002": "Could not add the team. Check its settings and try again.",
  "\u5173\u95ED\u5F15\u5165\u56E2\u961F": "Close team selection",
  "\u76EE\u6807\u56E2\u961F": "Target team",
  "\u9009\u62E9\u56E2\u961F": "Select a team",
  "{name}\uFF08\u89D2\u8272 {index}\uFF09": "{name} (role {index})",
  "\u9009\u62E9\u8D1F\u8D23\u6210\u5458": "Select the responsible member",
  "\u672A\u914D\u7F6E\u6210\u5458": "Unconfigured member",
  "\u5F15\u5165\u4E2D\u2026": "Adding\u2026",
  "\u786E\u8BA4\u5F15\u5165": "Confirm",
  "\u672A\u547D\u540D\u6210\u5458": "Untitled member",
  "\u56E2\u961F\u7EC4\u7EC7\u7ED3\u6784": "Team organization",
  "\u4E0A\u4E00\u7EA7\uFF1A{name}": "Manager: {name}",
  "\u672A\u914D\u7F6E": "Not configured",
  "\u56E2\u961F\u8D1F\u8D23\u4EBA": "Team lead",
  "\u8BF7\u9009\u62E9\u5305\u542B 1\u201350 \u4F4D\u6709\u6548\u6210\u5458\u7684\u56E2\u961F\u3002": "Select a team with 1\u201350 valid members.",
  "\u968F\u5305\u63D0\u4F9B": "Bundled",
  "\u63D2\u4EF6\u6CE8\u518C": "Registered by a plugin",
  "\u9879\u76EE\u76EE\u5F55": "Project directory",
  "\u9879\u76EE\u5171\u4EAB\u76EE\u5F55": "Shared project directory",
  "\u7528\u6237 DSH \u76EE\u5F55": "User DSH directory",
  "\u7528\u6237\u5171\u4EAB\u76EE\u5F55": "Shared user directory",
  "\u81EA\u5B9A\u4E49\u6765\u6E90": "Custom source",
  "\u5FC5\u5907 Skill": "Required skills",
  "\u6BCF\u6B21\u4EFB\u52A1": "Every task",
  "\u4F18\u5148 Skill": "Preferred skills",
  "\u4F18\u5148\u63D2\u4EF6": "Preferred plugins",
  "\u4F18\u5148 MCP": "Preferred MCP servers",
  "\u80FD\u529B\u76EE\u5F55\u8BFB\u53D6\u5931\u8D25": "Could not load the capability catalog",
  "\u65E0\u6CD5\u6253\u5F00 DSH \u63D2\u4EF6\u9875\u9762\uFF0C\u8BF7\u7A0D\u540E\u91CD\u8BD5\u6216\u4ECE DSH \u4FA7\u680F\u6253\u5F00\u201C\u63D2\u4EF6\u201D\u3002": "Could not open DSH plugins. Try again or open Plugins from the DSH sidebar.",
  "\u5F53\u524D\u4E0D\u53EF\u7528": "Currently unavailable",
  "\u79FB\u9664 {name}": "Remove {name}",
  "\u672A\u6DFB\u52A0": "None added",
  "\u6DFB\u52A0{group}": "Add {group}",
  "\uFF08{text}\uFF09": "({text})",
  "\u5173\u95ED\u80FD\u529B\u9009\u62E9": "Close capability selection",
  "MCP \u63A5\u5165\u8BF4\u660E": "MCP connection guide",
  "\u63A5\u5165 MCP": "Connect MCP",
  "\u5728 DSH \u7684\u201C\u63D2\u4EF6\u201D\u4E2D\u627E\u5230\u201C\u5B9E\u9A8C\u6027\u63D2\u4EF6\u201D\uFF0C\u542F\u7528\u9ED8\u8BA4\u5173\u95ED\u7684\u201C\u8FDE\u63A5\u5668\u201D\u3002\u5728\u201C\u5DF2\u5B89\u88C5\u201D\u4E2D\uFF0C\u70B9\u51FB\u201C\u8FDE\u63A5\u5668\u201D\u65C1\u7684\u201C\uFF0B\u201D\u6DFB\u52A0 MCP \u670D\u52A1\u5668\uFF0C\u6216\u9009\u62E9\u5DF2\u6709\u670D\u52A1\u5668\u8FDB\u884C\u914D\u7F6E\u548C\u6D4B\u8BD5\u3002": "In DSH Plugins, enable Connectors under Experimental Plugins. It is off by default. Under Installed, click + next to Connectors to add an MCP server, or select an existing server to configure and test it.",
  "\u6253\u5F00 DSH \u63D2\u4EF6\u9875\u9762": "Open DSH Plugins",
  "\u4E5F\u53EF\u4EE5\u624B\u52A8\u914D\u7F6E\u3002\u5DF2\u901A\u8FC7\u8FDE\u63A5\u5668\u6DFB\u52A0\u7684\u670D\u52A1\u5668\u65E0\u9700\u91CD\u590D\u914D\u7F6E\u3002": "You can also configure a server manually. Skip these steps for servers already added through Connectors.",
  "\u51C6\u5907\u672C\u5730 MCP \u7A0B\u5E8F\uFF0C\u6216\u53D6\u5F97\u8FDC\u7A0B\u670D\u52A1\u5730\u5740\u53CA\u8BA4\u8BC1\u65B9\u5F0F\u3002": "Prepare a local MCP program, or obtain the remote service URL and authentication details.",
  "\u5C06\u8FDE\u63A5\u914D\u7F6E\u5408\u5E76\u5230": "Merge the connection settings into",
  "\uFF0C\u5C06 <name> \u6362\u6210\u5F53\u524D\u914D\u7F6E\u540D\u79F0\uFF0C\u4FDD\u7559\u5DF2\u6709\u5185\u5BB9\u3002": ", replacing <name> with your active profile name and keeping existing entries.",
  "\u91CD\u8F7D\u914D\u7F6E\u6216\u91CD\u542F DSH\uFF0C\u9A8C\u8BC1\u8FDE\u63A5\u540E\u8FD4\u56DE\u8FD9\u91CC\u5237\u65B0\u5E76\u9009\u62E9\u3002": "Reload the configuration or restart DSH. Verify the connection, then return here to refresh and select it.",
  "\u7C7B\u578B": "Type",
  "\u8FDE\u63A5\u914D\u7F6E": "Connection settings",
  "\u672C\u5730\u7A0B\u5E8F": "Local program",
  "\u3001\u542F\u52A8\u547D\u4EE4\u3001\u53C2\u6570\u53CA\u73AF\u5883\u53D8\u91CF": ", command, arguments and environment variables",
  "\u8FDC\u7A0B\u670D\u52A1": "Remote service",
  "\u3001\u670D\u52A1 URL \u53CA\u8BA4\u8BC1\u8BF7\u6C42\u5934": ", service URL and authentication headers",
  "\u67E5\u770B DSH \u5B98\u65B9\u914D\u7F6E\u793A\u4F8B": "View official DSH configuration examples",
  "\u8FD4\u56DE MCP \u5217\u8868": "Back to MCP servers",
  "\u641C\u7D22\u5DF2\u5B89\u88C5\u80FD\u529B": "Search installed capabilities",
  "\u641C\u7D22 DSH \u5DF2\u88C5\u63D2\u4EF6": "Search installed DSH plugins",
  "\u641C\u7D22 DSH \u5DF2\u88C5 MCP": "Search configured DSH MCP servers",
  "\u641C\u7D22 DSH \u5DF2\u6709 Skill": "Search available DSH skills",
  "\u6253\u5F00 DSH \u539F\u751F\u63D2\u4EF6\u9875\uFF0C\u5728\u9875\u9762\u4E2D\u70B9\u51FB\u201C\u6DFB\u52A0\u63D2\u4EF6\u201D": "Open the native DSH Plugins page, then click Add plugin",
  "\u5728 DSH \u4E2D\u6DFB\u52A0\u63D2\u4EF6": "Add a plugin in DSH",
  "\u5982\u4F55\u63A5\u5165 MCP": "How to connect MCP",
  "\u6B63\u5728\u8BFB\u53D6 DSH \u76EE\u5F55\u2026": "Loading the DSH catalog\u2026",
  "\u53BB\u542F\u7528": "Enable",
  "\u53BB\u914D\u7F6E": "Configure",
  "\u63A5\u5165\u8BF4\u660E": "Connection guide",
  "\u5DF2\u6DFB\u52A0": "Added",
  "\u6DFB\u52A0": "Add",
  "\u6CA1\u6709\u5339\u914D\u7684\u9879\u76EE\u3002": "No matching items.",
  "\u6682\u65E0\u5DF2\u5B89\u88C5\u63D2\u4EF6\u3002\u8BF7\u5148\u5728 DSH \u5B89\u88C5\u63D2\u4EF6\uFF0C\u518D\u5237\u65B0\u3002": "No installed plugins. Install a plugin in DSH, then refresh.",
  "\u6682\u65E0\u5DF2\u914D\u7F6E MCP\u3002\u8BF7\u5148\u5728 DSH \u914D\u7F6E MCP\uFF0C\u518D\u5237\u65B0\u3002": "No configured MCP servers. Configure MCP in DSH, then refresh.",
  "\u6682\u65E0\u53EF\u9009 Skill\u3002\u8BF7\u5148\u5728 DSH \u6DFB\u52A0 Skill\uFF0C\u518D\u5237\u65B0\u3002": "No available skills. Add a skill in DSH, then refresh.",
  "\u5C97\u4F4D\u6A21\u578B": "Role model",
  "\u8BFB\u53D6 DSH \u5DF2\u914D\u7F6E\u6A21\u578B\u2026": "Loading configured DSH models\u2026",
  "\u672A\u8BFB\u53D6\u5230 DSH \u9ED8\u8BA4\u6A21\u578B": "DSH default model unavailable",
  "\u91CD\u8BD5\u8BFB\u53D6\u6A21\u578B\u5217\u8868": "Retry loading models",
  "\u5237\u65B0\u6A21\u578B\u5217\u8868": "Refresh model list",
  "\u5237\u65B0\u6A21\u578B": "Refresh models",
  "\u8BFB\u53D6 DSH \u6A21\u578B\u5217\u8868\u5931\u8D25\uFF1A{error}\u3002\u73B0\u6709\u914D\u7F6E\u5DF2\u4FDD\u7559\uFF0C\u53EF\u4EE5\u91CD\u8BD5\u3002": "Could not load DSH models: {error}. Existing settings are retained. Try again.",
  "\u5F53\u524D\u672A\u8BFB\u53D6\u5230\u53EF\u9009\u6A21\u578B\u3002\u8BF7\u68C0\u67E5 DSH \u6A21\u578B\u8BBE\u7F6E\uFF0C\u6216\u7A0D\u540E\u5237\u65B0\u5217\u8868\u3002": "No models are available. Check DSH model settings or refresh later.",
  " \xB7 \u5F53\u524D DSH \u4E2D\u5DF2\u7F3A\u5931": " \xB7 No longer available in DSH",
  " \xB7 \u539F\u914D\u7F6E\uFF0C\u5F85\u786E\u8BA4": " \xB7 Existing setting, awaiting confirmation",
  "\u5DF2\u4FDD\u5B58\u7684\u6A21\u578B\u4E0D\u5728\u5F53\u524D DSH \u6A21\u578B\u5217\u8868\u4E2D\u3002\u914D\u7F6E\u5C06\u4FDD\u7559\uFF1B\u9700\u8981\u6267\u884C\u4EFB\u52A1\u65F6\uFF0C\u8BF7\u91CD\u65B0\u9009\u62E9\u53EF\u7528\u6A21\u578B\u3002": "The saved model is no longer in the DSH model list. Its settings are retained. Select an available model before running a task.",
  "\u63A8\u7406\u5F3A\u5EA6": "Reasoning effort",
  "\u539F\u63A8\u7406\u5F3A\u5EA6\u4E0D\u53D7\u5F53\u524D\u6A21\u578B\u652F\u6301\uFF0C\u5DF2\u4FDD\u7559\u539F\u503C\u3002\u53EF\u9009\u62E9\u652F\u6301\u7684\u503C\u6216\u4F7F\u7528\u6A21\u578B\u9ED8\u8BA4\u8BBE\u7F6E\u3002": "The current model does not support the saved reasoning effort. The original value is retained. Select a supported value or use the model default.",
  "\u4F7F\u7528\u6A21\u578B\u9ED8\u8BA4\u8BBE\u7F6E": "Use model default",
  "\uFF08\u5F53\u524D\u6A21\u578B\u4E0D\u652F\u6301\uFF09": "(unsupported by this model)",
  "\u8BE5\u6A21\u578B\u6CA1\u6709\u53EF\u5355\u72EC\u9009\u62E9\u7684\u63A8\u7406\u5F3A\u5EA6\uFF0C\u5C06\u4F7F\u7528 DSH \u9ED8\u8BA4\u8BBE\u7F6E\u3002": "This model has no separate reasoning effort setting. DSH defaults will be used.",
  "\u8D44\u6599\u7BA1\u7406\u5458": "Knowledge librarian",
  "\u5DF2\u5173\u95ED": "Off",
  "\u81EA\u52A8\u6574\u7406\u56E2\u961F\u4E0E\u5458\u5DE5\u77E5\u8BC6\uFF0C\u6A21\u578B\u8DDF\u968F\u56E2\u961F\u8D1F\u8D23\u4EBA\u3002\u5173\u95ED\u540E\u505C\u6B62\u77E5\u8BC6\u5F52\u6863\u4E0E\u8BFB\u53D6\uFF0C\u4FDD\u7559\u5DF2\u6709\u77E5\u8BC6\u548C\u4EFB\u52A1\u8BB0\u5F55\u3002": "Organize team and freelancer knowledge using the team lead\u2019s model. Turning this off stops knowledge archiving and retrieval while retaining existing knowledge and task records.",
  "\u8F93\u5165\u4E00\u9879\u5185\u5BB9": "Enter an item",
  "\u6DFB\u52A0\u4E00\u9879": "Add item",
  "\u5220\u9664{label}\u7B2C {index} \u9879": "Remove {label} item {index}",
  "\u6392\u5E8F\u672A\u4FDD\u5B58\uFF0C\u8BF7\u67E5\u770B\u9519\u8BEF\u63D0\u793A\u540E\u91CD\u8BD5\u3002": "Order was not saved. Check the error and try again.",
  "\u6392\u5E8F\u5DF2\u4FDD\u5B58\uFF0C\u4F7F\u7528 Alt \u52A0\u4E0A\u4E0B\u65B9\u5411\u952E\u7EE7\u7EED\u8C03\u6574\u3002": "Order saved. Use Alt + Up or Down to continue reordering.",
  "\u6309\u4F4F\u9F20\u6807\u4E0A\u4E0B\u62D6\u62FD\u6392\u5E8F\uFF1B\u4E5F\u53EF\u6309 Alt \u52A0\u4E0A\u4E0B\u65B9\u5411\u952E\u3002": "Drag vertically to reorder, or use Alt + Up or Down."
};

// src/ui/locales/workflow.ts
var workflowEn = {
  "\u51C6\u5907\u5C97\u4F4D\u6A21\u578B": "Preparing the role model",
  "\u8BFB\u53D6\u5DF2\u6709\u77E5\u8BC6": "Reading available knowledge",
  "\u8F7D\u5165\u5C97\u4F4D\u6280\u80FD": "Loading role skills",
  "\u7B49\u5F85\u6A21\u578B\u54CD\u5E94": "Waiting for the model",
  "\u6A21\u578B\u6B63\u5728\u751F\u6210": "The model is generating",
  "\u6B63\u5728\u8C03\u7528\u5DE5\u5177": "Running tools",
  "{name}\u6B63\u5728\u5BF9\u63A5": "{name} is your contact",
  "\u5DE5\u4F5C\u6D41\u5B9A\u4E49\u5DF2\u4ECE\u5E93\u4E2D\u79FB\u9664\uFF0C\u8BF7\u9009\u62E9\u5176\u4ED6\u5DE5\u4F5C\u6D41\u6216\u65E0": "The workflow definition was removed from the library. Select another workflow or None.",
  "\u6B64\u5DE5\u4F5C\u6D41\u6B63\u5728\u6267\u884C\uFF0C\u8BF7\u7ED3\u675F\u672C\u8F6E\u540E\u518D\u4FEE\u6539\u6216\u79FB\u9664\u5B9A\u4E49": "This workflow is running. Finish the current execution before editing or removing its definition.",
  "\u5F15\u7528\u4E2D\u7684\u5DE5\u4F5C\u6D41\u5FC5\u987B\u4FDD\u7559\u56E2\u961F\u548C\u81F3\u5C11\u4E00\u4E2A\u6B65\u9AA4": "A referenced workflow must retain a team and at least one step.",
  "\u5DF2\u6709\u4EA4\u4ED8\u7684\u6B65\u9AA4\u4E0D\u80FD\u79FB\u9664\u6216\u66F4\u6362\u8D1F\u8D23\u4EBA\uFF0C\u8BF7\u65B0\u589E\u6B65\u9AA4": "Steps with delivery history cannot be removed or assigned to another owner. Add a new step instead.",
  "\u5DF2\u6709\u4EA4\u4ED8\u7684\u56E2\u961F\u6210\u5458\u4E0D\u80FD\u66FF\u6362\uFF0C\u8BF7\u65B0\u589E\u6210\u5458": "Members with delivery history cannot be replaced. Add a new member instead.",
  "\u5DF2\u6709\u4EA4\u4ED8\u7684\u56E2\u961F\u6210\u5458\u4E0D\u80FD\u79FB\u9664\uFF0C\u8BF7\u4FDD\u7559\u5386\u53F2\u6210\u5458": "Members with delivery history must be retained.",
  "\u9879\u76EE\u8BE6\u60C5": "Project details",
  "\u9879\u76EE\u8BE6\u60C5\u89C6\u56FE": "Project detail views",
  "\u9879\u76EE\u77E5\u8BC6\u5E93": "Project knowledge",
  "\u6B63\u5728\u8BFB\u53D6\u9879\u76EE\u77E5\u8BC6\u5E93\u2026": "Loading project knowledge\u2026",
  "\u6B65\u9AA4\u5185\u5BB9": "Step content",
  "\u9000\u56DE\u76EE\u6807": "Return target",
  "\u6682\u65E0\u53EF\u67E5\u770B\u7684\u6B65\u9AA4": "No step is available to inspect",
  "\u4EA4\u4ED8\u8BB0\u5F55": "Delivery history",
  "\u6B64\u6B65\u9AA4\u5C1A\u65E0\u4EA4\u4ED8\u8BB0\u5F55": "No deliveries for this step yet",
  "\u4EA4\u4ED8\u6210\u679C": "Deliverables",
  "\u6587\u6863": "Documents",
  "\u786E\u5B9A\u4E8B\u9879": "Confirmed items",
  "\u6765\u81EA\u5DF2\u9A8C\u6536\u4EA4\u4ED8\u7684\u4E8B\u9879\u58F0\u660E": "Item declarations from the accepted delivery",
  "\u9A8C\u6536\u4EBA\uFF1A{name}": "Reviewed by: {name}",
  "\u67E5\u770B\u5BF9\u5E94\u4EA4\u4ED8": "View source delivery",
  "\u6682\u65E0\u5DF2\u9A8C\u6536\u7684\u4E8B\u9879\u58F0\u660E": "No accepted item declarations yet",
  "\u5DE5\u4F5C\u6D41\u7A0B": "Workflow steps",
  "\u5DF2\u9A8C\u6536 {completed} / {total} \u6B65": "Accepted {completed} / {total} steps",
  "\u6B65\u9AA4\u8981\u6C42\u4E0E\u9000\u56DE\u89C4\u5219": "Requirements and return rules",
  "\u6B64\u6B65\u9AA4\u5C1A\u65E0\u4EA4\u4ED8\u3002\u5B8C\u6210\u540E\uFF0C\u9636\u6BB5\u6587\u4EF6\u4E0E\u9A8C\u6536\u7ED3\u679C\u4F1A\u663E\u793A\u5728\u8FD9\u91CC\u3002": "No delivery for this step yet. Stage files and review results will appear here after delivery.",
  "\u9636\u6BB5\u6587\u4EF6 \xB7 {count}": "Stage files \xB7 {count}",
  "\u4EA4\u4ED8\u5FEB\u7167": "Delivery snapshot",
  "\u5DF2\u9A8C\u6536\u4EA4\u4ED8": "Accepted delivery",
  "\u6B64\u6587\u4EF6\u6682\u65E0\u6587\u672C\u9884\u89C8\uFF0C\u8BF7\u5230\u539F\u5BF9\u8BDD\u67E5\u770B\u3002": "No text preview is available. View this file in the original conversation.",
  "\u672C\u6B21\u4EA4\u4ED8\u672A\u9644\u9636\u6BB5\u6587\u4EF6\u3002": "No stage files were attached to this delivery.",
  "\u9879\u76EE Wiki": "Project Wiki",
  "Wiki \u6C47\u603B\u8DE8\u6B65\u9AA4\u7684\u9700\u6C42\u3001\u51B3\u7B56\u4E0E\u77E5\u8BC6\u4F9D\u636E\uFF0C\u9636\u6BB5\u6210\u679C\u53CA\u9A8C\u6536\u4EE5\u6B65\u9AA4\u8BB0\u5F55\u4E3A\u51C6\u3002": "Wiki brings together requirements, decisions and sources across steps. Step records remain the authority for deliverables and reviews.",
  "\u8FD4\u56DE\u6B65\u9AA4": "Back to steps",
  "\u5F53\u524D\u8FDE\u63A5\u5C1A\u672A\u63D0\u4F9B\u9879\u76EE\u77E5\u8BC6\u6D4F\u89C8": "Project knowledge browsing is unavailable on this connection",
  "\u6B63\u5728\u8BFB\u53D6\u9879\u76EE Wiki\u2026": "Loading Project Wiki\u2026",
  "\u77E5\u8BC6\u7248\u672C v{version}": "Knowledge version v{version}",
  "\u56E2\u961F\u8D44\u6599\u5458\u5DF2\u505C\u7528\uFF0C\u4FDD\u7559\u7684\u77E5\u8BC6\u5F53\u524D\u4E0D\u53EF\u8BFB\u53D6\u3002": "The team librarian is disabled. Retained knowledge is currently unavailable.",
  "\u8D44\u6599\u5DF2\u6536\u5F55\uFF0C\u7B49\u5F85\u8D44\u6599\u5458\u6574\u7406\u540E\u663E\u793A Wiki\u3002": "Sources have been collected. Wiki will appear after the librarian processes them.",
  "\u6682\u65E0\u9879\u76EE\u77E5\u8BC6\uFF0C\u8D44\u6599\u5458\u6574\u7406\u540E\u4F1A\u663E\u793A\u5728\u8FD9\u91CC\u3002": "No project knowledge yet. It will appear here after the librarian processes sources.",
  "\u9879\u76EE\u77E5\u8BC6\u5E93\u4E0D\u5C5E\u4E8E\u5F53\u524D\u5DE5\u4F5C\u6D41": "The project knowledge library does not belong to the current workflow",
  "\uFF1B\u9A8C\u6536\u4E0D\u5408\u683C\u9000\u56DE\u7B2C{number}\u6B65\uFF1A{name}": "; if rejected, return to step {number}: {name}",
  "\u5B9E\u7EBF\u8868\u793A\u6B65\u9AA4\u987A\u5E8F\uFF0C\u865A\u7EBF\u8868\u793A\u9A8C\u6536\u4E0D\u5408\u683C\u65F6\u9000\u56DE\u3002": "Solid lines show step order; dashed lines show where rejected work returns.",
  "\u8FD8\u6709{count}\u6761\u9000\u56DE\u8FDE\u7EBF\uFF0C\u53EF\u5728\u8BE6\u60C5\u67E5\u770B\u3002": "{count} more return connections are available in Details.",
  "\u5DE5\u4F5C\u6D41": "Workflow",
  "\u5DE5\u4F5C\u6D41\uFF1A{name}": "Workflow: {name}",
  "\u9009\u62E9\u5DE5\u4F5C\u6D41": "Select workflow",
  "\u9879\u76EE\u5DE5\u4F5C\u6D41": "Project workflows",
  "\u65E0": "None",
  "\u5237\u65B0\u7EE7\u7EED": "Refresh to continue",
  "\u91CD\u8BD5": "Retry",
  "{name}\u6B65\u9AA4": "{name} steps",
  "\u67E5\u770B\u524D\u9762\u7684\u6B65\u9AA4": "View earlier steps",
  "\u67E5\u770B\u540E\u9762\u7684\u6B65\u9AA4": "View later steps",
  "\u524D\u9762\u7701\u7565\u4E86{count}\u4E2A\u6B65\u9AA4": "{count} earlier steps are omitted",
  "\u540E\u9762\u7701\u7565\u4E86{count}\u4E2A\u6B65\u9AA4": "{count} later steps are omitted",
  "{number}. {name}\uFF0C{status}{owner}": "{number}. {name}, {status}{owner}",
  "\uFF0C\u8D1F\u8D23\u4EBA {name}": ", owner {name}",
  "\u5F53\u524D\u6B65\u9AA4": "Current step",
  "\u5DF2\u5B8C\u6210": "Completed",
  "\u672A\u5B8C\u6210": "Not completed",
  "\u8BE6\u60C5": "Details",
  "\u5DE5\u4F5C\u6D41\u8BE6\u60C5": "Workflow details",
  "\u8D1F\u8D23\u4EBA\uFF1A{name}": "Owner: {name}",
  "\u4E0B\u7EA7\uFF1A{names}": "Reports: {names}",
  "\u5237\u65B0\u8BE6\u60C5": "Refresh details",
  "\u5173\u95ED\u8BE6\u60C5": "Close details",
  "\u52A0\u8F7D\u8BE6\u60C5\u2026": "Loading details\u2026",
  "\u67E5\u770B\u6B65\u9AA4": "View step",
  "\u8BBE\u4E3A\u5F53\u524D": "Set as current",
  "\u6B65\u9AA4\u672A\u5207\u6362\uFF0C\u8BF7\u5237\u65B0\u540E\u91CD\u8BD5": "The step did not change. Refresh and try again.",
  "\u6B65\u9AA4\u8BF4\u660E": "Instructions",
  "\u4EA4\u4ED8\u5185\u5BB9": "Deliverables",
  "\u9A8C\u6536\u6807\u51C6": "Acceptance criteria",
  "\u672A\u8BBE\u7F6E": "Not set",
  "\u4E0D\u5408\u683C\u9000\u56DE\uFF1A{name}": "If rejected, return to: {name}",
  "\u5386\u53F2\u72EC\u7ACB\u4EA4\u4ED8": "Historical standalone delivery",
  "\u4EA4\u4ED8\u8BE6\u60C5": "Delivery details",
  "\u6700\u65B0\u4EA4\u4ED8": "Latest delivery",
  "\u6392\u961F\u4E2D": "Queued",
  "\u6267\u884C\u4E2D": "Running",
  "\u5DF2\u9000\u56DE": "Returned",
  "\u5F85\u9A8C\u6536": "Awaiting review",
  "\u5DF2\u9A8C\u6536": "Accepted",
  "\u6267\u884C\u5931\u8D25": "Failed",
  "\u5DF2\u53D6\u6D88": "Cancelled",
  "\u8349\u7A3F": "Draft",
  "\u5F85\u5F00\u59CB": "Ready",
  "\u7B49\u5F85\u5904\u7406": "Needs attention",
  "\u9700\u91CD\u65B0\u9A8C\u8BC1": "Needs revalidation",
  "\u9A8C\u6536\u8BF4\u660E": "Review note",
  "\u9A8C\u6536\u8BF4\u660E\uFF08\u9000\u56DE\u65F6\u5FC5\u586B\uFF09": "Review note (required when returning)",
  "\u8BF7\u586B\u5199\u9000\u56DE\u539F\u56E0": "Enter a reason for returning this delivery.",
  "\u9000\u56DE": "Return",
  "\u9A8C\u6536\u901A\u8FC7": "Accept delivery",
  "\u5DF2\u89C4\u5212\u4EFB\u52A1 \xB7 {count}": "Planned tasks \xB7 {count}",
  "\u4EA4\u4ED8\u8BB0\u5F55 \xB7 {count}": "Delivery history \xB7 {count}",
  "\u663E\u793A\u6700\u8FD1 {count} \u9879": "Showing the latest {count} items",
  "\u5F53\u524D\u663E\u793A\u90E8\u5206\u5185\u5BB9\uFF0C\u539F\u4EA4\u4ED8\u5171 {count} \u5B57\u7B26\u3002": "Showing part of the delivery. The original contains {count} characters.",
  "\u5F53\u524D\u663E\u793A\u90E8\u5206\u5185\u5BB9\uFF0C\u539F\u5185\u5BB9\u5171 {count} \u5B57\u7B26\u3002": "Showing part of the content. The original contains {count} characters.",
  "\uFF1A{note}": ": {note}",
  "\u6253\u5F00\u539F\u5BF9\u8BDD": "Open original conversation",
  "\u4EA4\u4ED8\u9A8C\u6536": "Delivery review",
  "\u5931\u8D25": "Failed",
  "\u8FD4\u56DE": "Back",
  "\u6B63\u5728\u8BFB\u53D6\u4EA4\u4ED8\u2026": "Loading delivery\u2026",
  "\u8FD9\u6761\u6267\u884C\u8BB0\u5F55\u4E0D\u5B58\u5728\u6216\u4E0D\u5C5E\u4E8E\u5F53\u524D\u9879\u76EE\u3002": "This execution record does not exist or does not belong to the current project.",
  "\u64CD\u4F5C\u5DF2\u5B8C\u6210\uFF0C\u8BF7\u5237\u65B0\u67E5\u770B\uFF1A{error}": "The operation completed. Refresh to view the result: {error}",
  "\u4EFB\u52A1": "Task",
  "\u6253\u5F00\u6267\u884C\u5BF9\u8BDD": "Open execution conversation",
  "\u4EA4\u4ED8\u56DE\u590D": "Delivery response",
  "\u4EFB\u52A1\u6210\u679C": "Task deliverables",
  "\u5C1A\u672A\u63D0\u4EA4\u6210\u679C\u3002": "No deliverables submitted yet.",
  "\u8FD9\u662F\u5386\u53F2\u6267\u884C\uFF0C\u5F53\u524D\u7248\u672C\u5DF2\u53D8\u5316\u3002": "This is a historical execution. The current version has changed.",
  "\u8BF7\u8FD4\u56DE\u8D1F\u8D23\u4EBA\u5BF9\u8BDD\u7684\u5DE5\u4F5C\u6D41\u8BE6\u60C5\u9A8C\u6536\u3002": "Review this delivery in the workflow details of the owner\u2019s conversation.",
  "\u8FD4\u56DE\u8D1F\u8D23\u4EBA\u5BF9\u8BDD": "Return to owner conversation",
  "\u9A8C\u6536\u610F\u89C1": "Review feedback",
  "\u9000\u56DE\u4FEE\u6539": "Return for changes",
  "\u6062\u590D\u6267\u884C": "Resume execution",
  "\u6682\u505C\u540E\u7EED\u6B65\u9AA4": "Pause subsequent steps",
  "\u9000\u56DE\u7B2C {number} \u6B65\u8FD4\u5DE5": "Return to step {number} for rework",
  "\u91CD\u8BD5\u5F53\u524D\u6B65\u9AA4": "Retry current step",
  "\u53D6\u6D88\u6D41\u7A0B": "Cancel workflow",
  "\u91CD\u65B0\u6267\u884C": "Run again",
  "\u53D6\u6D88\u4EFB\u52A1": "Cancel task",
  "\u8FD9\u6B21\u6267\u884C\u5DF2\u4E0D\u662F\u5F53\u524D\u5F85\u9A8C\u6536\u7248\u672C\uFF0C\u8BF7\u5237\u65B0\u540E\u67E5\u770B\u3002": "This execution is no longer the current version awaiting review. Refresh to view the latest version.",
  "\u8BF7\u586B\u5199\u9000\u56DE\u610F\u89C1\u3002": "Enter feedback before returning this delivery.",
  "\u9879\u76EE\u8D1F\u8D23\u4EBA": "Project owner",
  "\u901A\u7528\u5DE5\u4F5C\u6D41": "Reusable workflows",
  "\u65B0\u5EFA\u5DE5\u4F5C\u6D41": "New workflow",
  "\u5DE5\u4F5C\u6D41\u5C1A\u672A\u4FDD\u5B58\uFF0C\u786E\u5B9A\u653E\u5F03\u4FEE\u6539\uFF1F": "This workflow has unsaved changes. Discard them?",
  "\u6392\u5E8F\u672A\u786E\u8BA4\uFF0C\u8BF7\u5237\u65B0\u540E\u91CD\u8BD5\uFF1A{error}": "The order could not be confirmed. Refresh and try again: {error}",
  "\u4FDD\u5B58\u5DF2\u5B8C\u6210\uFF0C\u5237\u65B0\u5931\u8D25\u3002\u8BF7\u5237\u65B0\u6570\u636E\u67E5\u770B\u7ED3\u679C\uFF1A{error}": "Saved, but refreshing failed. Reload the data to view the result: {error}",
  "\u786E\u5B9A\u79FB\u9664\u8FD9\u4E2A\u901A\u7528\u5DE5\u4F5C\u6D41\uFF1F\u56E2\u961F\u5DF2\u5F15\u5165\u7684\u526F\u672C\u4F1A\u4FDD\u7559\u3002": "Remove this reusable workflow? Copies already adopted by teams will be retained.",
  "\u5C1A\u65E0\u901A\u7528\u5DE5\u4F5C\u6D41": "No reusable workflows yet",
  "\u65B0\u5EFA\u5DE5\u4F5C\u6D41\uFF0C\u6309\u987A\u5E8F\u6DFB\u52A0\u6B65\u9AA4\u3002": "Create a workflow and add its steps in order.",
  "\u5DE5\u4F5C\u6D41\u6700\u591A\u652F\u6301 50 \u4F4D\u8D1F\u8D23\u4EBA\uFF0C\u8BF7\u91CD\u65B0\u5F15\u5165\u56E2\u961F\u6574\u7406\u8D1F\u8D23\u4EBA\u3002": "A workflow supports up to 50 owners. Adopt the team again to update its owners.",
  "\u672A\u547D\u540D\u6210\u5458": "Unnamed member",
  "\u90E8\u5206\u8D1F\u8D23\u4EBA\u4E0D\u5728\u65B0\u56E2\u961F\u4E2D\uFF0C\u9700\u91CD\u65B0\u9009\u62E9\u3002\u786E\u5B9A\u66F4\u6362\u56E2\u961F\uFF1F": "Some owners are not in the new team and must be reassigned. Change the team?",
  "\u79FB\u52A8\u540E\u9000\u56DE\u76EE\u6807\u5C06\u4F4D\u4E8E\u5224\u65AD\u6B65\u9AA4\u4E4B\u540E\uFF0C\u8BF7\u5148\u8C03\u6574\u201C\u4E0D\u5408\u683C\u9000\u56DE\u5230\u201D\u3002": "Moving this step would place its return target after the decision step. Change \u201CReturn on rejection\u201D first.",
  "\u786E\u5B9A\u79FB\u9664\u6B65\u9AA4\u201C{name}\u201D\uFF1F{warning}": "Remove step \u201C{name}\u201D?{warning}",
  "\u5F15\u7528\u6B64\u6B65\u9AA4\u7684\u201C\u4E0D\u5408\u683C\u9000\u56DE\u5230\u201D\u5C06\u6539\u4E3A\u672C\u6B65\u9AA4\u8FD4\u5DE5\u3002": " Return targets referencing this step will change to reworking their own step.",
  "\u5BFC\u5165\u6587\u4EF6\u7F3A\u5C11\u5DE5\u4F5C\u6D41\u914D\u7F6E\u3002": "The imported file does not contain a workflow configuration.",
  "\u65B0\u5EFA\u901A\u7528\u5DE5\u4F5C\u6D41": "New reusable workflow",
  "\u5DE5\u4F5C\u6D41\u540D\u79F0": "Workflow name",
  "\u8F93\u5165\u5DE5\u4F5C\u6D41\u540D\u79F0": "Enter a workflow name",
  "\u5F15\u5165\u56E2\u961F": "Adopt team",
  "{name} \xB7 {count} \u4F4D\u6210\u5458 \xB7 \u56E2\u961F v{version}": "{name} \xB7 {count} members \xB7 Team v{version}",
  "\u9009\u62E9\u5DE5\u4F5C\u6D41\u56E2\u961F": "Select workflow team",
  "\u672A\u4FDD\u5B58": "Unsaved",
  "\u79FB\u9664\u5DE5\u4F5C\u6D41": "Remove workflow",
  "\u79FB\u9664": "Remove",
  "\u4FDD\u5B58\u5DE5\u4F5C\u6D41": "Save workflow",
  "\u4FDD\u5B58\u4E2D\u2026": "Saving\u2026",
  "\u4FDD\u5B58": "Save",
  "\u6B65\u9AA4 {number}": "Step {number}",
  "\u6B65\u9AA4\u540D\u79F0": "Step name",
  "\u8F93\u5165\u6B65\u9AA4\u540D\u79F0": "Enter a step name",
  "\u8D1F\u8D23\u4EBA": "Owner",
  "\u9009\u62E9\u8D1F\u8D23\u4EBA": "Select owner",
  "\u8BF7\u5148\u5F15\u5165\u56E2\u961F": "Adopt a team first",
  "\uFF08\u4E0A\u4E00\u7EA7\uFF1A{name}\uFF09": " (Manager: {name})",
  "\uFF08\u56E2\u961F\u8D1F\u8D23\u4EBA\uFF09": " (Team lead)",
  "\u4E0A\u79FB\u6B65\u9AA4 {number}": "Move step {number} up",
  "\u4E0A\u79FB": "Move up",
  "\u4E0B\u79FB\u6B65\u9AA4 {number}": "Move step {number} down",
  "\u4E0B\u79FB": "Move down",
  "\u79FB\u9664\u6B65\u9AA4 {number}": "Remove step {number}",
  "\u5408\u683C\u540E\uFF1A{action}": "On acceptance: {action}",
  "\u5B8C\u6210\u6D41\u7A0B": "Complete workflow",
  "\u8FDB\u5165\u4E0B\u4E00\u6B65": "Continue to the next step",
  "\u4E0D\u5408\u683C\u9000\u56DE\u5230": "Return on rejection",
  "\u672C\u6B65\u9AA4\u8FD4\u5DE5": "Rework this step",
  "\u7B2C {number} \u6B65 \xB7 {name}": "Step {number} \xB7 {name}",
  "\u672A\u547D\u540D\u6B65\u9AA4": "Unnamed step",
  "\u6DFB\u52A0\u6B65\u9AA4": "Add step",
  "\u5F85\u9009\u62E9\u8D1F\u8D23\u4EBA": "Owner not selected",
  "\u5DE5\u4F5C\u6D41\u7A0B\u56FE": "Workflow diagram",
  "\u6D41\u7A0B\u56FE": "Flowchart",
  "\u6D41\u7A0B\u56FE\u753B\u5E03": "Flowchart canvas",
  "\u4E0D\u5408\u683C \u2192 {number}": "Rejected \u2192 {number}"
};

// src/ui/locales/knowledge.ts
var knowledgeEn = {
  "\u6A21\u578B\u7528\u91CF": "Model usage",
  "\u672A\u62A5\u544A": "Not reported",
  "\u672A\u547D\u4E2D\u8F93\u5165": "Uncached input",
  "\u7F13\u5B58\u8BFB\u53D6": "Cache reads",
  "\u7F13\u5B58\u5199\u5165": "Cache writes",
  "\u6A21\u578B\u8F93\u51FA": "Model output",
  "\u603B\u91CF\uFF08\u670D\u52A1\u5546\u62A5\u544A\uFF09": "Total reported by provider",
  "\u6A21\u578B\u8C03\u7528\uFF1A{count}": "Model calls: {count}",
  "\u5DF2\u62A5\u544A\u8C03\u7528\uFF1A{count}": "Calls with usage reports: {count}",
  "\u4EC5\u90E8\u5206\u8C03\u7528\u62A5\u544A\u7528\u91CF\uFF0C\u5DF2\u77E5\u6570\u503C\u662F\u4E0B\u9650\u3002": "Only some calls reported usage; the known values are lower bounds.",
  "\u5355\u4F4D\u4E3A tokens\uFF1B\u6A21\u578B\u8F93\u51FA\u5DF2\u5305\u542B\u63A8\u7406\u7528\u91CF\u3002": "Values are in tokens; output already includes reasoning usage.",
  "\u77E5\u8BC6\u6574\u7406\u8C03\u7528\u8BB0\u5F55": "Knowledge synthesis calls",
  "\u77E5\u8BC6\u6574\u7406\u53E6\u884C\u4F7F\u7528\u6A21\u578B\uFF0C\u6B64\u5904\u4E0E\u4E1A\u52A1\u5BF9\u8BDD\u5206\u522B\u5C55\u793A\u3002": "Knowledge synthesis uses separate model calls, shown separately from business conversations.",
  "\u8BB0\u5F55\u53EF\u80FD\u4E0D\u5B8C\u6574\uFF0C\u672A\u62A5\u544A\u7528\u91CF\u4E0D\u4EE3\u8868\u96F6\u6D88\u8017\u3002": "Records may be incomplete; unreported usage does not mean zero consumption.",
  "\u5F53\u524D\u77E5\u8BC6\u7248\u672C v{version} \u7684\u5DF2\u6709\u8BB0\u5F55": "Existing accounting for knowledge version v{version}",
  "\u663E\u793A\u6700\u8FD1 {count} \u6B21\u6574\u7406\u8BB0\u5F55": "Showing the latest {count} synthesis records",
  "\u6A21\u578B\u8C03\u7528\u4E0E\u7528\u91CF\u672A\u62A5\u544A": "Model calls and usage were not reported",
  "\u5C1A\u65E0\u5DF2\u4FDD\u7559\u7684\u6574\u7406\u8C03\u7528\u8BB0\u5F55\u3002": "No persisted synthesis call records are available yet.",
  "\u77E5\u8BC6\u7248\u672C\u5DF2\u53D1\u5E03": "Knowledge version published",
  "\u77E5\u8BC6\u6574\u7406\u5931\u8D25": "Knowledge synthesis failed",
  "\u77E5\u8BC6\u6574\u7406\u5DF2\u53D6\u6D88": "Knowledge synthesis cancelled",
  "\u77E5\u8BC6\u6574\u7406\u5DF2\u88AB\u66F4\u65B0\u66FF\u4EE3": "Knowledge synthesis superseded",
  "\u65F6\u95F4\u672A\u62A5\u544A": "Time not reported",
  "\u8BA4\u77E5\u8BB0\u5FC6": "Cognitive memory",
  "\u8BA4\u77E5\u5206\u7C7B": "Knowledge categories",
  "\u4E13\u4E1A\u77E5\u8BC6": "Professional knowledge",
  "\u4EFB\u52A1\u6863\u6848": "Task records",
  "\u590D\u76D8\u7ECF\u9A8C": "Lessons learned",
  "\u5DE5\u4F5C\u7EA6\u675F": "Working constraints",
  "\u4E0A\u4F20\u8D44\u6599": "Upload materials",
  "\u5148\u4FDD\u5B58\u5458\u5DE5\uFF0C\u518D\u5EFA\u7ACB\u4E13\u5C5E\u77E5\u8BC6\u5E93": "Save this employee before creating a knowledge library",
  "\u5F53\u524D\u8FDE\u63A5\u5C1A\u672A\u63D0\u4F9B\u8D44\u6599\u6D4F\u89C8": "This connection does not support browsing materials",
  "\u8BA4\u77E5\u8BB0\u5FC6\u6682\u65F6\u65E0\u6CD5\u8BFB\u53D6\u3002": "Cognitive memory is temporarily unavailable.",
  "\u6B63\u5728\u8BFB\u53D6\u8BA4\u77E5\u8BB0\u5FC6\u2026": "Loading cognitive memory\u2026",
  "\u8FD4\u56DE\u6587\u7AE0": "Back to article",
  "\u8FD4\u56DE\u56FE\u8C31": "Back to graph",
  "\u4E3B\u9898\u77E5\u8BC6\u9605\u8BFB": "Knowledge article reader",
  "\u8D44\u6599\u4F9D\u636E": "Source evidence",
  "\u5F71\u5B50\u5458\u5DE5\u8D44\u6599\u7BA1\u7406\uFF1AA \u539F\u59CB\u8D44\u6599 > B \u77E5\u8BC6\u91CD\u7EC4 > C \u6982\u5FF5\u7EFC\u8FF0": "Knowledge management: A Original materials > B Knowledge synthesis > C Concept overview",
  "\u4E13\u4E1A\u8D44\u6599": "Professional materials",
  "\u5173\u95ED\u4E13\u4E1A\u8D44\u6599": "Close professional materials",
  "\u6B63\u5728\u5904\u7406\u2026": "Processing\u2026",
  "\u5237\u65B0\u4E13\u4E1A\u8D44\u6599": "Refresh professional materials",
  "\u5237\u65B0": "Refresh",
  "\u91CD\u65B0\u6574\u7406": "Rebuild",
  "\u589E\u52A0\u4E13\u4E1A\u8D44\u6599": "Add professional materials",
  "\u4E0A\u4F20\u65B0\u7684\u539F\u59CB\u8D44\u6599": "Upload new original materials",
  "\u4E0A\u4F20\u4E13\u4E1A\u8D44\u6599": "Upload professional materials",
  "\u8FD4\u56DE\u8D44\u6599\u5217\u8868": "Back to materials",
  "\u67E5\u770B": "View",
  "\u4ECE\u5F53\u524D\u8D44\u6599\u5E93\u79FB\u9664\uFF0C\u5386\u53F2\u5F15\u7528\u4FDD\u7559": "Remove from this library; retain historical citations",
  "\u6682\u65E0\u4E13\u4E1A\u8D44\u6599": "No professional materials yet",
  "\u81EA\u52A8\u5F52\u6863": "Auto archive",
  "\u6B63\u5728\u4FDD\u5B58\u2026": "Saving\u2026",
  "\u539F\u59CB\u8D44\u6599\u9605\u8BFB": "Original material reader",
  "\u8D44\u6599\u5E93\u5DF2\u505C\u7528": "Library disabled",
  "\u7B49\u5F85\u6295\u5582\u8D44\u6599": "Waiting for materials",
  "\u7B49\u5F85\u6574\u7406": "Waiting for synthesis",
  "\u6B63\u5728\u6574\u7406": "Synthesizing",
  "\u5DF2\u6574\u7406": "Synthesized",
  "\u8D44\u6599\u5DF2\u66F4\u65B0 \xB7 \u5F85\u6574\u7406": "Materials updated \xB7 Awaiting synthesis",
  "\u6574\u7406\u5931\u8D25": "Synthesis failed",
  "\u8D44\u6599\u64CD\u4F5C\u5931\u8D25": "Material operation failed",
  "\u91CD\u8BD5": "Retry",
  "\u5DF2\u8BF7\u6C42\u91CD\u65B0\u6574\u7406\u3002": "Rebuild requested.",
  "\u5DF2\u79FB\u9664\u3002": "Removed.",
  "\u5F53\u524D\u8FDE\u63A5\u5C1A\u4E0D\u652F\u6301\u4FDD\u5B58\u81EA\u52A8\u5F52\u6863\u8BBE\u7F6E": "This connection cannot save auto archive settings",
  "\u5F52\u6863\u8BBE\u7F6E\u672A\u4FDD\u5B58\uFF0C\u8BF7\u5237\u65B0\u540E\u91CD\u8BD5\u3002": "Archive settings were not saved. Refresh and try again.",
  "\u6B63\u5728\u6574\u7406\u6982\u5FF5\u56FE\u8C31\u2026": "Building the concept graph\u2026",
  "\u56FE\u8C31\u6574\u7406\u5931\u8D25": "Graph synthesis failed",
  "\u6682\u65E0\u53EF\u5C55\u793A\u6982\u5FF5": "No concepts to display",
  "\u6982\u5FF5\u56FE\u8C31\u5F85\u6574\u7406": "Concept graph awaiting synthesis",
  "\u6A21\u578B\u63A8\u65AD": "Model inference",
  "\u5173\u8054\u6587\u7AE0": "Related articles",
  "\u6765\u6E90\u4F9D\u636E": "Source evidence",
  "\u5F15\u7528\u8D44\u6599\u4E0D\u53EF\u7528": "Cited material unavailable",
  "\u77E5\u8BC6\u6587\u7AE0\u76EE\u5F55": "Knowledge article directory",
  "\u77E5\u8BC6\u6587\u7AE0": "Knowledge articles",
  "\u5173\u95ED\u56FE\u8C31\u8BE6\u60C5": "Close graph details",
  "\u6982\u5FF5\u77E5\u8BC6\u56FE\u8C31": "Concept knowledge graph",
  "\u77E5\u8BC6\u56FE\u8C31": "Knowledge graph",
  "\u6253\u5F00\u77E5\u8BC6\u6587\u7AE0": "Open knowledge articles",
  "\u6587\u7AE0": "Articles",
  "\u641C\u7D22\u6982\u5FF5": "Search concepts",
  "\u5B9A\u4F4D\u6982\u5FF5": "Locate concept",
  "\u56FE\u8C31\u89C6\u56FE": "Graph view",
  "\u653E\u5927\u56FE\u8C31": "Zoom in graph",
  "\u653E\u5927": "Zoom in",
  "\u7F29\u5C0F\u56FE\u8C31": "Zoom out graph",
  "\u7F29\u5C0F": "Zoom out",
  "\u9002\u914D\u56FE\u8C31": "Fit graph",
  "\u9002\u914D\u89C6\u56FE": "Fit view",
  "\u91CD\u65B0\u6574\u7406\u56FE\u8C31": "Rebuild graph",
  "\u6574\u7406\u5931\u8D25\uFF0C\u70B9\u51FB\u91CD\u8BD5": "Synthesis failed; click to retry",
  "\u6574\u7406\u4E2D\u2026": "Synthesizing\u2026",
  "\u672A\u627E\u5230\u6982\u5FF5": "No concepts found",
  "\u6982\u5FF5\u56FE\u8C31\u753B\u5E03": "Concept graph canvas",
  "\u6982\u5FF5\u8BE6\u60C5": "Concept details",
  "\u5173\u7CFB\u8BE6\u60C5": "Relationship details",
  "\u77E5\u8BC6\u56FE\u8C31\u6682\u4E0D\u53EF\u7528": "Knowledge graph temporarily unavailable",
  "\u6B63\u5728\u8BFB\u53D6\u77E5\u8BC6\u56FE\u8C31\u2026": "Loading knowledge graph\u2026",
  "Wiki\u77E5\u8BC6\u56FE\u8C31": "Wiki knowledge graph",
  "\u539F\u59CB\u8D44\u6599\u6682\u4E0D\u53EF\u7528": "Original material temporarily unavailable",
  "\u5DF2\u589E\u52A0 {count} \u4EFD\u8D44\u6599\u3002": "Added {count} materials.",
  "\u65E0\u6CD5\u8BFB\u53D6 {name}": "Cannot read {name}",
  "\u67E5\u770B {name}": "View {name}",
  "\u5220\u9664 {name}": "Remove {name}",
  "{label}\u81EA\u52A8\u5F52\u6863": "Auto archive {label}",
  "\u539F\u59CB\u8D44\u6599 \xB7 v{version}": "Original material \xB7 v{version}",
  "\u5F15\u7528\u539F\u6587 \xB7 \u7B2C {start}\u2013{end} \u884C": "Original excerpt \xB7 Lines {start}\u2013{end}",
  "v{version} \xB7 {start}\u2013{end} \u884C": "v{version} \xB7 Lines {start}\u2013{end}",
  "\u9605\u8BFB\u77E5\u8BC6 {name}": "Read knowledge: {name}",
  "\u67E5\u770B\u8D44\u6599 {name} \u7B2C {start} \u81F3 {end} \u884C": "View material {name}, lines {start}\u2013{end}",
  "\u7B2C {start}\u2013{end} \u884C \xB7 v{version}": "Lines {start}\u2013{end} \xB7 v{version}",
  "\u67E5\u770B\u5173\u7CFB {name}": "View relationship: {name}",
  "\u67E5\u770B\u6982\u5FF5 {name}": "View concept: {name}",
  "\u8BF7\u9009\u62E9\u81F3\u5C11\u4E00\u4EFD\u539F\u59CB\u6587\u6863\u3002": "Select at least one original document.",
  "{name} \u7684\u683C\u5F0F\u6682\u4E0D\u652F\u6301\u3002\u8BF7\u4E0A\u4F20 {extensions}\u3002": "The format of {name} is not supported. Upload {extensions}.",
  "{name} \u8D85\u8FC7\u5355\u4EFD\u6587\u4EF6 {limit} \u7684\u9650\u5236\u3002": "{name} exceeds the per-file limit of {limit}.",
  "{name} \u662F\u7A7A\u6587\u4EF6\u3002": "{name} is empty.",
  "\u672C\u6B21\u4E0A\u4F20\u603B\u5927\u5C0F\u8D85\u8FC7 {limit}\u3002": "The total upload exceeds {limit}."
};

// src/ui/locales/errors.ts
var errorsEn = {
  "\u6B64\u5BF9\u8BDD\u4ECD\u5728\u5176\u4ED6\u76EE\u5F55\uFF0C\u8BF7\u5728\u5F53\u524D\u4E3B\u76EE\u5F55\u65B0\u5EFA\u5BF9\u8BDD\u6216\u6062\u590D\u539F\u4E3B\u76EE\u5F55": "This conversation is in another directory. Start a new one in the current main directory or restore the original main directory.",
  "\u5DE5\u4F5C\u533A\u4E3B\u76EE\u5F55\u4E0D\u53EF\u7528\uFF0C\u8BF7\u68C0\u67E5 DSH \u9879\u76EE\u8BBE\u7F6E": "The main directory is unavailable. Check the project settings in DSH.",
  "\u9879\u76EE\u5DE5\u4F5C\u533A\u5DF2\u7ECF\u79FB\u9664\uFF0C\u8BF7\u91CD\u65B0\u9009\u62E9\u9879\u76EE": "The workspace was removed. Select a project again.",
  "\u5DE5\u4F5C\u533A\u4E3B\u76EE\u5F55\u5DF2\u66F4\u6539\uFF0C\u8BF7\u68C0\u67E5\u539F\u76EE\u5F55\u7684\u4EA4\u4ED8\u7269\u5E76\u91CD\u65B0\u63D0\u4EA4\u4EFB\u52A1": "The main directory changed. Check deliverables in the original directory before resubmitting the task.",
  "\u4EFB\u52A1\u5DF2\u7ED3\u675F\uFF0C\u8BF7\u91CD\u65B0\u63D0\u4EA4\u4EFB\u52A1": "This task has ended. Submit it again.",
  "Chat \u5DE5\u4F5C\u533A\u4E0D\u63D0\u4F9B\u5DE5\u4F5C\u6D41\u670D\u52A1\uFF0C\u8BF7\u901A\u8FC7 @ \u8C03\u7528\u72EC\u7ACB\u5458\u5DE5": "Workflows are unavailable in Chat. Use @ to call an independent employee.",
  "Chat \u5DE5\u4F5C\u533A\u4E0D\u63D0\u4F9B\u5DE5\u4F5C\u6D41\u670D\u52A1": "Workflows are unavailable in Chat.",
  "Chat \u53EA\u8C03\u7528\u72EC\u7ACB\u5458\u5DE5\uFF0C\u8BF7\u4ECE\u81EA\u7531\u804C\u4E1A\u4EBA\u5E93\u9009\u62E9": "Chat supports independent employees. Choose a role from the freelancer library.",
  "\u53EA\u6709 Chat \u5BF9\u8BDD\u53EF\u76F4\u63A5 @ \u81EA\u7531\u804C\u4E1A\u4EBA": "Only Chat conversations can call a freelancer directly with @.",
  "\u8BF7\u9009\u62E9\u4E00\u4E2A\u5458\u5DE5\u5B9E\u4F8B\u6216\u81EA\u7531\u804C\u4E1A\u4EBA": "Choose either an employee instance or a freelancer.",
  "\u8BF7\u5148\u5B8C\u5584\u5E76\u542F\u7528\u81EA\u7531\u804C\u4E1A\u4EBA": "Complete and enable the freelancer first.",
  "\u8BE5\u72EC\u7ACB\u5458\u5DE5\u5DF2\u6682\u505C\uFF0C\u8BF7\u5148\u542F\u7528": "This independent employee is paused. Enable it first.",
  "\u6765\u6E90\u5BF9\u8BDD\u4E0D\u5C5E\u4E8E\u5F53\u524D\u9879\u76EE": "The source conversation does not belong to this project.",
  "\u4EA4\u4ED8\u7248\u672C\u5DF2\u66F4\u65B0\uFF0C\u8BF7\u5237\u65B0\u8BB0\u5F55\u540E\u91CD\u65B0\u67E5\u770B": "The delivery version has changed. Refresh its history and open it again.",
  "\u8BFB\u53D6\u4EA4\u4ED8\u7248\u672C\u5FC5\u987B\u63D0\u4F9B\u4EA4\u4ED8 ID \u548C\u6709\u6548\u7248\u672C": "Reading a delivery version requires its ID and a valid version.",
  "\u8BF7\u6C42\u5931\u8D25 ({status})": "Request failed ({status})",
  "\u8BF7\u5148\u4E3A\u5DE5\u4F5C\u6D41\u5F15\u5165\u56E2\u961F\u5E76\u8BBE\u7F6E\u6B65\u9AA4\u8D1F\u8D23\u4EBA": "Import a team and assign step owners before using this workflow.",
  "\u5DE5\u4F5C\u6D41\u6CA1\u6709\u6B65\u9AA4": "This workflow has no steps.",
  "\u5DE5\u4F5C\u6D41\u542B\u5DF2\u79FB\u9664\u7684\u81EA\u7531\u804C\u4E1A\u4EBA": "This workflow references a removed freelancer.",
  "\u8BF7\u5148\u5B8C\u5584\u201C{name}\u201D\u7684\u5C97\u4F4D\u804C\u8D23": "Complete the responsibilities for \u201C{name}\u201D first.",
  "\u9879\u76EE\u5DE5\u4F5C\u6D41\u526F\u672C\u5DF2\u4E0D\u5B58\u5728\uFF0C\u8BF7\u68C0\u67E5\u9879\u76EE\u914D\u7F6E": "The project workflow copy no longer exists. Check the project configuration.",
  "\u8BE5\u8BB0\u5F55\u5DF2\u66F4\u65B0\uFF0C\u8BF7\u5237\u65B0\u540E\u91CD\u65B0\u7F16\u8F91": "This record has changed. Refresh before editing again.",
  "\u5DE5\u4F5C\u533A\u914D\u7F6E\u5DF2\u66F4\u65B0\uFF0C\u8BF7\u5237\u65B0\u540E\u91CD\u8BD5": "The workspace configuration has changed. Refresh and try again.",
  "\u5176\u4ED6\u5B9E\u4F8B\u5DF2\u5199\u5165\u914D\u7F6E\uFF0C\u8BF7\u91CD\u65B0\u8F7D\u5165\u540E\u91CD\u8BD5": "Another instance updated the configuration. Reload and try again.",
  "\u6570\u5B57\u5458\u5DE5\u5B58\u50A8\u6B63\u7531\u53E6\u4E00\u5B9E\u4F8B\u5199\u5165\uFF1B\u8BF7\u7A0D\u540E\u91CD\u8BD5\u3002\u82E5\u8FDB\u7A0B\u610F\u5916\u9000\u51FA\uFF0C\u8BF7\u786E\u8BA4\u6CA1\u6709\u5176\u4ED6\u5199\u5165\u8FDB\u7A0B\u540E\u6E05\u7406 .lock \u6587\u4EF6\u3002": "Another instance is writing employee data. Try again shortly. If a process crashed, verify that no other writer is running before removing the .lock file.",
  "\u5458\u5DE5\u6A21\u677F\u4E0D\u5B58\u5728\u6216\u5DF2\u88AB\u5220\u9664\uFF0C\u8BF7\u5237\u65B0\u540E\u91CD\u65B0\u9009\u62E9": "This employee template no longer exists. Refresh and select another employee.",
  "\u56E2\u961F\u6210\u5458\u4E0D\u5B58\u5728\u6216\u5DF2\u88AB\u79FB\u9664\uFF0C\u8BF7\u5237\u65B0\u540E\u91CD\u65B0\u9009\u62E9": "This team member no longer exists. Refresh and select another member.",
  "\u56E2\u961F\u6210\u5458\u7684\u5C97\u4F4D\u6A21\u677F\u5DF2\u53D8\u66F4\uFF0C\u8BF7\u5237\u65B0\u540E\u91CD\u65B0\u9009\u62E9": "This member\u2019s role template has changed. Refresh and select it again.",
  "\u4E0D\u80FD\u6539\u53D8\u5F53\u524D\u56E2\u961F\u6210\u5458\u7684\u6807\u8BC6\uFF0C\u8BF7\u5237\u65B0\u540E\u91CD\u65B0\u9009\u62E9": "The current team member\u2019s ID cannot be changed. Refresh and select the member again.",
  "\u76EE\u6807\u56E2\u4E2D\u5DF2\u5B58\u5728\u540C\u4E00\u6210\u5458\u6807\u8BC6\uFF0C\u8BF7\u91CD\u65B0\u6DFB\u52A0\u5458\u5DE5": "The target team already contains this member ID. Add the employee again.",
  "\u56E2\u961F\u4E0D\u5B58\u5728\u6216\u5DF2\u88AB\u5220\u9664\uFF0C\u8BF7\u5237\u65B0\u540E\u91CD\u65B0\u9009\u62E9": "This team no longer exists. Refresh and select another team.",
  "\u5DE5\u4F5C\u6D41\u6A21\u677F\u4E0D\u5B58\u5728\uFF0C\u8BF7\u5237\u65B0\u540E\u91CD\u8BD5": "This workflow template no longer exists. Refresh and try again.",
  "\u9879\u76EE\u56E2\u961F\u5DF2\u66F4\u65B0\uFF0C\u8BF7\u5237\u65B0\u540E\u91CD\u8BD5": "The project team has changed. Refresh and try again.",
  "\u201C{name}\u201D\u6A21\u677F\u5DF2\u66F4\u65B0\uFF0C\u8BF7\u91CD\u65B0\u9009\u62E9\u6700\u65B0\u7248\u672C\u540E\u521B\u5EFA\u9879\u76EE\u5B9E\u4F8B": "The \u201C{name}\u201D template has changed. Select its latest version before creating a project instance.",
  "\u5F53\u524D\u914D\u7F6E\u5DF2\u66F4\u65B0\uFF0C\u8BF7\u5237\u65B0\u540E\u91CD\u65B0\u5BFC\u5165\u6216\u7F16\u8F91": "The current configuration has changed. Refresh before importing or editing.",
  "\u5F53\u524D\u914D\u7F6E\u4E0D\u5B58\u5728\u6216\u5DF2\u88AB\u5220\u9664": "The current configuration no longer exists.",
  "\u4F9D\u8D56\u914D\u7F6E\u5DF2\u53D8\u5316\u6216\u6807\u8BC6\u51B2\u7A81\uFF0C\u8BF7\u91CD\u65B0\u8F7D\u5165\u540E\u4FDD\u5B58": "A dependency changed or an ID conflicts. Reload before saving.",
  "\u6B64\u5BFC\u5165\u8BF7\u6C42\u5DF2\u7ECF\u7528\u4E8E\u53E6\u4E00\u6587\u6863\u6216\u76EE\u6807\u9879\u76EE": "This import request was already used for another document or project.",
  "\u5DE5\u4F5C\u6D41\u5DF2\u66F4\u65B0\uFF0C\u8BF7\u5237\u65B0\u540E\u91CD\u65B0\u9009\u62E9": "The workflow has changed. Refresh and select it again.",
  "\u5DE5\u4F5C\u6D41\u8FDB\u5EA6\u5DF2\u66F4\u65B0\uFF0C\u8BF7\u5237\u65B0\u540E\u91CD\u8BD5": "Workflow progress has changed. Refresh and try again.",
  "\u6B64\u5DE5\u4F5C\u6D41\u7684\u9879\u76EE\u56E2\u961F\u5DF2\u505C\u7528": "The project team for this workflow is inactive.",
  "\u5F53\u524D\u6B65\u9AA4\u8D1F\u8D23\u4EBA\u5DF2\u6682\u505C": "The current step owner is paused.",
  "\u5DE5\u4F5C\u6D41\u4E0D\u53EF\u7528": "This workflow is unavailable.",
  "\u201C{name}\u201D\u5DF2\u66F4\u65B0\uFF0C\u8BF7\u5237\u65B0\u540E\u91CD\u65B0\u9009\u62E9\u5DE5\u4F5C\u6D41": "\u201C{name}\u201D has changed. Refresh and select the workflow again.",
  "\u5DE5\u4F5C\u533A\u5DF2\u66F4\u65B0\uFF0C\u8BF7\u5237\u65B0\u540E\u518D\u9A8C\u6536": "The workspace has changed. Refresh before reviewing.",
  "\u5DE5\u4F5C\u6D41\u8FDB\u5EA6\u5DF2\u66F4\u65B0\uFF0C\u8BF7\u5237\u65B0\u540E\u518D\u9A8C\u6536": "Workflow progress has changed. Refresh before reviewing.",
  "\u4EA4\u4ED8\u5DF2\u66F4\u65B0\uFF0C\u8BF7\u5237\u65B0\u540E\u518D\u9A8C\u6536": "The delivery has changed. Refresh before reviewing.",
  "\u8BF7\u5148\u5728\u6B64\u5BF9\u8BDD\u9009\u62E9\u201C{workflow}\u201D\u5DE5\u4F5C\u6D41\uFF0C\u518D\u5207\u6362\u5230\u201C{step}\u201D\u6B65\u9AA4\u67E5\u770B\u6216\u9A8C\u6536\u8FD9\u6761\u4EA4\u4ED8": "Select the \u201C{workflow}\u201D workflow in this conversation, then select the \u201C{step}\u201D step to view or review this delivery.",
  "\u6B64\u5DE5\u4F5C\u6D41\u5DF2\u5B8C\u6210\uFF0C\u8BF7\u9009\u62E9\u9700\u8981\u7EE7\u7EED\u7684\u6B65\u9AA4\u6216\u5C06\u5DE5\u4F5C\u6D41\u8BBE\u4E3A\u201C\u65E0\u201D": "This workflow is complete. Select a step to continue or set the workflow to \u201CNone\u201D.",
  "\u9879\u76EE\u6587\u4EF6\u5939\u5DF2\u88AB\u79FB\u9664": "The project folder has been removed.",
  "\u5BF9\u8BDD\u4E0D\u5C5E\u4E8E\u5F53\u524D\u9879\u76EE": "This conversation does not belong to the current project.",
  "\u5BF9\u8BDD\u7684\u9879\u76EE\u5F52\u5C5E\u4E0D\u552F\u4E00\uFF0C\u8BF7\u5148\u68C0\u67E5\u539F\u751F\u5DE5\u4F5C\u533A": "This conversation belongs to multiple projects. Check the native workspace first.",
  "\u4EA4\u4ED8\u8BB0\u5F55\u4E0D\u80FD\u5207\u6362\u5BF9\u8BDD\u5DE5\u4F5C\u6D41\uFF0C\u8BF7\u8FD4\u56DE\u9879\u76EE\u5BF9\u8BDD": "A delivery record cannot switch workflows. Return to the project conversation.",
  "\u5F53\u524D\u5BF9\u8BDD\u6B63\u5728\u6267\u884C\u6216\u6709\u5F85\u5904\u7406\u6D88\u606F\uFF0C\u8BF7\u7B49\u5F85\u672C\u8F6E\u7ED3\u675F\u518D\u5207\u6362\u5DE5\u4F5C\u6D41\u6216\u6B65\u9AA4": "This conversation is running or has pending messages. Wait for the current turn to finish before switching workflows or steps.",
  "\u8BF7\u5728\u539F\u751F\u9879\u76EE\u5BF9\u8BDD\u7684\u5DE5\u4F5C\u6D41\u8BE6\u60C5\u4E2D\u9A8C\u6536\u6216\u53D6\u6D88\u6B64\u4EA4\u4ED8": "Review or cancel this delivery from the workflow details in its native project conversation.",
  "\u8BF7\u5728\u9879\u76EE\u5DE5\u4F5C\u6D41\u4E2D\u9A8C\u6536\u6216\u53D6\u6D88\u6B64\u6B65\u9AA4": "Review or cancel this step in its project workflow.",
  "\u8BF7\u5728\u6B64\u4EFB\u52A1\u7684\u4EA4\u4ED8\u9A8C\u6536\u5165\u53E3\u5904\u7406": "Use this task\u2019s delivery review entry.",
  "\u8BE5\u9879\u76EE\u6587\u4EF6\u5939\u5DF2\u88AB\u79FB\u9664\uFF0C\u8BF7\u4ECE\u5F53\u524D\u9879\u76EE\u83DC\u5355\u91CD\u65B0\u8FDB\u5165": "This project folder has been removed. Reopen it from the current project menu.",
  "\u8BE5\u9879\u76EE\u6587\u4EF6\u5939\u5C1A\u672A\u6CE8\u518C\u6216\u5DF2\u88AB\u79FB\u9664\uFF0C\u8BF7\u4ECE\u5F53\u524D\u9879\u76EE\u83DC\u5355\u91CD\u65B0\u8FDB\u5165": "This project folder is not registered or has been removed. Reopen it from the current project menu.",
  "\u7528\u6237\u5165\u53E3\u4E0D\u80FD\u6307\u5B9A\u7236\u5DE5\u4F5C\u5355": "A user request cannot specify a parent work order.",
  "\u8BF7\u6C42\u5FC5\u987B\u662F JSON \u5BF9\u8C61": "The request must be a JSON object.",
  "\u4E0D\u5141\u8BB8\u7684\u8BF7\u6C42\u4E3B\u673A": "This request host is not allowed.",
  "\u53EA\u5141\u8BB8\u540C\u6E90\u8BF7\u6C42": "Only same-origin requests are allowed.",
  "\u5199\u64CD\u4F5C\u5FC5\u987B\u643A\u5E26\u540C\u6E90 Origin": "Write requests require a same-origin Origin header.",
  "\u4E0D\u5141\u8BB8\u8DE8\u7AD9\u8BF7\u6C42": "Cross-site requests are not allowed.",
  "\u53EA\u63A5\u53D7 application/json": "Only application/json is accepted.",
  "\u8BF7\u6C42\u8D85\u8FC7\u5927\u5C0F\u9650\u5236": "The request exceeds the size limit.",
  "\u672A\u77E5\u64CD\u4F5C\uFF1A{action}": "Unknown action: {action}",
  "\u65E0\u6CD5\u8BFB\u53D6 DSH \u6A21\u578B\u76EE\u5F55\uFF0C\u8BF7\u91CD\u8BD5\u6216\u68C0\u67E5 DSH \u6A21\u578B\u8BBE\u7F6E": "Unable to read the DSH model catalog. Try again or check the DSH model settings.",
  "\u65E0\u6CD5\u8BFB\u53D6 DSH \u80FD\u529B\u76EE\u5F55\uFF0C\u8BF7\u68C0\u67E5\u5B98\u65B9\u6280\u80FD\u4E0E\u5DE5\u5177\u670D\u52A1\u540E\u91CD\u8BD5\u3002": "Unable to read the DSH capability catalog. Check the native skill and tool services, then try again.",
  "\u8BF7\u5148\u5B8C\u6210\u5458\u5DE5\u6A21\u578B\u914D\u7F6E": "Configure this employee\u2019s model first.",
  "\u8BF7\u5148\u5728 DSH \u4E2D\u914D\u7F6E\u9ED8\u8BA4\u6A21\u578B\uFF0C\u6216\u4E3A\u8BE5\u5458\u5DE5\u9009\u62E9\u6A21\u578B": "Configure a default model in DSH or select a model for this employee.",
  "\u8BE5\u5458\u5DE5\u914D\u7F6E\u7684\u6A21\u578B\u5F53\u524D\u4E0D\u53EF\u7528\uFF0C\u8BF7\u68C0\u67E5\u6A21\u578B\u914D\u7F6E": "This employee\u2019s model is unavailable. Check the model configuration.",
  "\u8BE5\u5458\u5DE5\u914D\u7F6E\u7684\u601D\u8003\u5F3A\u5EA6\u5F53\u524D\u4E0D\u53EF\u7528\uFF0C\u8BF7\u68C0\u67E5\u6A21\u578B\u914D\u7F6E": "This employee\u2019s reasoning effort is unavailable. Check the model configuration.",
  "AI \u667A\u586B\u8FD4\u56DE\u5185\u5BB9\u683C\u5F0F\u65E0\u6548": "AI autofill returned an invalid response.",
  "AI \u667A\u586B\u670D\u52A1\u5DF2\u505C\u6B62\uFF0C\u8BF7\u5237\u65B0\u540E\u91CD\u8BD5": "AI autofill has stopped. Refresh and try again.",
  "AI \u667A\u586B\u5DF2\u53D6\u6D88": "AI autofill was cancelled.",
  "\u6B63\u5728\u751F\u6210\u5C97\u4F4D\u914D\u7F6E\uFF0C\u8BF7\u7A0D\u540E\u91CD\u8BD5": "Role configuration is being generated. Try again shortly.",
  "AI \u667A\u586B\u4E0D\u80FD\u8C03\u7528\u5DE5\u5177\uFF0C\u8BF7\u91CD\u8BD5": "AI autofill cannot call tools. Try again.",
  "AI \u667A\u586B\u8FD4\u56DE\u5185\u5BB9\u8FC7\u957F\uFF0C\u8BF7\u91CD\u8BD5": "The AI autofill response is too long. Try again.",
  "AI \u667A\u586B\u6A21\u578B\u8BF7\u6C42\u5931\u8D25\uFF0C\u8BF7\u91CD\u8BD5\u6216\u68C0\u67E5\u6A21\u578B\u914D\u7F6E": "The AI autofill model request failed. Try again or check the model configuration.",
  "AI \u667A\u586B\u672A\u5B8C\u6574\u7ED3\u675F\uFF0C\u8BF7\u91CD\u8BD5": "AI autofill did not finish. Try again.",
  "AI \u667A\u586B\u672A\u8FD4\u56DE\u5B8C\u6574\u7ED3\u679C\uFF0C\u8BF7\u91CD\u8BD5": "AI autofill returned an incomplete result. Try again.",
  "AI \u667A\u586B\u8FD4\u56DE\u683C\u5F0F\u65E0\u6548\uFF0C\u8BF7\u91CD\u8BD5": "AI autofill returned an invalid format. Try again.",
  "AI \u667A\u586B\u8D85\u65F6\uFF0C\u8BF7\u91CD\u8BD5": "AI autofill timed out. Try again.",
  "AI \u667A\u586B\u8BF7\u6C42\u5931\u8D25": "AI autofill failed.",
  "\u5458\u5DE5\u6A21\u578B\u914D\u7F6E\u683C\u5F0F\u65E0\u6548": "The employee model configuration is invalid.",
  "\u5458\u5DE5\u6A21\u578B\u914D\u7F6E\u5185\u5BB9\u4E3A\u7A7A\u3001\u8FC7\u957F\u6216\u683C\u5F0F\u65E0\u6548": "The employee model configuration is empty, too long or invalid.",
  "\u77E5\u8BC6\u94FE\u63A5\u65E0\u6548": "This knowledge link is invalid.",
  "\u77E5\u8BC6\u5E93\u76EE\u6807\u65E0\u6548": "This knowledge library target is invalid.",
  "\u5458\u5DE5\u6A21\u677F\u4E0D\u5B58\u5728": "This employee template no longer exists.",
  "\u8BF7\u9009\u62E9\u6B64\u5458\u5DE5\u6240\u5C5E\u7684\u56E2\u961F\u77E5\u8BC6\u5E93": "Select the knowledge library of this employee\u2019s team.",
  "\u77E5\u8BC6\u5E93\u76EE\u6807\u4E0D\u5B58\u5728": "This knowledge library no longer exists.",
  "\u8BE5\u5458\u5DE5\u4E0D\u5C5E\u4E8E\u6B64\u9879\u76EE": "This employee does not belong to this project.",
  "\u5458\u5DE5\u4E0D\u5C5E\u4E8E\u6307\u5B9A\u56E2\u961F": "This employee does not belong to the selected team.",
  "\u6B64\u5458\u5DE5\u5C1A\u672A\u52A0\u5165\u56E2\u961F\uFF0C\u6CA1\u6709\u56E2\u961F\u5171\u4EAB\u77E5\u8BC6\u5E93": "This employee has no team and no shared team knowledge library.",
  "\u8D44\u6599\u5E93\u5DF2\u5173\u95ED\uFF0C\u4E0D\u80FD\u4FEE\u6539\u81EA\u52A8\u5F52\u6863\u8BBE\u7F6E": "The knowledge library is disabled. Automatic archiving settings cannot be changed.",
  "\u8D44\u6599\u5E93\u72B6\u6001\u5DF2\u53D8\u5316\uFF0C\u53D6\u6D88\u81EA\u52A8\u5F52\u6863\u8BBE\u7F6E": "The knowledge library state changed. The archiving change was cancelled.",
  "\u8D44\u6599\u5E93\u5DF2\u5173\u95ED\uFF0C\u672A\u4FEE\u6539\u81EA\u52A8\u5F52\u6863\u8BBE\u7F6E": "The knowledge library is disabled. Automatic archiving settings were not changed.",
  "\u5171\u4EAB Wiki \u5F15\u64CE\u672A\u5C31\u7EEA": "The shared Wiki engine is not ready.",
  "\u8D44\u6599\u5DF2\u66F4\u65B0\uFF0C\u8BF7\u5237\u65B0\u77E5\u8BC6\u56FE\u8C31": "The sources have changed. Refresh the knowledge graph.",
  "\u8BF7\u9009\u62E9\u81F3\u5C11\u4E00\u4EFD\u8D44\u6599": "Select at least one source document.",
  "\u6295\u5582\u8BF7\u6C42\u65E0\u6548": "The upload request is invalid.",
  "\u8D44\u6599\u7BA1\u7406\u5458\u5DF2\u5173\u95ED\uFF0C\u6B64\u77E5\u8BC6\u5E93\u505C\u6B62\u957F\u671F\u8BFB\u53D6\u548C\u5199\u5165": "The librarian is disabled. Long-term reads and writes for this knowledge library are paused.",
  "\u8D44\u6599\u7BA1\u7406\u5458\u5DF2\u5173\u95ED\uFF0C\u53D6\u6D88\u6295\u5582": "The librarian is disabled. The upload was cancelled.",
  "\u8D44\u6599\u7BA1\u7406\u5458\u5DF2\u5173\u95ED\uFF0C\u53D6\u6D88\u79FB\u9664": "The librarian is disabled. Removal was cancelled.",
  "\u8D44\u6599\u7BA1\u7406\u5458\u5DF2\u5173\u95ED\uFF0C\u77E5\u8BC6\u5E93\u6682\u4E0D\u53EF\u8BFB": "The librarian is disabled. The knowledge library is unavailable.",
  "\u8D44\u6599 ID \u65E0\u6548": "The source document ID is invalid.",
  "\u8D44\u6599\u7248\u672C\u65E0\u6548": "The source document version is invalid.",
  "\u5458\u5DE5\u7248\u672C\u65E0\u6548": "The employee version is invalid.",
  "\u8D44\u6599\u4E0D\u5B58\u5728\u6216\u5DF2\u79FB\u9664\uFF0C\u8BF7\u5237\u65B0\u5217\u8868": "This source document no longer exists. Refresh the list.",
  "\u8D44\u6599\u5DF2\u66F4\u65B0\uFF0C\u8BF7\u5237\u65B0\u5217\u8868\u540E\u91CD\u8BD5": "This source document has changed. Refresh the list and try again.",
  "\u8FD9\u91CC\u53EA\u80FD\u79FB\u9664\u4E13\u4E1A\u8D44\u6599\uFF0C\u8BF7\u5728\u5BF9\u5E94\u4E1A\u52A1\u5165\u53E3\u7BA1\u7406\u5176\u4ED6\u8BB0\u5F55": "Only reference documents can be removed here. Manage other records at their original entry.",
  "\u4E0D\u80FD\u4ECE\u56E2\u961F\u8D44\u6599\u5E93\u79FB\u9664\u5458\u5DE5\u7684\u914D\u7F6E\u6765\u6E90": "Employee configuration sources cannot be removed from the team library.",
  "\u5458\u5DE5\u4E0D\u5B58\u5728\u6216\u5DF2\u79FB\u9664": "This employee no longer exists.",
  "\u5458\u5DE5\u914D\u7F6E\u5DF2\u66F4\u65B0\uFF0C\u8BF7\u5237\u65B0\u540E\u91CD\u8BD5": "The employee configuration has changed. Refresh and try again.",
  "\u8D44\u6599\u7684\u914D\u7F6E\u6765\u6E90\u5DF2\u53D8\u5316\uFF0C\u8BF7\u5237\u65B0\u540E\u91CD\u8BD5": "The configured source has changed. Refresh and try again.",
  "\u8D44\u6599\u5E93\u72B6\u6001\u5DF2\u53D8\u5316\uFF0C\u53D6\u6D88\u79FB\u9664": "The knowledge library state changed. Removal was cancelled.",
  "\u6B64\u8D44\u6599\u7531\u4E1A\u52A1\u8BB0\u5F55\u7BA1\u7406\uFF0C\u8BF7\u5728\u6765\u6E90\u5904\u79FB\u9664": "This document is managed by a business record. Remove it at its original entry.",
  "\u79FB\u9664\u672A\u5B8C\u6210\uFF0C\u6062\u590D\u6709\u6548\u8D44\u6599\u5F15\u7528\u4E5F\u5931\u8D25\uFF1B\u539F\u59CB\u8D44\u6599\u548C\u5386\u53F2\u7248\u672C\u4ECD\u4FDD\u7559\uFF0C\u8BF7\u6062\u590D\u8D44\u6599\u5E93\u540E\u5237\u65B0\u6838\u5BF9": "Removal and reference recovery failed. Original documents and historical versions are preserved. Restore the library, then refresh to verify.",
  "\u4E00\u6B21\u6700\u591A\u6295\u5582 {count} \u4EFD\u8D44\u6599": "Upload at most {count} documents at a time.",
  "\u8D44\u6599\u6587\u4EF6\u683C\u5F0F\u65E0\u6548": "The source document format is invalid.",
  "\u8D44\u6599\u6587\u4EF6\u540D\u65E0\u6548": "The source document filename is invalid.",
  "\u6682\u4E0D\u652F\u6301\u6B64\u6587\u4EF6\u683C\u5F0F\uFF1A{name}\u3002\u652F\u6301 PDF\u3001DOCX\u3001UTF-8 \u6587\u672C\u3001Markdown\u3001JSON\u3001CSV\u3001YAML \u548C\u65E5\u5FD7\u3002": "Unsupported file format: {name}. Supported formats: PDF, DOCX, UTF-8 text, Markdown, JSON, CSV, YAML and logs.",
  "\u6BCF\u4EFD\u8D44\u6599\u5FC5\u987B\u4EC5\u63D0\u4F9B content \u6216 base64": "Each document must provide either content or base64, not both.",
  "PDF \u4E0E DOCX \u5FC5\u987B\u4EE5 base64 \u63D0\u4F9B\u539F\u59CB\u6587\u4EF6": "PDF and DOCX documents must provide the original file as base64.",
  "\u8D44\u6599 base64 \u7F16\u7801\u65E0\u6548\u6216\u8D85\u8FC7\u5927\u5C0F\u4E0A\u9650": "The document\u2019s base64 encoding is invalid or exceeds the size limit.",
  "\u5355\u4EFD\u8D44\u6599\u5FC5\u987B\u4E3A 1 \u81F3 {bytes} \u5B57\u8282": "Each document must contain 1 to {bytes} bytes.",
  "\u672C\u6B21\u6295\u5582\u8D44\u6599\u603B\u5927\u5C0F\u8D85\u8FC7 12 MiB \u4E0A\u9650": "The upload exceeds the 12 MiB total size limit.",
  "\u8D44\u6599\u5FC5\u987B\u662F\u6709\u6548\u7684 UTF-8 \u6587\u672C\uFF1A{name}": "The document must contain valid UTF-8 text: {name}",
  "\u8D44\u6599\u5305\u542B\u4E8C\u8FDB\u5236 NUL \u5B57\u8282\uFF0C\u8BF7\u5148\u5BFC\u51FA\u4E3A\u6587\u672C\uFF1A{name}": "The document contains binary NUL bytes. Export it as text first: {name}",
  "\u8D44\u6599\u9605\u8BFB\u6587\u672C\u8D85\u8FC7 2 MB \u4E0A\u9650\uFF0C\u8BF7\u6309\u7AE0\u8282\u62C6\u5206": "The document text exceeds 2 MB. Split it into chapters.",
  "PDF \u8D85\u8FC7 300 \u9875\u5904\u7406\u4E0A\u9650\uFF0C\u8BF7\u6309\u7AE0\u8282\u62C6\u5206": "The PDF exceeds 300 pages. Split it into chapters.",
  "PDF \u6CA1\u6709\u53EF\u63D0\u53D6\u6587\u5B57\uFF1B\u626B\u63CF\u4EF6\u9700\u8981\u5148 OCR\uFF0C\u672C\u63D2\u4EF6\u4E0D\u4F1A\u4F2A\u9020\u8BC6\u522B\u7ED3\u679C": "No text could be extracted from the PDF. Scanned documents require OCR first.",
  "PDF \u9605\u8BFB\u6587\u672C\u8D85\u8FC7 2 MB \u4E0A\u9650\uFF0C\u8BF7\u6309\u7AE0\u8282\u62C6\u5206": "The PDF text exceeds 2 MB. Split it into chapters.",
  "DOCX \u6CA1\u6709\u53EF\u63D0\u53D6\u6B63\u6587\uFF1B\u56FE\u7247\u6587\u5B57\u9700\u8981\u5148 OCR": "No body text could be extracted from the DOCX. Text in images requires OCR first.",
  "DOCX \u9605\u8BFB\u6587\u672C\u8D85\u8FC7 2 MB \u4E0A\u9650\uFF0C\u8BF7\u6309\u7AE0\u8282\u62C6\u5206": "The DOCX text exceeds 2 MB. Split it into chapters.",
  "PDF \u6587\u4EF6\u5934\u65E0\u6548": "The PDF file header is invalid.",
  "{format} \u89E3\u6790\u5668\u672A\u5B89\u88C5\uFF0C\u8BF7\u68C0\u67E5\u63D2\u4EF6\u4F9D\u8D56": "The {format} parser is not installed. Check the plugin dependencies.",
  "\u6587\u6863\u672A\u8FD4\u56DE\u6709\u6548\u7684\u6709\u754C\u6B63\u6587": "The document did not return valid text within the size limit.",
  "DOCX \u4E0D\u662F\u6709\u6548\u7684 ZIP \u6587\u6863\uFF1B\u52A0\u5BC6\u6587\u6863\u6682\u4E0D\u652F\u6301": "The DOCX is not a valid ZIP document. Encrypted documents are unsupported.",
  "DOCX \u5F52\u6863\u5927\u5C0F\u3001\u5206\u5377\u6216\u6761\u76EE\u6570\u4E0D\u53D7\u652F\u6301": "The DOCX archive size, volume layout or entry count is unsupported.",
  "DOCX \u5F52\u6863\u7D22\u5F15\u635F\u574F": "The DOCX archive index is corrupt.",
  "DOCX \u542B\u52A0\u5BC6\u3001\u8FC7\u5927\u6216\u4E0D\u652F\u6301\u7684\u538B\u7F29\u6761\u76EE": "The DOCX contains encrypted, oversized or unsupported compressed entries.",
  "DOCX \u6587\u4EF6\u6761\u76EE\u635F\u574F": "The DOCX file entry is corrupt.",
  "DOCX \u538B\u7F29\u6761\u76EE\u8303\u56F4\u65E0\u6548": "The DOCX compressed entry range is invalid.",
  "DOCX \u89E3\u538B\u5927\u5C0F\u4E0E\u7D22\u5F15\u4E0D\u4E00\u81F4": "The DOCX decompressed size does not match its index.",
  "DOCX \u538B\u7F29\u6761\u76EE\u635F\u574F\u6216\u89E3\u538B\u8D85\u8FC7\u4E0A\u9650": "The DOCX compressed entry is corrupt or exceeds the decompression limit.",
  "DOCX \u89E3\u538B\u6587\u672C\u8D85\u8FC7\u5904\u7406\u4E0A\u9650": "The decompressed DOCX text exceeds the processing limit.",
  "DOCX \u7F3A\u5C11\u4E3B\u6587\u6863\u6B63\u6587": "The DOCX has no main document body.",
  "{label}\u4E0D\u5B58\u5728\uFF1A{id}": "{label} does not exist: {id}",
  "{label}\u4E0D\u80FD\u4E3A\u7A7A": "{label} cannot be empty.",
  "{label}\u683C\u5F0F\u65E0\u6548": "{label} has an invalid format.",
  "{label}\u5185\u5BB9\u4E3A\u7A7A\u3001\u8FC7\u957F\u6216\u683C\u5F0F\u65E0\u6548": "{label} is empty, too long or invalid.",
  "{label} \u5FC5\u987B\u4E3A\u5BF9\u8C61": "{label} must be an object.",
  "{label} \u5FC5\u987B\u4E3A\u5B57\u7B26\u4E32": "{label} must be a string.",
  "{label} \u5FC5\u987B\u4E3A\u975E\u7A7A\u5B57\u7B26\u4E32": "{label} must be a nonempty string.",
  "{label} \u5FC5\u987B\u4E3A\u6B63\u6574\u6570": "{label} must be a positive integer.",
  "{label} \u5FC5\u987B\u4E3A\u6570\u7EC4": "{label} must be an array.",
  "{label} \u5FC5\u987B\u4E3A\u5E03\u5C14\u503C": "{label} must be a boolean.",
  "{label} \u8D85\u51FA\u6709\u6548\u6574\u6570\u8303\u56F4": "{label} is outside the valid integer range.",
  "{label} \u65E0\u6548": "{label} is invalid.",
  "{label} \u5FC5\u987B\u4E3A\u9879\u76EE\u5185\u76F8\u5BF9\u8DEF\u5F84": "{label} must be a relative path within the project.",
  "{label} \u5305\u542B\u672A\u652F\u6301\u7684\u5B57\u6BB5\uFF1A{field}": "{label} contains an unsupported field: {field}",
  "{label} ID \u91CD\u590D": "{label} contains duplicate IDs.",
  "{label} \u4E0A\u7EA7\u4E0D\u5B58\u5728": "{label} refers to a missing parent.",
  "{label} \u6C47\u62A5\u5173\u7CFB\u5B58\u5728\u5FAA\u73AF": "{label} contains a cycle in reporting relationships."
};

// src/ui/i18n.tsx
var import_jsx_runtime = require("react/jsx-runtime");
var WORKFORCE_LOCALE_NAMESPACE = "composable-workforce";
var englishMessages = Object.freeze({ ...commonEn, ...libraryEn, ...workflowEn, ...knowledgeEn, ...errorsEn });
var chineseMessages = Object.freeze(Object.fromEntries(Object.keys(englishMessages).map((key) => [key, key])));
var interpolate = (message2, values = {}) => message2.replace(/\{([A-Za-z][\w]*)\}/g, (token, name) => Object.hasOwn(values, name) ? String(values[name]) : token);
var escapeRegex = (value) => value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
var errorTemplates = Object.entries(errorsEn).filter(([key]) => /\{[A-Za-z][\w]*\}/.test(key)).map(([key, english]) => {
  const names = [];
  let end = 0;
  let expression = "^";
  for (const match of key.matchAll(/\{([A-Za-z][\w]*)\}/g)) {
    expression += escapeRegex(key.slice(end, match.index)) + "([\\s\\S]+?)";
    names.push(match[1]);
    end = match.index + match[0].length;
  }
  return { expression: new RegExp(expression + escapeRegex(key.slice(end)) + "$"), names, english };
});
function translateUiText(message2, locale, values) {
  if (locale === "zh") return interpolate(message2, values);
  const exact = Object.hasOwn(englishMessages, message2) ? englishMessages[message2] : void 0;
  if (exact !== void 0) return interpolate(exact, values);
  if (!values) for (const template of errorTemplates) {
    const match = template.expression.exec(message2);
    if (match) return interpolate(template.english, Object.fromEntries(template.names.map((name, i) => {
      const value = match[i + 1];
      return [name, name === "label" && Object.hasOwn(englishMessages, value) ? englishMessages[value] : value];
    })));
  }
  return interpolate(message2, values);
}
function workforceLocale(snapshot) {
  let id = snapshot.active;
  const seen = /* @__PURE__ */ new Set();
  while (id && !seen.has(id)) {
    if (id === "zh" || id === "en") return id;
    seen.add(id);
    id = snapshot.locales.find((locale) => locale.id === id)?.fallback;
  }
  return "en";
}
function createWorkforceI18n(runtime) {
  const bound = runtime.bind(WORKFORCE_LOCALE_NAMESPACE);
  const t = (message2, values) => bound(message2, values);
  const errorMessage = (error) => translateUiText(error instanceof Error ? error.message : String(error), workforceLocale(runtime.getSnapshot()));
  return { t, errorMessage };
}
function registerWorkforceLocales(runtime) {
  const disposers = [];
  try {
    disposers.push(runtime.register(WORKFORCE_LOCALE_NAMESPACE, "zh", { ...chineseMessages }));
    disposers.push(runtime.register(WORKFORCE_LOCALE_NAMESPACE, "en", { ...englishMessages }));
  } catch (error) {
    for (const dispose of disposers.reverse()) dispose();
    throw error;
  }
  let disposed = false;
  return () => {
    if (disposed) return;
    disposed = true;
    for (const dispose of disposers.reverse()) dispose();
  };
}
var defaultValue = { locale: "zh", t: (message2, values) => interpolate(message2, values), errorMessage: (error) => error instanceof Error ? error.message : String(error) };
var I18nContext = (0, import_react.createContext)(defaultValue);
function WorkforceI18nProvider({ runtime, children }) {
  const snapshot = (0, import_react.useSyncExternalStore)((listener) => runtime.subscribe(listener), () => runtime.getSnapshot(), () => runtime.getSnapshot());
  const value = (0, import_react.useMemo)(() => ({ ...createWorkforceI18n(runtime), locale: workforceLocale(snapshot) }), [runtime, snapshot]);
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(I18nContext.Provider, { value, children });
}
function useI18n() {
  return (0, import_react.useContext)(I18nContext);
}

// src/ui/WorkforcePanel.tsx
var import_react15 = require("react");

// src/domain/errors.ts
var WorkforceError = class extends Error {
  constructor(code, message2) {
    super(message2);
    this.code = code;
    this.name = "WorkforceError";
  }
  code;
};
function invariant(condition, message2) {
  if (!condition) throw new WorkforceError("VALIDATION", message2);
}
function textField(value, label, allowEmpty = false) {
  invariant(typeof value === "string" && (allowEmpty || value.trim().length > 0), `${label} \u5FC5\u987B\u4E3A${allowEmpty ? "" : "\u975E\u7A7A"}\u5B57\u7B26\u4E32`);
}

// src/workflow/definition.ts
function object(value, label) {
  invariant(value !== null && typeof value === "object" && !Array.isArray(value), `${label} \u5FC5\u987B\u4E3A\u5BF9\u8C61`);
}
function list(value, label) {
  invariant(Array.isArray(value), `${label} \u5FC5\u987B\u4E3A\u6570\u7EC4`);
}
function strings(value, label) {
  list(value, label);
  value.forEach((item) => textField(item, label));
}
function integer(value, label, min, max = Number.MAX_SAFE_INTEGER) {
  invariant(Number.isSafeInteger(value) && Number(value) >= min && Number(value) <= max, `${label} \u8D85\u51FA\u6709\u6548\u6574\u6570\u8303\u56F4`);
}
function validateWorkflows(value, assigneeKey, assignees) {
  list(value, "\u5DE5\u4F5C\u6D41");
  const ids = /* @__PURE__ */ new Set();
  for (const workflow of value) {
    object(workflow, "\u5DE5\u4F5C\u6D41");
    textField(workflow.id, "\u5DE5\u4F5C\u6D41 ID");
    textField(workflow.name, "\u5DE5\u4F5C\u6D41\u540D\u79F0");
    if (workflow.version !== void 0) integer(workflow.version, "\u6D41\u7A0B\u7248\u672C", 1);
    if (workflow.maxAttempts !== void 0) integer(workflow.maxAttempts, "\u6B65\u9AA4\u5C1D\u8BD5\u4E0A\u9650", 1, 10);
    invariant(!ids.has(workflow.id), "\u5DE5\u4F5C\u6D41 ID \u91CD\u590D");
    ids.add(workflow.id);
    list(workflow.steps, "\u5DE5\u4F5C\u6D41\u6B65\u9AA4");
    invariant(workflow.steps.length > 0 && workflow.steps.length <= 50, "\u6BCF\u4E2A\u5DE5\u4F5C\u6D41\u9700\u8981 1\u201350 \u4E2A\u6B65\u9AA4");
    const stepIds = /* @__PURE__ */ new Set();
    for (const step of workflow.steps) {
      object(step, "\u5DE5\u4F5C\u6D41\u6B65\u9AA4");
      textField(step.id, "\u6B65\u9AA4 ID");
      textField(step.name, "\u6B65\u9AA4\u540D\u79F0");
      textField(step.instruction, "\u6B65\u9AA4\u4EFB\u52A1");
      invariant(!stepIds.has(step.id), "\u5DE5\u4F5C\u6D41\u6B65\u9AA4 ID \u91CD\u590D");
      stepIds.add(step.id);
      textField(step[assigneeKey], "\u6B65\u9AA4\u8D1F\u8D23\u5458\u5DE5");
      invariant(assignees.has(step[assigneeKey]), `\u5DE5\u4F5C\u6D41\u201C${workflow.name}\u201D\u7684\u8D1F\u8D23\u5458\u5DE5\u4E0D\u5728\u56E2\u961F\u4E2D\uFF0C\u8BF7\u5148\u8C03\u6574\u5DE5\u4F5C\u6D41`);
      if (step.timeoutMs !== void 0) integer(step.timeoutMs, "\u6B65\u9AA4\u8D85\u65F6", 100, 36e5);
      for (const key of ["inputs", "outputs", "acceptanceCriteria"]) if (step[key] !== void 0) {
        strings(step[key], key);
        invariant(step[key].length <= 20 && step[key].every((item) => item.length <= 2e3), "\u6B65\u9AA4\u8981\u6C42\u8FC7\u957F");
      }
    }
    for (const [index, step] of workflow.steps.entries()) {
      object(step, "\u5DE5\u4F5C\u6D41\u6B65\u9AA4");
      if (step.onRejectStepId !== void 0) {
        textField(step.onRejectStepId, "\u4E0D\u5408\u683C\u9000\u56DE\u6B65\u9AA4");
        invariant(workflow.steps.slice(0, index + 1).some((target) => {
          object(target, "\u5DE5\u4F5C\u6D41\u6B65\u9AA4");
          return target.id === step.onRejectStepId;
        }), "\u4E0D\u5408\u683C\u53EA\u80FD\u9000\u56DE\u672C\u6B65\u9AA4\u6216\u4E4B\u524D\u7684\u6709\u6548\u6B65\u9AA4");
      }
    }
    if (assigneeKey === "employeeId") {
      textField(workflow.templateWorkflowId, "\u6765\u6E90\u5DE5\u4F5C\u6D41");
      if (workflow.templateWorkflowVersion !== void 0) integer(workflow.templateWorkflowVersion, "\u6765\u6E90\u5DE5\u4F5C\u6D41\u7248\u672C", 1);
    }
  }
}
function remapWorkflowStepIds(steps, fresh) {
  const ids = new Map(steps.map((step) => [step.id, fresh()]));
  return steps.map((step) => {
    if (step.onRejectStepId !== void 0) invariant(ids.has(step.onRejectStepId), "\u9000\u56DE\u6B65\u9AA4\u5F15\u7528\u4E0D\u5B58\u5728");
    return { ...structuredClone(step), id: ids.get(step.id), ...step.onRejectStepId !== void 0 ? { onRejectStepId: ids.get(step.onRejectStepId) } : {} };
  });
}

// src/workflow/validation.ts
var integer2 = (value, min = 1, max = Number.MAX_SAFE_INTEGER) => invariant(Number.isSafeInteger(value) && Number(value) >= min && Number(value) <= max, "\u5DE5\u4F5C\u6D41\u6574\u6570\u8D85\u51FA\u8303\u56F4");
var date = (value) => invariant(typeof value === "string" && Number.isFinite(Date.parse(value)), "\u5DE5\u4F5C\u6D41\u65F6\u95F4\u65E0\u6548");
function validateWorkflowRuns(state) {
  const workflows2 = state.workflowRuns ?? [];
  invariant(Array.isArray(workflows2), "\u5DE5\u4F5C\u6D41\u8FD0\u884C\u8BB0\u5F55\u5FC5\u987B\u4E3A\u6570\u7EC4");
  const ids = /* @__PURE__ */ new Set();
  const requests = /* @__PURE__ */ new Set();
  const tasks = /* @__PURE__ */ new Set();
  const taskById = new Map(state.runs.map((task) => [task.id, task]));
  const teamById = new Map((state.projectTeams ?? []).map((team) => [team.id, team]));
  for (const flow of workflows2) {
    invariant(flow && typeof flow === "object", "\u5DE5\u4F5C\u6D41\u8FD0\u884C\u8BB0\u5F55\u65E0\u6548");
    for (const key of ["id", "projectId", "projectTeamId", "workflowId", "requestId", "request"]) textField(flow[key], key);
    invariant(!ids.has(flow.id), "\u5DE5\u4F5C\u6D41\u8FD0\u884C ID \u91CD\u590D");
    ids.add(flow.id);
    const requestKey = `${flow.projectId}/${flow.requestId}`;
    invariant(!requests.has(requestKey), "\u5DE5\u4F5C\u6D41\u5F00\u59CB\u8BF7\u6C42\u91CD\u590D");
    requests.add(requestKey);
    const team = teamById.get(flow.projectTeamId);
    invariant(team && team.projectId === flow.projectId, "\u5DE5\u4F5C\u6D41\u8FD0\u884C\u6240\u5C5E\u9879\u76EE\u56E2\u961F\u4E0D\u5B58\u5728");
    validateWorkflows([flow.definition], "employeeId", new Set(team.members.map((member) => member.employeeId)));
    invariant(flow.definition.id === flow.workflowId, "\u5DE5\u4F5C\u6D41\u5FEB\u7167\u6807\u8BC6\u4E0D\u5339\u914D");
    integer2(flow.version);
    date(flow.createdAt);
    date(flow.updatedAt);
    if (flow.finishedAt !== void 0) date(flow.finishedAt);
    invariant(["running", "paused", "awaiting-review", "blocked", "succeeded", "cancelled"].includes(flow.status), "\u5DE5\u4F5C\u6D41\u72B6\u6001\u65E0\u6548");
    invariant(Array.isArray(flow.steps) && flow.steps.length === flow.definition.steps.length, "\u5DE5\u4F5C\u6D41\u6B65\u9AA4\u8BB0\u5F55\u4E0D\u5B8C\u6574");
    let incomplete = false;
    flow.steps.forEach((step, index) => {
      invariant(step && step.stepId === flow.definition.steps[index].id, "\u5DE5\u4F5C\u6D41\u6B65\u9AA4\u987A\u5E8F\u4E0D\u5339\u914D");
      invariant(["pending", "running", "awaiting-review", "accepted", "blocked", "cancelled"].includes(step.status), "\u5DE5\u4F5C\u6D41\u6B65\u9AA4\u72B6\u6001\u65E0\u6548");
      if (incomplete) invariant(["pending", "cancelled"].includes(step.status), "\u524D\u5E8F\u6B65\u9AA4\u672A\u9A8C\u6536\uFF0C\u4E0D\u80FD\u6267\u884C\u540E\u7EED\u6B65\u9AA4");
      if (step.status !== "accepted") incomplete = true;
      invariant(Array.isArray(step.attempts) && step.attempts.length <= (flow.definition.maxAttempts ?? 3), "\u5DE5\u4F5C\u6D41\u5C1D\u8BD5\u6B21\u6570\u65E0\u6548");
      if (["running", "awaiting-review", "accepted"].includes(step.status)) invariant(step.attempts.length > 0, "\u5DE5\u4F5C\u6D41\u6B65\u9AA4\u7F3A\u5C11\u5458\u5DE5\u4EFB\u52A1");
      if (step.error !== void 0) textField(step.error, "\u6B65\u9AA4\u9519\u8BEF");
      step.attempts.forEach((attempt, attemptIndex) => {
        textField(attempt.runId, "\u6B65\u9AA4\u4EFB\u52A1 ID");
        date(attempt.createdAt);
        invariant(attempt.number === attemptIndex + 1 && !tasks.has(attempt.runId), "\u5DE5\u4F5C\u6D41\u5C1D\u8BD5\u6807\u8BC6\u91CD\u590D");
        tasks.add(attempt.runId);
        if (attempt.feedback !== void 0) textField(attempt.feedback, "\u8FD4\u5DE5\u610F\u89C1");
        if (attempt.invalidatedAt !== void 0) {
          date(attempt.invalidatedAt);
          textField(attempt.invalidationReason, "\u5931\u6548\u539F\u56E0");
        } else invariant(attempt.invalidationReason === void 0, "\u7F3A\u5C11\u4EA4\u4ED8\u5931\u6548\u65F6\u95F4");
        const task = taskById.get(attempt.runId);
        invariant(task && task.projectId === flow.projectId && task.employeeId === flow.definition.steps[index].employeeId, "\u5DE5\u4F5C\u6D41\u4EFB\u52A1\u4E0D\u80FD\u8DE8\u9879\u76EE\u6216\u66F4\u6362\u8D1F\u8D23\u5458\u5DE5");
        invariant(task.workflow?.workflowRunId === flow.id && task.workflow.stepId === step.stepId && task.workflow.attempt === attempt.number && !task.parentRunId, "\u5DE5\u4F5C\u6D41\u4EFB\u52A1\u94FE\u63A5\u4E0D\u5339\u914D");
        integer2(task.workflow.timeoutMs, 100, 36e5);
        invariant(task.workflow.timeoutMs === (flow.definition.steps[index].timeoutMs ?? 6e5), "\u5DE5\u4F5C\u6D41\u4EFB\u52A1\u8D85\u65F6\u4E0E\u8FD0\u884C\u5FEB\u7167\u4E0D\u4E00\u81F4");
        if (attempt.invalidatedAt !== void 0) invariant(task.status === "succeeded" && task.acceptance?.decision === "accepted", "\u4EC5\u5DF2\u9A8C\u6536\u4EA4\u4ED8\u53EF\u6807\u4E3A\u672C\u8F6E\u5931\u6548");
        if (attemptIndex < step.attempts.length - 1) invariant(["failed", "cancelled"].includes(task.status) || task.status === "succeeded" && !!attempt.invalidatedAt, "\u65E7\u5C1D\u8BD5\u5C1A\u672A\u505C\u6B62\uFF0C\u4E0D\u80FD\u521B\u5EFA\u65B0\u5C1D\u8BD5");
      });
      const latest = taskById.get(step.attempts.at(-1)?.runId ?? "");
      if (step.status === "accepted") invariant(latest?.status === "succeeded" && latest.acceptance?.decision === "accepted" && !step.attempts.at(-1)?.invalidatedAt, "\u5DE5\u4F5C\u6D41\u6B65\u9AA4\u5C1A\u672A\u9A8C\u6536");
      if (step.status === "awaiting-review") invariant(latest?.status === "awaiting-review", "\u5DE5\u4F5C\u6D41\u9A8C\u6536\u72B6\u6001\u4E0E\u5458\u5DE5\u4EFB\u52A1\u4E0D\u4E00\u81F4");
      if (["pending", "blocked"].includes(step.status) && latest) invariant(["failed", "cancelled"].includes(latest.status) || latest.status === "succeeded" && !!step.attempts.at(-1)?.invalidatedAt, "\u5DE5\u4F5C\u6D41\u6B65\u9AA4\u4ECD\u6709\u672A\u7ED3\u675F\u7684\u5C1D\u8BD5");
    });
    const current2 = flow.steps.find((step) => step.status !== "accepted");
    if (flow.status === "succeeded") invariant(!current2 && flow.finishedAt, "\u5DE5\u4F5C\u6D41\u5C1A\u672A\u5168\u90E8\u9A8C\u6536");
    if (flow.status === "awaiting-review") invariant(current2?.status === "awaiting-review", "\u5DE5\u4F5C\u6D41\u6CA1\u6709\u5F85\u9A8C\u6536\u6B65\u9AA4");
    if (flow.status === "blocked") invariant(current2?.status === "blocked", "\u5DE5\u4F5C\u6D41\u6CA1\u6709\u5F85\u5904\u7406\u6B65\u9AA4");
    if (flow.status === "running") invariant(current2 && ["pending", "running"].includes(current2.status), "\u5DE5\u4F5C\u6D41\u6CA1\u6709\u53EF\u6267\u884C\u6B65\u9AA4");
    if (flow.status === "paused") invariant(current2 && !["accepted", "cancelled"].includes(current2.status), "\u5DE5\u4F5C\u6D41\u6CA1\u6709\u53EF\u6062\u590D\u6B65\u9AA4");
    if (flow.status === "cancelled") invariant(flow.steps.every((step) => ["accepted", "cancelled"].includes(step.status)) && flow.finishedAt, "\u53D6\u6D88\u5DE5\u4F5C\u6D41\u7684\u6B65\u9AA4\u672A\u5173\u95ED");
    invariant(Array.isArray(flow.commands) && flow.commands.length <= 256, "\u5DE5\u4F5C\u6D41\u547D\u4EE4\u8BB0\u5F55\u65E0\u6548");
    const commands = /* @__PURE__ */ new Set();
    for (const command of flow.commands) {
      textField(command.id, "\u547D\u4EE4\u6807\u8BC6");
      textField(command.fingerprint, "\u547D\u4EE4\u6458\u8981");
      invariant(!commands.has(command.id), "\u5DE5\u4F5C\u6D41\u547D\u4EE4\u91CD\u590D");
      commands.add(command.id);
    }
    invariant(Array.isArray(flow.events) && flow.events.length <= 300, "\u5DE5\u4F5C\u6D41\u4E8B\u4EF6\u8BB0\u5F55\u65E0\u6548");
    for (const event of flow.events) {
      date(event.at);
      textField(event.kind, "\u4E8B\u4EF6\u7C7B\u578B");
      textField(event.message, "\u4E8B\u4EF6\u5185\u5BB9");
    }
  }
  for (const task of state.runs) if (task.workflow) invariant(tasks.has(task.id), "\u5458\u5DE5\u4EFB\u52A1\u5F15\u7528\u4E86\u4E0D\u5B58\u5728\u7684\u5DE5\u4F5C\u6D41\u5C1D\u8BD5");
}

// src/domain/workflow-template.ts
function validateWorkflowTemplates(templates) {
  invariant(Array.isArray(templates), "\u901A\u7528\u5DE5\u4F5C\u6D41\u5FC5\u987B\u4E3A\u6570\u7EC4");
  const ids = /* @__PURE__ */ new Set();
  for (const template of templates) {
    invariant(template !== null && typeof template === "object", "\u901A\u7528\u5DE5\u4F5C\u6D41\u5FC5\u987B\u4E3A\u5BF9\u8C61");
    textField(template.id, "\u5DE5\u4F5C\u6D41 ID");
    invariant(!ids.has(template.id), "\u901A\u7528\u5DE5\u4F5C\u6D41 ID \u91CD\u590D");
    ids.add(template.id);
    textField(template.name, "\u5DE5\u4F5C\u6D41\u540D\u79F0");
    textField(template.description, "\u5DE5\u4F5C\u6D41\u63CF\u8FF0", true);
    invariant(Number.isSafeInteger(template.version) && template.version > 0, "\u5DE5\u4F5C\u6D41\u7248\u672C\u65E0\u6548");
    for (const field of ["createdAt", "updatedAt"]) invariant(typeof template[field] === "string" && Number.isFinite(Date.parse(template[field])), "\u5DE5\u4F5C\u6D41\u65F6\u95F4\u65E0\u6548");
    invariant(Array.isArray(template.roles) && template.roles.length > 0 && template.roles.length <= 50, "\u5DE5\u4F5C\u6D41\u9700\u8981 1\u201350 \u4E2A\u5C97\u4F4D");
    const roles = /* @__PURE__ */ new Set();
    const members = /* @__PURE__ */ new Map();
    if (template.team !== void 0) {
      const team = template.team;
      invariant(team !== null && typeof team === "object" && !Array.isArray(team), "\u5DE5\u4F5C\u6D41\u56E2\u961F\u5FC5\u987B\u4E3A\u5BF9\u8C61");
      textField(team.sourceTeamId, "\u6765\u6E90\u56E2\u961F");
      textField(team.name, "\u5DE5\u4F5C\u6D41\u56E2\u961F\u540D\u79F0");
      invariant(Number.isSafeInteger(team.sourceTeamVersion) && team.sourceTeamVersion > 0, "\u6765\u6E90\u56E2\u961F\u7248\u672C\u65E0\u6548");
      if (team.knowledgeEnabled !== void 0) invariant(typeof team.knowledgeEnabled === "boolean", "\u5DE5\u4F5C\u6D41\u56E2\u961F\u8D44\u6599\u7BA1\u7406\u5458\u5F00\u5173\u5FC5\u987B\u4E3A\u5E03\u5C14\u503C");
      invariant(Array.isArray(team.members) && team.members.length > 0 && team.members.length <= 50, "\u5DE5\u4F5C\u6D41\u56E2\u961F\u9700\u8981 1\u201350 \u4F4D\u6210\u5458");
      for (const member of team.members) {
        invariant(member !== null && typeof member === "object" && !Array.isArray(member), "\u5DE5\u4F5C\u6D41\u56E2\u961F\u6210\u5458\u65E0\u6548");
        textField(member.memberId, "\u56E2\u961F\u6210\u5458 ID");
        textField(member.templateId, "\u56E2\u961F\u6210\u5458\u6A21\u677F");
        if (member.name !== void 0) textField(member.name, "\u56E2\u961F\u6210\u5458\u540D\u79F0");
        if (member.reportsTo !== void 0) textField(member.reportsTo, "\u56E2\u961F\u4E0A\u4E00\u7EA7");
        invariant(!members.has(member.memberId), "\u5DE5\u4F5C\u6D41\u56E2\u961F\u6210\u5458 ID \u91CD\u590D");
        members.set(member.memberId, member.reportsTo);
      }
      for (const id of members.keys()) {
        const seen = /* @__PURE__ */ new Set();
        let cursor = id;
        while (cursor !== void 0) {
          invariant(members.has(cursor) && !seen.has(cursor), "\u5DE5\u4F5C\u6D41\u56E2\u961F\u4E0A\u7EA7\u4E0D\u5B58\u5728\u6216\u7EC4\u7EC7\u5173\u7CFB\u6709\u5FAA\u73AF");
          seen.add(cursor);
          cursor = members.get(cursor);
        }
      }
    }
    for (const role of template.roles) {
      invariant(role !== null && typeof role === "object", "\u5DE5\u4F5C\u6D41\u5C97\u4F4D\u5FC5\u987B\u4E3A\u5BF9\u8C61");
      textField(role.id, "\u5C97\u4F4D ID");
      textField(role.name, "\u5C97\u4F4D\u540D\u79F0");
      if (role.description !== void 0) textField(role.description, "\u5C97\u4F4D\u8BF4\u660E", true);
      if (role.memberId !== void 0) {
        textField(role.memberId, "\u8D1F\u8D23\u4EBA\u56E2\u961F\u6210\u5458");
        invariant(members.has(role.memberId), "\u8D1F\u8D23\u4EBA\u4E0D\u5728\u5F15\u5165\u7684\u56E2\u961F\u4E2D");
      }
      invariant(!roles.has(role.id), "\u5DE5\u4F5C\u6D41\u5C97\u4F4D ID \u91CD\u590D");
      roles.add(role.id);
    }
    invariant(Array.isArray(template.steps), "\u5DE5\u4F5C\u6D41\u6B65\u9AA4\u5FC5\u987B\u4E3A\u6570\u7EC4");
    for (const step of template.steps) {
      invariant(roles.has(step.roleId), "\u5DE5\u4F5C\u6D41\u5F15\u7528\u7684\u5C97\u4F4D\u4E0D\u5B58\u5728");
      if (template.team) invariant(template.roles.some((role) => role.id === step.roleId && role.memberId && members.has(role.memberId)), "\u6B65\u9AA4\u8D1F\u8D23\u4EBA\u4E0D\u5728\u5F15\u5165\u7684\u56E2\u961F\u4E2D");
    }
    validateWorkflows([{ ...template, steps: template.steps.map((step) => ({ ...step, memberId: step.roleId })) }], "memberId", roles);
  }
}

// src/work/validation.ts
var object2 = (value, label) => {
  invariant(value !== null && typeof value === "object" && !Array.isArray(value), `${label}\u5FC5\u987B\u4E3A\u5BF9\u8C61`);
  return value;
};
var string = (value, label, max = 2e4, empty = false) => {
  textField(value, label, empty);
  invariant(value.length <= max, `${label}\u8FC7\u957F`);
};
var array = (value, label, max) => {
  invariant(Array.isArray(value) && value.length <= max, `${label}\u5FC5\u987B\u4E3A\u6709\u9650\u6570\u7EC4`);
  return value;
};
var strings2 = (value, label, max = 100) => {
  const a = array(value, label, max);
  a.forEach((item) => string(item, label));
  invariant(new Set(a).size === a.length, `${label}\u91CD\u590D`);
};
var number = (value, label, min = 1, max = Number.MAX_SAFE_INTEGER) => invariant(Number.isSafeInteger(value) && value >= min && value <= max, `${label}\u65E0\u6548`);
var time = (value) => {
  string(value, "\u65F6\u95F4", 100);
  invariant(Number.isFinite(Date.parse(value)), "\u65F6\u95F4\u65E0\u6548");
};
var enumValue = (value, choices, label) => invariant(typeof value === "string" && choices.includes(value), `${label}\u65E0\u6548`);
var identity = (value, ids, label) => {
  const row = object2(value, label);
  string(row.id, "ID", 200);
  invariant(!ids.has(row.id), `${label} ID \u91CD\u590D`);
  ids.add(row.id);
  number(row.version, "\u7248\u672C");
  time(row.createdAt);
  time(row.updatedAt);
};
var current = (d) => d?.revisions.at(-1);
var accepted = (d) => current(d)?.review?.decision === "accepted" && !current(d)?.invalidatedAt;
function validateProjectWork(state) {
  if (state.workState === void 0) {
    invariant(!state.runs.some((run) => run.workTaskId !== void 0), "\u9879\u76EE\u4EFB\u52A1\u6267\u884C\u7F3A\u5C11\u4EFB\u52A1\u767B\u8BB0");
    return;
  }
  const s = state.workState;
  object2(s, "\u9879\u76EE\u5DE5\u4F5C");
  array(s.briefs, "\u9879\u76EE\u76EE\u6807", 1e3);
  array(s.tasks, "\u9879\u76EE\u4EFB\u52A1", 1e4);
  array(s.deliverables, "\u9879\u76EE\u6210\u679C", 3e4);
  array(s.events, "\u9879\u76EE\u4E8B\u4EF6", 2e3);
  array(s.receipts, "\u9879\u76EE\u547D\u4EE4\u56DE\u6267", 512);
  const project = (id) => invariant(state.projects.some((project2) => project2.id === id), "\u5DE5\u4F5C\u9879\u76EE\u4E0D\u5B58\u5728");
  const refs = (value, projectId) => {
    array(value, "\u8F93\u5165\u6210\u679C\u7248\u672C", 5e3);
    const ids = /* @__PURE__ */ new Set();
    for (const item of value) {
      object2(item, "\u8F93\u5165\u6210\u679C\u7248\u672C");
      string(item.deliverableId, "\u8F93\u5165\u6210\u679C ID", 200);
      invariant(!ids.has(item.deliverableId), "\u8F93\u5165\u6210\u679C\u91CD\u590D");
      ids.add(item.deliverableId);
      number(item.version, "\u8F93\u5165\u7248\u672C");
      const d = s.deliverables.find((d2) => d2.id === item.deliverableId && d2.projectId === projectId);
      invariant(d?.revisions.some((revision) => revision.version === item.version), "\u8F93\u5165\u6210\u679C\u7248\u672C\u4E0D\u5B58\u5728\u6216\u8DE8\u9879\u76EE");
    }
  };
  const refsCurrent = (value) => value.every((ref) => {
    const d = s.deliverables.find((d2) => d2.id === ref.deliverableId);
    return current(d)?.version === ref.version && accepted(d);
  });
  const briefIds = /* @__PURE__ */ new Set();
  const briefProjects = /* @__PURE__ */ new Set();
  for (const brief of s.briefs) {
    identity(brief, briefIds, "\u9879\u76EE\u76EE\u6807");
    project(brief.projectId);
    invariant(!briefProjects.has(brief.projectId), "\u9879\u76EE\u76EE\u6807\u91CD\u590D");
    briefProjects.add(brief.projectId);
    string(brief.goal, "\u9879\u76EE\u76EE\u6807");
    string(brief.scope, "\u9879\u76EE\u8303\u56F4", 2e4, true);
    strings2(brief.completionCriteria, "\u9879\u76EE\u5B8C\u6210\u6807\u51C6");
    invariant(brief.completionCriteria.length > 0, "\u7F3A\u5C11\u9879\u76EE\u5B8C\u6210\u6807\u51C6");
    strings2(brief.requiredDeliverableIds, "\u9879\u76EE\u5FC5\u4EA4\u6210\u679C");
    number(brief.maxConcurrent, "\u9879\u76EE\u5E76\u53D1\u6570", 1, 16);
    invariant(typeof brief.autoDispatch === "boolean", "\u81EA\u52A8\u8C03\u5EA6\u5F00\u5173\u65E0\u6548");
    enumValue(brief.status, ["draft", "running", "paused", "completed"], "\u9879\u76EE\u72B6\u6001");
    invariant(!brief.autoDispatch || brief.status === "running", "\u4EC5\u8FD0\u884C\u4E2D\u7684\u9879\u76EE\u53EF\u4EE5\u81EA\u52A8\u8C03\u5EA6");
    for (const id of brief.requiredDeliverableIds) invariant(s.deliverables.some((d) => d.id === id && d.projectId === brief.projectId), "\u9879\u76EE\u5FC5\u4EA4\u6210\u679C\u4E0D\u5B58\u5728\u6216\u8DE8\u9879\u76EE");
  }
  const taskIds = /* @__PURE__ */ new Set();
  for (const task of s.tasks) {
    identity(task, taskIds, "\u4EFB\u52A1");
    project(task.projectId);
    string(task.title, "\u4EFB\u52A1\u6807\u9898", 300);
    string(task.goal, "\u4EFB\u52A1\u76EE\u6807");
    invariant(state.employees.some((employee) => employee.id === task.employeeId && employee.projectId === task.projectId), "\u4EFB\u52A1\u8D1F\u8D23\u4EBA\u4E0D\u5B58\u5728\u6216\u8DE8\u9879\u76EE");
    strings2(task.inputs, "\u4EFB\u52A1\u8F93\u5165");
    strings2(task.acceptanceCriteria, "\u4EFB\u52A1\u9A8C\u6536\u6807\u51C6");
    invariant(task.acceptanceCriteria.length > 0, "\u4EFB\u52A1\u7F3A\u5C11\u9A8C\u6536\u6807\u51C6");
    strings2(task.dependencyTaskIds, "\u524D\u7F6E\u4EFB\u52A1");
    strings2(task.requiredDeliverableIds, "\u4EFB\u52A1\u6210\u679C", 50);
    strings2(task.attemptRunIds, "\u4EFB\u52A1\u5C1D\u8BD5", 30);
    invariant(task.manualReview === true, "\u9879\u76EE\u4EFB\u52A1\u5FC5\u987B\u4EBA\u5DE5\u9A8C\u6536");
    enumValue(task.status, ["draft", "ready", "running", "awaiting-review", "accepted", "blocked", "needs-revalidation", "cancelled"], "\u4EFB\u52A1\u72B6\u6001");
    refs(task.inputVersions, task.projectId);
    for (const depId of task.dependencyTaskIds) invariant(depId !== task.id && s.tasks.some((dep) => dep.id === depId && dep.projectId === task.projectId), "\u524D\u7F6E\u4EFB\u52A1\u4E0D\u5B58\u5728\u3001\u8DE8\u9879\u76EE\u6216\u6307\u5411\u81EA\u8EAB");
    for (const id of task.requiredDeliverableIds) invariant(s.deliverables.some((d) => d.id === id && d.taskId === task.id && d.projectId === task.projectId), "\u4EFB\u52A1\u6210\u679C\u5F52\u5C5E\u65E0\u6548");
    for (const id of task.attemptRunIds) {
      const run = state.runs.find((run2) => run2.id === id);
      invariant(run?.workTaskId === task.id && run.projectId === task.projectId, "\u4EFB\u52A1\u5C1D\u8BD5\u94FE\u63A5\u65E0\u6548");
    }
    if (task.status === "running") invariant(task.attemptRunIds.length > 0, "\u8FD0\u884C\u4EFB\u52A1\u7F3A\u5C11\u6267\u884C\u5C1D\u8BD5");
    if (task.error !== void 0) string(task.error, "\u4EFB\u52A1\u9519\u8BEF", 2e4, true);
    if (task.feedback !== void 0) string(task.feedback, "\u4EFB\u52A1\u53CD\u9988", 2e4, true);
    if (task.sourceWorkflow !== void 0) {
      object2(task.sourceWorkflow, "\u6765\u6E90\u6D41\u7A0B");
      string(task.sourceWorkflow.projectTeamId, "\u6765\u6E90\u56E2\u961F", 200);
      string(task.sourceWorkflow.workflowId, "\u6765\u6E90\u6D41\u7A0B", 200);
      string(task.sourceWorkflow.stepId, "\u6765\u6E90\u6B65\u9AA4", 200);
    }
    if (task.status === "accepted") {
      invariant(refsCurrent(task.inputVersions), "\u5DF2\u9A8C\u6536\u4EFB\u52A1\u5F15\u7528\u65E7\u8F93\u5165\u7248\u672C");
      invariant(task.dependencyTaskIds.every((id) => s.tasks.find((dep) => dep.id === id)?.status === "accepted"), "\u5DF2\u9A8C\u6536\u4EFB\u52A1\u7684\u524D\u7F6E\u4EFB\u52A1\u672A\u9A8C\u6536");
      invariant(task.requiredDeliverableIds.length > 0 && task.requiredDeliverableIds.every((id) => accepted(s.deliverables.find((d) => d.id === id))), "\u5DF2\u9A8C\u6536\u4EFB\u52A1\u7F3A\u5C11\u5F53\u524D\u5DF2\u9A8C\u6536\u6210\u679C");
    }
  }
  const remaining = new Map(s.tasks.map((task) => [task.id, task.dependencyTaskIds.length]));
  const dependents = /* @__PURE__ */ new Map();
  for (const task of s.tasks) for (const id of task.dependencyTaskIds) dependents.set(id, [...dependents.get(id) ?? [], task.id]);
  const queue = [...remaining].filter(([, count]) => count === 0).map(([id]) => id);
  let visited = 0;
  for (let index = 0; index < queue.length; index++) {
    const id = queue[index];
    visited++;
    for (const child of dependents.get(id) ?? []) {
      remaining.set(child, remaining.get(child) - 1);
      if (remaining.get(child) === 0) queue.push(child);
    }
  }
  invariant(visited === s.tasks.length, "\u4EFB\u52A1\u4F9D\u8D56\u5B58\u5728\u5FAA\u73AF");
  const deliverableIds = /* @__PURE__ */ new Set();
  for (const d of s.deliverables) {
    identity(d, deliverableIds, "\u6210\u679C");
    project(d.projectId);
    string(d.title, "\u6210\u679C\u6807\u9898", 300);
    invariant(s.tasks.some((task) => task.id === d.taskId && task.projectId === d.projectId && task.requiredDeliverableIds.includes(d.id)), "\u6210\u679C\u6240\u5C5E\u4EFB\u52A1\u65E0\u6548");
    array(d.revisions, "\u6210\u679C\u7248\u672C", 200);
    let previous = 0;
    for (const revision of d.revisions) {
      object2(revision, "\u6210\u679C\u7248\u672C");
      number(revision.version, "\u6210\u679C\u4FEE\u8BA2\u7248\u672C");
      invariant(revision.version === previous + 1, "\u6210\u679C\u4FEE\u8BA2\u7248\u672C\u5FC5\u987B\u8FDE\u7EED");
      previous = revision.version;
      time(revision.createdAt);
      refs(revision.inputVersions, d.projectId);
      invariant(revision.content !== void 0 || revision.path !== void 0, "\u6210\u679C\u7248\u672C\u7F3A\u5C11\u5185\u5BB9\u6216\u8DEF\u5F84");
      if (revision.content !== void 0) string(revision.content, "\u6210\u679C\u5185\u5BB9", 1e5, true);
      if (revision.path !== void 0) {
        string(revision.path, "\u6210\u679C\u8DEF\u5F84", 2e3);
        invariant(!revision.path.startsWith("/") && !revision.path.includes("\\") && !revision.path.includes("\0") && !/^[A-Za-z]:/.test(revision.path) && !revision.path.split("/").includes(".."), "\u6210\u679C\u8DEF\u5F84\u5FC5\u987B\u5728\u9879\u76EE\u5185");
      }
      if (revision.mediaType !== void 0) string(revision.mediaType, "\u6210\u679C\u5A92\u4F53\u7C7B\u578B", 200);
      if (revision.producerRunId !== void 0) invariant(s.tasks.find((task) => task.id === d.taskId).attemptRunIds.includes(revision.producerRunId), "\u6210\u679C\u6765\u6E90\u6267\u884C\u65E0\u6548");
      array(revision.reviews, "\u6210\u679C\u9A8C\u6536\u5386\u53F2", 100);
      for (const review of revision.reviews) {
        object2(review, "\u6210\u679C\u9A8C\u6536");
        enumValue(review.decision, ["accepted", "rejected"], "\u6210\u679C\u9A8C\u6536\u7ED3\u8BBA");
        string(review.reviewer, "\u9A8C\u6536\u4EBA", 300);
        string(review.note, "\u9A8C\u6536\u5907\u6CE8", 2e4, true);
        time(review.at);
      }
      invariant(JSON.stringify(revision.review) === JSON.stringify(revision.reviews.at(-1)), "\u5F53\u524D\u9A8C\u6536\u7ED3\u8BBA\u4E0E\u5386\u53F2\u4E0D\u5339\u914D");
      if (revision.invalidatedAt !== void 0) {
        time(revision.invalidatedAt);
        string(revision.invalidationReason, "\u6210\u679C\u5931\u6548\u539F\u56E0");
      } else invariant(revision.invalidationReason === void 0, "\u5931\u6548\u539F\u56E0\u7F3A\u5C11\u65F6\u95F4");
    }
    if (accepted(d)) invariant(refsCurrent(current(d).inputVersions), "\u5F53\u524D\u5DF2\u9A8C\u6536\u6210\u679C\u5F15\u7528\u65E7\u8F93\u5165\u7248\u672C");
  }
  for (const run of state.runs) if (run.workTaskId !== void 0) {
    string(run.workTaskId, "\u5173\u8054\u9879\u76EE\u4EFB\u52A1", 200);
    invariant(!run.workflow && !run.parentRunId, "\u9879\u76EE\u4EFB\u52A1\u5C1D\u8BD5\u4E0D\u80FD\u540C\u65F6\u5C5E\u4E8E\u5DE5\u4F5C\u6D41\u6216\u59D4\u6D3E");
    invariant(s.tasks.some((task) => task.id === run.workTaskId && task.projectId === run.projectId && task.attemptRunIds.includes(run.id)), "\u6267\u884C\u5C1D\u8BD5\u7F3A\u5C11\u9879\u76EE\u4EFB\u52A1\u767B\u8BB0");
  }
  const eventIds = /* @__PURE__ */ new Set();
  for (const event of s.events) {
    object2(event, "\u9879\u76EE\u4E8B\u4EF6");
    string(event.id, "\u4E8B\u4EF6 ID", 200);
    invariant(!eventIds.has(event.id), "\u4E8B\u4EF6 ID \u91CD\u590D");
    eventIds.add(event.id);
    project(event.projectId);
    if (event.taskId !== void 0) invariant(s.tasks.some((task) => task.id === event.taskId && task.projectId === event.projectId), "\u4E8B\u4EF6\u4EFB\u52A1\u65E0\u6548");
    string(event.kind, "\u4E8B\u4EF6\u7C7B\u578B", 200);
    string(event.message, "\u4E8B\u4EF6\u5185\u5BB9", 2e4);
    time(event.at);
  }
  const receiptIds = /* @__PURE__ */ new Set();
  for (const receipt of s.receipts) {
    object2(receipt, "\u9879\u76EE\u547D\u4EE4\u56DE\u6267");
    string(receipt.id, "\u8BF7\u6C42 ID", 200);
    invariant(!receiptIds.has(receipt.id), "\u9879\u76EE\u547D\u4EE4\u8BF7\u6C42\u91CD\u590D");
    receiptIds.add(receipt.id);
    invariant(/^[a-f0-9]{64}$/.test(receipt.fingerprint), "\u9879\u76EE\u547D\u4EE4\u6458\u8981\u65E0\u6548");
    time(receipt.createdAt);
    invariant(receipt.result && typeof receipt.result === "object" && JSON.stringify(receipt.result).length <= 2e6, "\u9879\u76EE\u547D\u4EE4\u56DE\u6267\u7ED3\u679C\u65E0\u6548");
  }
  for (const brief of s.briefs) if (brief.status === "completed") {
    invariant(brief.requiredDeliverableIds.length > 0, "\u5DF2\u5B8C\u6210\u9879\u76EE\u7F3A\u5C11\u5FC5\u4EA4\u6210\u679C");
    invariant(s.tasks.filter((task) => task.projectId === brief.projectId).every((task) => ["accepted", "cancelled"].includes(task.status)), "\u5DF2\u5B8C\u6210\u9879\u76EE\u4ECD\u6709\u672A\u9A8C\u6536\u4EFB\u52A1");
    invariant(brief.requiredDeliverableIds.every((id) => {
      const d = s.deliverables.find((d2) => d2.id === id);
      return accepted(d) && refsCurrent(current(d).inputVersions) && s.tasks.find((task) => task.id === d.taskId)?.status === "accepted";
    }), "\u5DF2\u5B8C\u6210\u9879\u76EE\u5FC5\u4EA4\u6210\u679C\u5C1A\u672A\u9A8C\u6536");
  }
}

// src/domain/conversation-workflow.ts
function installationDefinition(state, instance) {
  const team = state.projectTeams?.find((entry) => entry.id === instance.projectTeamId && entry.projectId === instance.projectId);
  const workflow = team?.workflows.find((entry) => entry.id === instance.workflowId);
  invariant(team && workflow, "\u9879\u76EE\u5DE5\u4F5C\u6D41\u526F\u672C\u5DF2\u4E0D\u5B58\u5728\uFF0C\u8BF7\u68C0\u67E5\u9879\u76EE\u914D\u7F6E");
  return { team, workflow };
}
function validateConversationWorkflows(state) {
  const configuration = state.conversationWorkflows;
  if (configuration === void 0) {
    invariant(!state.runs.some((run) => run.conversationWorkflow), "\u5BF9\u8BDD\u5DE5\u4F5C\u6D41\u8FD0\u884C\u7F3A\u5C11\u914D\u7F6E");
    return;
  }
  invariant(configuration !== null && typeof configuration === "object" && !Array.isArray(configuration), "\u5BF9\u8BDD\u5DE5\u4F5C\u6D41\u914D\u7F6E\u65E0\u6548");
  for (const key of ["instances", "defaults", "selections"]) invariant(Array.isArray(configuration[key]), "\u5BF9\u8BDD\u5DE5\u4F5C\u6D41\u914D\u7F6E\u5217\u8868\u65E0\u6548");
  const ids = /* @__PURE__ */ new Set();
  const pairs = /* @__PURE__ */ new Set();
  for (const instance of configuration.instances) {
    invariant(instance !== null && typeof instance === "object", "\u5BF9\u8BDD\u5DE5\u4F5C\u6D41\u5B9E\u4F8B\u65E0\u6548");
    invariant(instance.definitionSource === void 0 || instance.definitionSource === "library", "\u5DE5\u4F5C\u6D41\u5B9A\u4E49\u6765\u6E90\u65E0\u6548");
    for (const key of ["id", "projectId", "workflowTemplateId", "sourceTeamId", "projectTeamId", "workflowId", "createdAt", "updatedAt"]) textField(instance[key], `\u5BF9\u8BDD\u5DE5\u4F5C\u6D41 ${key}`);
    invariant(!ids.has(instance.id), "\u5BF9\u8BDD\u5DE5\u4F5C\u6D41\u5B9E\u4F8B\u91CD\u590D");
    ids.add(instance.id);
    const pair = JSON.stringify([instance.projectId, instance.workflowTemplateId]);
    invariant(!pairs.has(pair), "\u540C\u9879\u76EE\u5DE5\u4F5C\u6D41\u91CD\u590D\u5B89\u88C5");
    pairs.add(pair);
    invariant(state.projects.some((project) => project.id === instance.projectId), "\u5BF9\u8BDD\u5DE5\u4F5C\u6D41\u9879\u76EE\u4E0D\u5B58\u5728");
    for (const key of ["version", "workflowTemplateVersion", "sourceTeamVersion"]) invariant(Number.isSafeInteger(instance[key]) && instance[key] > 0, "\u5BF9\u8BDD\u5DE5\u4F5C\u6D41\u7248\u672C\u65E0\u6548");
    invariant(Number.isFinite(Date.parse(instance.createdAt)) && Number.isFinite(Date.parse(instance.updatedAt)), "\u5BF9\u8BDD\u5DE5\u4F5C\u6D41\u65F6\u95F4\u65E0\u6548");
    const { team, workflow } = installationDefinition(state, instance);
    invariant(team.teamTemplateId === `conversation-workflow:${instance.workflowTemplateId}` && workflow.templateWorkflowId === instance.workflowTemplateId && workflow.templateWorkflowVersion === instance.workflowTemplateVersion, "\u5BF9\u8BDD\u5DE5\u4F5C\u6D41\u51BB\u7ED3\u526F\u672C\u4E0D\u5339\u914D");
    if (instance.currentStepId !== void 0) invariant(workflow.steps.some((step) => step.id === instance.currentStepId), "\u5BF9\u8BDD\u5DE5\u4F5C\u6D41\u5F53\u524D\u6B65\u9AA4\u4E0D\u5B58\u5728");
    invariant(Array.isArray(instance.completions), "\u5BF9\u8BDD\u5DE5\u4F5C\u6D41\u5B8C\u6210\u8BB0\u5F55\u65E0\u6548");
    const runs = /* @__PURE__ */ new Set();
    for (const completion of instance.completions) {
      invariant(completion !== null && typeof completion === "object" && !runs.has(completion.runId), "\u5BF9\u8BDD\u5DE5\u4F5C\u6D41\u5B8C\u6210\u8BB0\u5F55\u91CD\u590D");
      runs.add(completion.runId);
      invariant(workflow.steps.some((step) => step.id === completion.stepId), "\u5B8C\u6210\u8BB0\u5F55\u6B65\u9AA4\u4E0D\u5B58\u5728");
      const run = state.runs.find((entry) => entry.id === completion.runId);
      invariant(run?.projectId === instance.projectId && !run.parentRunId && run.status === "succeeded" && run.acceptance?.decision === "accepted" && run.conversationWorkflow?.instanceId === instance.id && run.conversationWorkflow.stepId === completion.stepId && run.employeeId === workflow.steps.find((step) => step.id === completion.stepId)?.employeeId && completion.acceptedAt === run.acceptance.at && (run.artifacts.length > 0 || Boolean(run.output?.trim())), "\u5B8C\u6210\u8BB0\u5F55\u5FC5\u987B\u5F15\u7528\u8D1F\u8D23\u4EBA\u5DF2\u9A8C\u6536\u4EA4\u4ED8");
      invariant(Number.isFinite(Date.parse(completion.acceptedAt)), "\u6B65\u9AA4\u9A8C\u6536\u65F6\u95F4\u65E0\u6548");
      if (completion.invalidatedAt !== void 0) {
        invariant(Number.isFinite(Date.parse(completion.invalidatedAt)), "\u6B65\u9AA4\u5931\u6548\u65F6\u95F4\u65E0\u6548");
        textField(completion.invalidationReason, "\u6B65\u9AA4\u5931\u6548\u539F\u56E0");
      } else invariant(completion.invalidationReason === void 0, "\u6B65\u9AA4\u5931\u6548\u539F\u56E0\u7F3A\u5C11\u65F6\u95F4");
    }
  }
  const projects = /* @__PURE__ */ new Set();
  for (const entry of configuration.defaults) {
    invariant(entry !== null && typeof entry === "object", "\u9879\u76EE\u9ED8\u8BA4\u5DE5\u4F5C\u6D41\u65E0\u6548");
    textField(entry.projectId, "\u9ED8\u8BA4\u5DE5\u4F5C\u6D41\u9879\u76EE");
    invariant(!projects.has(entry.projectId) && configuration.instances.some((instance) => instance.id === entry.instanceId && instance.projectId === entry.projectId), "\u9879\u76EE\u9ED8\u8BA4\u5DE5\u4F5C\u6D41\u91CD\u590D\u6216\u5F52\u5C5E\u65E0\u6548");
    projects.add(entry.projectId);
  }
  const sessions = /* @__PURE__ */ new Set();
  for (const entry of configuration.selections) {
    invariant(entry !== null && typeof entry === "object", "\u5BF9\u8BDD\u5DE5\u4F5C\u6D41\u9009\u62E9\u65E0\u6548");
    textField(entry.projectId, "\u5BF9\u8BDD\u9879\u76EE");
    textField(entry.sessionId, "\u5BF9\u8BDD ID");
    invariant(!sessions.has(entry.sessionId) && state.projects.some((project) => project.id === entry.projectId), "\u5BF9\u8BDD\u9009\u62E9\u91CD\u590D\u6216\u9879\u76EE\u4E0D\u5B58\u5728");
    sessions.add(entry.sessionId);
    invariant(entry.instanceId === null || configuration.instances.some((instance) => instance.id === entry.instanceId && instance.projectId === entry.projectId), "\u5BF9\u8BDD\u5DE5\u4F5C\u6D41\u9009\u62E9\u4E0D\u80FD\u8DE8\u9879\u76EE");
  }
  for (const run of state.runs) if (run.conversationWorkflow) {
    invariant(!run.workflow && !run.workTaskId, "\u5BF9\u8BDD\u5DE5\u4F5C\u6D41\u4E0D\u80FD\u6DF7\u7528\u5176\u4ED6\u6267\u884C\u5668");
    const instance = configuration.instances.find((entry) => entry.id === run.conversationWorkflow.instanceId && entry.projectId === run.projectId);
    invariant(instance, "\u8FD0\u884C\u7684\u5BF9\u8BDD\u5DE5\u4F5C\u6D41\u5F52\u5C5E\u65E0\u6548");
    const { team, workflow } = installationDefinition(state, instance);
    invariant(team.members.some((member) => member.employeeId === run.employeeId) && workflow.steps.some((step) => step.id === run.conversationWorkflow.stepId), "\u8FD0\u884C\u7684\u5BF9\u8BDD\u5DE5\u4F5C\u6D41\u6B65\u9AA4\u6216\u4EBA\u5458\u65E0\u6548");
    if (!run.parentRunId) invariant(workflow.steps.find((step) => step.id === run.conversationWorkflow.stepId)?.employeeId === run.employeeId, "\u5BF9\u8BDD\u5DE5\u4F5C\u6D41\u8FD0\u884C\u8D1F\u8D23\u4EBA\u4E0D\u5339\u914D");
    else {
      const parent = state.runs.find((entry) => entry.id === run.parentRunId);
      invariant(parent?.conversationWorkflow?.instanceId === instance.id && parent.conversationWorkflow.stepId === run.conversationWorkflow.stepId, "\u5BF9\u8BDD\u5DE5\u4F5C\u6D41\u5B50\u4EFB\u52A1\u94FE\u63A5\u4E0D\u5339\u914D");
    }
  }
}

// src/domain/conversation-employee.ts
function validateTemporaryEmployeeTurnKey(sessionId, turnKey) {
  textField(sessionId, "\u4E34\u65F6\u5458\u5DE5\u5BF9\u8BDD");
  textField(turnKey, "\u4E34\u65F6\u5458\u5DE5\u539F\u751F\u8F6E\u6B21");
  const sequence = turnKey.startsWith(`${sessionId}:`) ? turnKey.slice(sessionId.length + 1) : "";
  invariant(/^(0|[1-9]\d*)$/.test(sequence) && Number.isSafeInteger(Number(sequence)), "\u4E34\u65F6\u5458\u5DE5\u539F\u751F\u8F6E\u6B21\u4E0D\u5C5E\u4E8E\u5F53\u524D\u5BF9\u8BDD");
}
function validateConversationEmployees(state) {
  if (state.conversationEmployees !== void 0) {
    invariant(Array.isArray(state.conversationEmployees), "\u5E38\u9A7B\u5458\u5DE5\u914D\u7F6E\u5FC5\u987B\u4E3A\u6570\u7EC4");
    const sessions = /* @__PURE__ */ new Set();
    for (const binding of state.conversationEmployees) {
      invariant(binding && typeof binding === "object" && !Array.isArray(binding), "\u5E38\u9A7B\u5458\u5DE5\u914D\u7F6E\u5FC5\u987B\u4E3A\u5BF9\u8C61");
      for (const field of ["projectId", "sessionId", "employeeId"]) textField(binding[field], `\u5E38\u9A7B\u5458\u5DE5 ${field}`);
      invariant(!sessions.has(binding.sessionId), "\u5E38\u9A7B\u5458\u5DE5\u5BF9\u8BDD\u91CD\u590D");
      sessions.add(binding.sessionId);
      invariant(state.projects.some((project) => project.id === binding.projectId), "\u5E38\u9A7B\u5458\u5DE5\u9879\u76EE\u4E0D\u5B58\u5728");
      invariant(state.employees.some((employee) => employee.id === binding.employeeId && employee.projectId === binding.projectId), "\u5E38\u9A7B\u5458\u5DE5\u4E0D\u5C5E\u4E8E\u5F53\u524D\u9879\u76EE");
      invariant(binding.mode === "consult" || binding.mode === "execute", "\u5E38\u9A7B\u5458\u5DE5\u6A21\u5F0F\u65E0\u6548");
      invariant(Number.isSafeInteger(binding.version) && binding.version > 0, "\u5E38\u9A7B\u5458\u5DE5\u7248\u672C\u65E0\u6548");
      for (const field of ["createdAt", "updatedAt"]) invariant(typeof binding[field] === "string" && Number.isFinite(Date.parse(binding[field])), "\u5E38\u9A7B\u5458\u5DE5\u65F6\u95F4\u65E0\u6548");
    }
  }
  for (const run of state.runs) if (run.conversationEmployee !== void 0) {
    const link = run.conversationEmployee;
    invariant(link && typeof link === "object" && !Array.isArray(link), "\u5E38\u9A7B\u5458\u5DE5\u5DE5\u4F5C\u8BB0\u5F55\u65E0\u6548");
    textField(link.sessionId, "\u5E38\u9A7B\u5458\u5DE5\u5DE5\u4F5C\u5BF9\u8BDD");
    invariant(link.mode === "consult" || link.mode === "execute", "\u5E38\u9A7B\u5458\u5DE5\u5DE5\u4F5C\u6A21\u5F0F\u65E0\u6548");
    if (link.invocation === "temporary") {
      validateTemporaryEmployeeTurnKey(link.sessionId, link.turnKey);
      invariant(link.mode === "execute" && Number.isSafeInteger(link.employeeVersion) && link.employeeVersion > 0, "\u4E34\u65F6\u5458\u5DE5\u5DE5\u4F5C\u7248\u672C\u6216\u6A21\u5F0F\u65E0\u6548");
      invariant(run.employeeSnapshot.version === link.employeeVersion, "\u4E34\u65F6\u5458\u5DE5\u5DE5\u4F5C\u5FEB\u7167\u7248\u672C\u4E0D\u4E00\u81F4");
      invariant(!run.parentRunId, "\u4E34\u65F6\u5458\u5DE5\u5DE5\u4F5C\u5FC5\u987B\u7531\u539F\u751F\u5BF9\u8BDD\u53D1\u8D77");
    } else {
      invariant(link.invocation === void 0 || link.invocation === "resident", "\u5458\u5DE5\u5DE5\u4F5C\u8C03\u7528\u65B9\u5F0F\u65E0\u6548");
      invariant(Number.isSafeInteger(link.bindingVersion) && link.bindingVersion > 0, "\u5E38\u9A7B\u5458\u5DE5\u5DE5\u4F5C\u7ED1\u5B9A\u7248\u672C\u65E0\u6548");
    }
    invariant(!run.conversationWorkflow && !run.workflow && !run.workTaskId, "\u5E38\u9A7B\u5458\u5DE5\u5DE5\u4F5C\u4E0D\u80FD\u6DF7\u7528\u5DE5\u4F5C\u6D41\u6216\u4EFB\u52A1");
    invariant(run.sessionId === void 0 || run.sessionId === link.sessionId, "\u5E38\u9A7B\u5458\u5DE5\u5DE5\u4F5C\u5BF9\u8BDD\u4E0D\u4E00\u81F4");
  }
}

// src/domain/validation.ts
function object3(value, label) {
  invariant(value !== null && typeof value === "object" && !Array.isArray(value), `${label} \u5FC5\u987B\u4E3A\u5BF9\u8C61`);
}
function list2(value, label) {
  invariant(Array.isArray(value), `${label} \u5FC5\u987B\u4E3A\u6570\u7EC4`);
}
function strings3(value, label) {
  list2(value, label);
  value.forEach((v) => textField(v, label));
}
function bool(value, label) {
  invariant(typeof value === "boolean", `${label} \u5FC5\u987B\u4E3A\u5E03\u5C14\u503C`);
}
function integer3(value, label, min = 0, max = Number.MAX_SAFE_INTEGER) {
  invariant(Number.isSafeInteger(value) && value >= min && value <= max, `${label} \u8D85\u51FA\u6709\u6548\u6574\u6570\u8303\u56F4`);
}
function oneOf(value, values, label) {
  invariant(typeof value === "string" && values.includes(value), `${label} \u65E0\u6548`);
}
function timestamp(value, label) {
  textField(value, label);
  invariant(Number.isFinite(Date.parse(value)), `${label} \u65E0\u6548`);
}
function identity2(value, label) {
  object3(value, label);
  textField(value.id, `${label}.id`);
  timestamp(value.createdAt, `${label}.createdAt`);
  timestamp(value.updatedAt, `${label}.updatedAt`);
}
function validateRelativePath(path, label = "\u8DEF\u5F84") {
  textField(path, label);
  invariant(!path.startsWith("/") && !path.includes("\\") && !path.includes("\0") && !/^[A-Za-z]:/.test(path) && !path.split("/").includes(".."), `${label} \u5FC5\u987B\u4E3A\u9879\u76EE\u5185\u76F8\u5BF9\u8DEF\u5F84`);
}
function validateModules(value, ready = false) {
  object3(value, "\u4E03\u6A21\u5757");
  const r = value.responsibilities;
  object3(r, "\u5C97\u4F4D\u804C\u8D23");
  textField(r.mission, "\u5C97\u4F4D\u4F7F\u547D", !ready);
  strings3(r.duties, "\u5C97\u4F4D\u804C\u8D23");
  strings3(r.boundaries, "\u804C\u8D23\u8FB9\u754C");
  if (ready) invariant(r.duties.length > 0, "\u53EF\u8FD0\u884C\u5458\u5DE5\u81F3\u5C11\u9700\u8981\u4E00\u9879\u5C97\u4F4D\u804C\u8D23");
  const c = value.capabilities;
  object3(c, "\u80FD\u529B\u7EC4\u5408");
  list2(c.skills, "\u6280\u80FD");
  list2(c.tools, "\u5DE5\u5177");
  for (const s of c.skills) {
    object3(s, "\u6280\u80FD");
    textField(s.id, "\u6280\u80FD ID");
    textField(s.name, "\u6280\u80FD\u540D\u79F0");
    textField(s.description, "\u6280\u80FD\u63CF\u8FF0", true);
    if (s.usage !== void 0) oneOf(s.usage, ["required", "preferred"], "\u6280\u80FD\u4F7F\u7528\u65B9\u5F0F");
    if (s.useWhen !== void 0) textField(s.useWhen, "\u6280\u80FD\u9002\u7528\u573A\u666F", true);
  }
  for (const t of c.tools) {
    object3(t, "\u5DE5\u5177");
    textField(t.id, "\u5DE5\u5177 ID");
    textField(t.description, "\u5DE5\u5177\u63CF\u8FF0", true);
    if (t.useWhen !== void 0) textField(t.useWhen, "\u5DE5\u5177\u9002\u7528\u573A\u666F", true);
  }
  for (const [key, label] of [["plugins", "\u4F18\u5148\u63D2\u4EF6"], ["mcps", "\u4F18\u5148 MCP"]]) {
    if (c[key] === void 0) continue;
    const entries = c[key];
    list2(entries, label);
    const ids = /* @__PURE__ */ new Set();
    for (const entry of entries) {
      object3(entry, label);
      for (const field of Object.keys(entry)) invariant(["id", "name", "description"].includes(field), `${label} \u5305\u542B\u672A\u652F\u6301\u7684\u5B57\u6BB5\uFF1A${field}`);
      textField(entry.id, `${label} ID`);
      textField(entry.name, `${label}\u540D\u79F0`);
      textField(entry.description, `${label}\u63CF\u8FF0`, true);
      invariant(!ids.has(entry.id), `${label} ID \u91CD\u590D`);
      ids.add(entry.id);
    }
  }
  const m = value.model;
  object3(m, "\u6A21\u578B\u914D\u7F6E");
  oneOf(m.mode, ["inherit", "override"], "\u6A21\u578B\u6A21\u5F0F");
  for (const key of ["provider", "model", "reasoningEffort"]) if (m[key] !== void 0) textField(m[key], `\u6A21\u578B ${key}`);
  if (m.mode === "override") {
    textField(m.provider, "\u6A21\u578B provider");
    textField(m.model, "\u6A21\u578B\u540D\u79F0");
  }
  invariant(!("apiKey" in m) && !("token" in m), "\u6A21\u578B\u914D\u7F6E\u4E0D\u80FD\u4FDD\u5B58\u5BC6\u94A5");
  const k = value.knowledge;
  object3(k, "\u77E5\u8BC6\u4E0E\u8BB0\u5FC6");
  list2(k.sources, "\u77E5\u8BC6\u6765\u6E90");
  bool(k.projectMemory, "\u9879\u76EE\u8BB0\u5FC6");
  bool(k.employeeMemory, "\u5458\u5DE5\u8BB0\u5FC6");
  oneOf(k.memoryWritePolicy, ["explicit-only"], "\u8BB0\u5FC6\u5199\u5165\u7B56\u7565");
  for (const s of k.sources) {
    object3(s, "\u77E5\u8BC6\u6765\u6E90");
    textField(s.id, "\u77E5\u8BC6 ID");
    textField(s.title, "\u77E5\u8BC6\u6807\u9898");
    oneOf(s.kind, ["project-file", "url", "text"], "\u77E5\u8BC6\u7C7B\u578B");
    textField(s.value, "\u77E5\u8BC6\u5185\u5BB9");
    if (s.kind === "project-file") validateRelativePath(s.value);
    if (s.kind === "url") invariant(/^https?:\/\//.test(s.value), "\u77E5\u8BC6\u94FE\u63A5\u5FC5\u987B\u4F7F\u7528 HTTP(S)");
  }
  const p = value.permissions;
  object3(p, "\u6743\u9650");
  strings3(p.allowedTools, "\u5DE5\u5177\u767D\u540D\u5355");
  strings3(p.readPaths, "\u8BFB\u53D6\u8DEF\u5F84");
  strings3(p.writePaths, "\u5199\u5165\u8DEF\u5F84");
  p.readPaths.forEach((v) => validateRelativePath(v));
  p.writePaths.forEach((v) => validateRelativePath(v));
  bool(p.allowShell, "shell \u6743\u9650");
  bool(p.allowNetwork, "\u7F51\u7EDC\u6743\u9650");
  const co = value.collaboration;
  object3(co, "\u534F\u4F5C\u89C4\u5219");
  bool(co.canDelegate, "\u59D4\u6D3E\u5F00\u5173");
  strings3(co.allowedTemplateIds, "\u53EF\u59D4\u6D3E\u6A21\u677F");
  integer3(co.maxDepth, "\u59D4\u6D3E\u6DF1\u5EA6", 0, 16);
  integer3(co.maxConcurrent, "\u5E76\u53D1\u6570", 1, 32);
  strings3(co.escalationRules, "\u5347\u7EA7\u89C4\u5219");
  const d = value.delivery;
  object3(d, "\u4EA4\u4ED8\u6807\u51C6");
  strings3(d.requiredArtifacts, "\u4EA4\u4ED8\u7269");
  strings3(d.acceptanceCriteria, "\u9A8C\u6536\u6807\u51C6");
  bool(d.reviewRequired, "\u9700\u8981\u9A8C\u6536");
}
function validateHierarchy(nodes, label) {
  const parents = /* @__PURE__ */ new Map();
  for (const n of nodes) {
    invariant(!parents.has(n.id), `${label} ID \u91CD\u590D`);
    parents.set(n.id, n.parent);
  }
  for (const node of nodes) {
    const seen = /* @__PURE__ */ new Set();
    let current2 = node.id;
    while (current2 !== void 0) {
      invariant(parents.has(current2), `${label} \u4E0A\u7EA7\u4E0D\u5B58\u5728`);
      invariant(!seen.has(current2), `${label} \u6C47\u62A5\u5173\u7CFB\u5B58\u5728\u5FAA\u73AF`);
      seen.add(current2);
      current2 = parents.get(current2);
    }
  }
}
function validateState(value) {
  object3(value, "\u5B58\u50A8");
  invariant(value.schemaVersion === 1, "\u4E0D\u652F\u6301\u7684\u5B58\u50A8\u683C\u5F0F\u7248\u672C");
  integer3(value.revision, "revision");
  for (const key of ["templates", "teams", "projects", "employees", "memories", "runs"]) {
    list2(value[key], key);
    const ids = /* @__PURE__ */ new Set();
    for (const entry of value[key]) {
      identity2(entry, key);
      invariant(!ids.has(entry.id), `${key} ID \u91CD\u590D`);
      ids.add(entry.id);
    }
  }
  const state = value;
  if (state.workflowTemplates !== void 0) validateWorkflowTemplates(state.workflowTemplates);
  for (const workflow of state.workflowTemplates ?? []) for (const member of workflow.team?.members ?? []) invariant(state.templates.some((template) => template.id === member.templateId), "\u5DE5\u4F5C\u6D41\u56E2\u961F\u6210\u5458\u7684\u6A21\u677F\u4E0D\u5B58\u5728");
  if (state.importReceipts !== void 0) {
    list2(state.importReceipts, "\u5BFC\u5165\u56DE\u6267");
    const requests = /* @__PURE__ */ new Set();
    for (const receipt of state.importReceipts) {
      object3(receipt, "\u5BFC\u5165\u56DE\u6267");
      textField(receipt.requestId, "\u5BFC\u5165\u8BF7\u6C42");
      invariant(!requests.has(receipt.requestId), "\u5BFC\u5165\u8BF7\u6C42\u91CD\u590D");
      requests.add(receipt.requestId);
      textField(receipt.fingerprint, "\u5BFC\u5165\u6458\u8981");
      invariant(/^[a-f0-9]{64}$/.test(receipt.fingerprint), "\u5BFC\u5165\u6458\u8981\u65E0\u6548");
      timestamp(receipt.createdAt, "\u5BFC\u5165\u65F6\u95F4");
      object3(receipt.result, "\u5BFC\u5165\u7ED3\u679C");
      textField(receipt.result.rootId, "\u5BFC\u5165\u6839\u5BF9\u8C61");
      oneOf(receipt.result.scope, ["template", "project"], "\u5BFC\u5165\u8303\u56F4");
      oneOf(receipt.result.kind, ["employee", "team", "workflow"], "\u5BFC\u5165\u7C7B\u578B");
      for (const key of ["templateIds", "teamIds", "workflowTemplateIds", "employeeIds", "projectTeamIds", "warnings"]) strings3(receipt.result[key], key);
    }
  }
  if (state.staffingBatches !== void 0) {
    list2(state.staffingBatches, "\u521B\u5EFA\u8BF7\u6C42\u8BB0\u5F55");
    const requests = /* @__PURE__ */ new Set();
    for (const receipt of state.staffingBatches) {
      object3(receipt, "\u521B\u5EFA\u8BF7\u6C42\u8BB0\u5F55");
      textField(receipt.requestId, "\u521B\u5EFA\u8BF7\u6C42\u6807\u8BC6");
      invariant(!requests.has(receipt.requestId), "\u521B\u5EFA\u8BF7\u6C42\u6807\u8BC6\u91CD\u590D");
      requests.add(receipt.requestId);
      textField(receipt.projectId, "\u521B\u5EFA\u8BF7\u6C42\u9879\u76EE");
      invariant(state.projects.some((project) => project.id === receipt.projectId), "\u521B\u5EFA\u8BF7\u6C42\u9879\u76EE\u4E0D\u5B58\u5728");
      textField(receipt.fingerprint, "\u521B\u5EFA\u8BF7\u6C42\u6458\u8981");
      invariant(/^[a-f0-9]{64}$/.test(receipt.fingerprint), "\u521B\u5EFA\u8BF7\u6C42\u6458\u8981\u65E0\u6548");
      strings3(receipt.employeeIds, "\u5DF2\u521B\u5EFA\u5458\u5DE5");
      invariant(receipt.employeeIds.length > 0 && new Set(receipt.employeeIds).size === receipt.employeeIds.length, "\u521B\u5EFA\u8BF7\u6C42\u5458\u5DE5\u6807\u8BC6\u65E0\u6548");
      timestamp(receipt.createdAt, "\u521B\u5EFA\u8BF7\u6C42\u65F6\u95F4");
    }
  }
  for (const t of state.templates) {
    textField(t.name, "\u6A21\u677F\u540D\u79F0");
    textField(t.description, "\u6A21\u677F\u63CF\u8FF0", true);
    integer3(t.version, "\u6A21\u677F\u7248\u672C", 1);
    oneOf(t.status, ["draft", "ready", "archived"], "\u6A21\u677F\u72B6\u6001");
    validateModules(t.modules, t.status === "ready");
  }
  for (const t of state.teams) {
    textField(t.name, "\u56E2\u961F\u540D\u79F0");
    textField(t.description, "\u56E2\u961F\u63CF\u8FF0", true);
    integer3(t.version, "\u56E2\u961F\u7248\u672C", 1);
    list2(t.members, "\u56E2\u961F\u6210\u5458");
    for (const m of t.members) {
      object3(m, "\u56E2\u961F\u6210\u5458");
      textField(m.memberId, "\u6210\u5458 ID");
      textField(m.templateId, "\u6210\u5458\u6A21\u677F");
      invariant(state.templates.some((t2) => t2.id === m.templateId), "\u56E2\u961F\u5F15\u7528\u7684\u6A21\u677F\u4E0D\u5B58\u5728");
      if (m.name !== void 0) textField(m.name, "\u6210\u5458\u540D\u79F0");
      if (m.reportsTo !== void 0) textField(m.reportsTo, "\u4E0A\u7EA7\u6210\u5458");
    }
    validateHierarchy(t.members.map((m) => ({ id: m.memberId, ...m.reportsTo ? { parent: m.reportsTo } : {} })), "\u56E2\u961F");
  }
  for (const employee of state.employees) if (employee.legacyTeamKnowledgeEnabled !== void 0) bool(employee.legacyTeamKnowledgeEnabled, "\u5386\u53F2\u56E2\u961F\u8D44\u6599\u7BA1\u7406\u5458\u5F00\u5173");
  for (const team of state.teams) if (team.knowledgeEnabled !== void 0) bool(team.knowledgeEnabled, "\u8D44\u6599\u7BA1\u7406\u5458\u5F00\u5173");
  for (const team of state.teams) if (team.workflows !== void 0) {
    validateWorkflows(team.workflows, "memberId", new Set(team.members.map((member) => member.memberId)));
    for (const flow of team.workflows) {
      if (flow.sourceTemplateId !== void 0) textField(flow.sourceTemplateId, "\u6765\u6E90\u901A\u7528\u5DE5\u4F5C\u6D41");
      if (flow.sourceTemplateVersion !== void 0) integer3(flow.sourceTemplateVersion, "\u6765\u6E90\u5DE5\u4F5C\u6D41\u7248\u672C", 1);
    }
  }
  for (const p of state.projects) {
    textField(p.name, "\u9879\u76EE\u540D\u79F0");
    textField(p.rootPath, "\u9879\u76EE\u76EE\u5F55");
    invariant(/^(?:\/|[A-Za-z]:[\\/]|\\\\[^\\]+\\[^\\]+)/.test(p.rootPath), "\u9879\u76EE\u76EE\u5F55\u5FC5\u987B\u4E3A\u7EDD\u5BF9\u8DEF\u5F84");
  }
  for (const e of state.employees) {
    textField(e.name, "\u5458\u5DE5\u540D\u79F0");
    textField(e.templateId, "\u5458\u5DE5\u6A21\u677F");
    textField(e.templateName, "\u6A21\u677F\u540D\u79F0");
    integer3(e.version, "\u5458\u5DE5\u7248\u672C", 1);
    integer3(e.templateVersion, "\u5458\u5DE5\u6A21\u677F\u7248\u672C", 1);
    invariant(state.projects.some((p) => p.id === e.projectId), "\u5458\u5DE5\u9879\u76EE\u4E0D\u5B58\u5728");
    oneOf(e.status, ["active", "paused"], "\u5458\u5DE5\u72B6\u6001");
    validateModules(e.modules, e.status === "active");
    if (e.managerId !== void 0) textField(e.managerId, "\u5458\u5DE5\u4E0A\u7EA7");
    if (e.teamInstanceId !== void 0) textField(e.teamInstanceId, "\u56E2\u961F\u5B9E\u4F8B");
    if (e.importReview !== void 0) {
      object3(e.importReview, "\u5BFC\u5165\u590D\u6838");
      timestamp(e.importReview.importedAt, "\u5BFC\u5165\u65F6\u95F4");
      validateModules({ ...e.modules, permissions: e.importReview.requestedPermissions });
    }
  }
  for (const p of state.projects) validateHierarchy(state.employees.filter((e) => e.projectId === p.id).map((e) => ({ id: e.id, ...e.managerId ? { parent: e.managerId } : {} })), "\u9879\u76EE\u5458\u5DE5");
  if (state.projectTeams !== void 0) {
    list2(state.projectTeams, "\u9879\u76EE\u56E2\u961F");
    const ids = /* @__PURE__ */ new Set();
    const installations = /* @__PURE__ */ new Set();
    const assigned = /* @__PURE__ */ new Set();
    for (const team of state.projectTeams) {
      identity2(team, "\u9879\u76EE\u56E2\u961F");
      textField(team.projectId, "\u56E2\u961F\u9879\u76EE");
      textField(team.teamTemplateId, "\u6765\u6E90\u56E2\u961F");
      textField(team.name, "\u56E2\u961F\u540D\u79F0");
      integer3(team.teamTemplateVersion, "\u56E2\u961F\u6A21\u677F\u7248\u672C", 1);
      if (team.version !== void 0) integer3(team.version, "\u9879\u76EE\u56E2\u961F\u7248\u672C", 1);
      if (team.knowledgeEnabled !== void 0) bool(team.knowledgeEnabled, "\u8D44\u6599\u7BA1\u7406\u5458\u5F00\u5173");
      if (team.status !== void 0) oneOf(team.status, ["active", "cancelled"], "\u9879\u76EE\u56E2\u961F\u72B6\u6001");
      invariant(!ids.has(team.id), "\u9879\u76EE\u56E2\u961F ID \u91CD\u590D");
      ids.add(team.id);
      const key = JSON.stringify([team.projectId, team.teamTemplateId]);
      invariant(!installations.has(key), "\u6B64\u9879\u76EE\u5DF2\u7ECF\u914D\u7F6E\u8BE5\u56E2\u961F");
      installations.add(key);
      invariant(state.projects.some((project) => project.id === team.projectId), "\u56E2\u961F\u9879\u76EE\u4E0D\u5B58\u5728");
      list2(team.members, "\u9879\u76EE\u56E2\u961F\u6210\u5458");
      invariant(team.members.length > 0, "\u9879\u76EE\u56E2\u961F\u4E0D\u80FD\u4E3A\u7A7A");
      const memberIds = /* @__PURE__ */ new Set();
      const employeeIds = /* @__PURE__ */ new Set();
      for (const member of team.members) {
        object3(member, "\u9879\u76EE\u56E2\u961F\u6210\u5458");
        textField(member.memberId, "\u56E2\u961F\u6210\u5458");
        textField(member.employeeId, "\u9879\u76EE\u5458\u5DE5");
        invariant(!memberIds.has(member.memberId) && !assigned.has(member.employeeId), "\u9879\u76EE\u56E2\u961F\u6210\u5458\u91CD\u590D");
        memberIds.add(member.memberId);
        employeeIds.add(member.employeeId);
        assigned.add(member.employeeId);
        invariant(state.employees.some((employee) => employee.id === member.employeeId && employee.projectId === team.projectId && employee.teamInstanceId === team.id), "\u56E2\u961F\u5458\u5DE5\u5FC5\u987B\u5C5E\u4E8E\u5F53\u524D\u9879\u76EE\u56E2\u961F");
      }
      validateWorkflows(team.workflows, "employeeId", employeeIds);
      if (team.status === "cancelled") {
        timestamp(team.cancelledAt, "\u56E2\u961F\u53D6\u6D88\u65F6\u95F4");
        strings3(team.resumeEmployeeIds, "\u6062\u590D\u5458\u5DE5");
        invariant(new Set(team.resumeEmployeeIds).size === team.resumeEmployeeIds.length && team.resumeEmployeeIds.every((id) => employeeIds.has(id)), "\u56E2\u961F\u6062\u590D\u5458\u5DE5\u65E0\u6548");
        invariant(team.members.every((member) => state.employees.find((employee) => employee.id === member.employeeId)?.status === "paused"), "\u56E2\u961F\u5DF2\u53D6\u6D88\uFF0C\u8BF7\u5148\u6062\u590D\u56E2\u961F\u518D\u542F\u7528\u5458\u5DE5");
        invariant(!state.workflowRuns?.some((flow) => flow.projectTeamId === team.id && !["succeeded", "cancelled"].includes(flow.status)), "\u53D6\u6D88\u56E2\u961F\u5FC5\u987B\u540C\u65F6\u505C\u6B62\u5DE5\u4F5C\u6D41");
      } else invariant(team.cancelledAt === void 0 && team.resumeEmployeeIds === void 0, "\u6D3B\u52A8\u56E2\u961F\u4E0D\u80FD\u4FDD\u7559\u53D6\u6D88\u72B6\u6001");
    }
  }
  for (const m of state.memories) {
    textField(m.title, "\u8BB0\u5FC6\u6807\u9898");
    textField(m.content, "\u8BB0\u5FC6\u5185\u5BB9");
    integer3(m.version, "\u8BB0\u5FC6\u7248\u672C", 1);
    timestamp(m.verifiedAt, "\u8BB0\u5FC6\u6838\u9A8C\u65F6\u95F4");
    invariant(state.projects.some((p) => p.id === m.projectId), "\u8BB0\u5FC6\u9879\u76EE\u4E0D\u5B58\u5728");
    oneOf(m.scope, ["project", "employee"], "\u8BB0\u5FC6\u8303\u56F4");
    if (m.scope === "employee") invariant(state.employees.some((e) => e.id === m.employeeId && e.projectId === m.projectId), "\u5458\u5DE5\u8BB0\u5FC6\u4E0D\u80FD\u8DE8\u9879\u76EE");
    else invariant(m.employeeId === void 0, "\u9879\u76EE\u8BB0\u5FC6\u4E0D\u80FD\u6307\u5B9A\u79C1\u6709\u5458\u5DE5");
    object3(m.source, "\u8BB0\u5FC6\u6765\u6E90");
    oneOf(m.source.kind, ["user-confirmed", "project-file", "accepted-artifact"], "\u8BB0\u5FC6\u6765\u6E90\u7C7B\u578B");
    if (m.source.kind === "user-confirmed") textField(m.source.reference, "\u7528\u6237\u786E\u8BA4\u4F9D\u636E");
    else if (m.source.kind === "project-file") validateRelativePath(m.source.path, "\u8BB0\u5FC6\u6765\u6E90\u6587\u4EF6");
    else {
      const source = m.source;
      textField(source.runId, "\u6765\u6E90\u4EFB\u52A1");
      textField(source.artifactId, "\u6765\u6E90\u4EA4\u4ED8\u7269");
      const run = state.runs.find((r) => r.id === source.runId);
      invariant(run?.projectId === m.projectId && run.status === "succeeded" && run.acceptance?.decision === "accepted" && run.artifacts.some((a) => a.id === source.artifactId), "\u8BB0\u5FC6\u5FC5\u987B\u5F15\u7528\u672C\u9879\u76EE\u5DF2\u9A8C\u6536\u4EA4\u4ED8\u7269");
    }
  }
  for (const r of state.runs) {
    textField(r.request, "\u5DE5\u4F5C\u8BF7\u6C42");
    integer3(r.version, "\u5DE5\u4F5C\u7248\u672C", 1);
    oneOf(r.status, ["queued", "running", "blocked", "awaiting-review", "succeeded", "failed", "cancelled"], "\u5DE5\u4F5C\u72B6\u6001");
    invariant(state.employees.some((e) => e.id === r.employeeId && e.projectId === r.projectId), "\u5DE5\u4F5C\u6240\u5C5E\u5458\u5DE5\u6216\u9879\u76EE\u65E0\u6548");
    identity2(r.employeeSnapshot, "\u5458\u5DE5\u5FEB\u7167");
    invariant(r.employeeSnapshot.id === r.employeeId && r.employeeSnapshot.projectId === r.projectId, "\u5DE5\u4F5C\u5458\u5DE5\u5FEB\u7167\u4E0D\u5339\u914D");
    validateModules(r.employeeSnapshot.modules, true);
    integer3(r.employeeSnapshot.version, "\u5FEB\u7167\u7248\u672C", 1);
    if (r.parentRunId !== void 0) invariant(r.parentRunId !== r.id && state.runs.some((p) => p.id === r.parentRunId && p.projectId === r.projectId), "\u7236\u5DE5\u4F5C\u4E0D\u80FD\u8DE8\u9879\u76EE\u6216\u6307\u5411\u81EA\u8EAB");
    list2(r.artifacts, "\u4EA4\u4ED8\u7269");
    const ids = /* @__PURE__ */ new Set();
    for (const a of r.artifacts) {
      object3(a, "\u4EA4\u4ED8\u7269");
      textField(a.id, "\u4EA4\u4ED8\u7269 ID");
      invariant(!ids.has(a.id), "\u4EA4\u4ED8\u7269 ID \u91CD\u590D");
      ids.add(a.id);
      textField(a.title, "\u4EA4\u4ED8\u7269\u6807\u9898");
      invariant(a.path !== void 0 || a.content !== void 0, "\u4EA4\u4ED8\u7269\u9700\u8981\u6587\u4EF6\u8DEF\u5F84\u6216\u6587\u672C\u5185\u5BB9");
      if (a.path !== void 0) validateRelativePath(a.path, "\u4EA4\u4ED8\u7269\u8DEF\u5F84");
      if (a.content !== void 0) textField(a.content, "\u4EA4\u4ED8\u7269\u5185\u5BB9", true);
    }
    for (const key of ["sessionId", "output", "error"]) if (r[key] !== void 0) textField(r[key], `\u5DE5\u4F5C ${key}`, key !== "sessionId");
    if (r.usage !== void 0) {
      object3(r.usage, "\u7528\u91CF");
      integer3(r.usage.inputTokens, "\u672A\u547D\u4E2D\u8F93\u5165 token");
      integer3(r.usage.outputTokens, "\u8F93\u51FA token");
      for (const field of ["cacheReadTokens", "cacheWriteTokens", "reasoningTokens", "totalTokens", "modelCalls", "reportedCalls"]) if (r.usage[field] !== void 0) integer3(r.usage[field], `\u7528\u91CF ${field}`);
      if (r.usage.modelCalls !== void 0 && r.usage.reportedCalls !== void 0) invariant(r.usage.reportedCalls <= r.usage.modelCalls, "\u5DF2\u62A5\u544A\u6A21\u578B\u8C03\u7528\u4E0D\u80FD\u8D85\u8FC7\u603B\u8C03\u7528");
    }
    if (r.activity !== void 0) {
      object3(r.activity, "\u8FD0\u884C\u9636\u6BB5");
      oneOf(r.activity.stage, ["preparing-model", "preparing-knowledge", "preparing-skills", "requesting", "streaming", "tools"], "\u8FD0\u884C\u9636\u6BB5");
      timestamp(r.activity.since, "\u9636\u6BB5\u5F00\u59CB\u65F6\u95F4");
    }
    if (r.startedAt !== void 0) timestamp(r.startedAt, "\u5F00\u59CB\u65F6\u95F4");
    if (r.finishedAt !== void 0) timestamp(r.finishedAt, "\u7ED3\u675F\u65F6\u95F4");
    if (r.acceptance !== void 0) {
      object3(r.acceptance, "\u9A8C\u6536");
      oneOf(r.acceptance.decision, ["accepted", "rejected"], "\u9A8C\u6536\u7ED3\u8BBA");
      textField(r.acceptance.reviewer, "\u9A8C\u6536\u4EBA");
      textField(r.acceptance.note, "\u9A8C\u6536\u5907\u6CE8", true);
      timestamp(r.acceptance.at, "\u9A8C\u6536\u65F6\u95F4");
    }
    if (r.status === "succeeded") {
      if (r.conversationEmployee?.mode === "consult") invariant(r.acceptance === void 0 && r.artifacts.length === 0, "\u54A8\u8BE2\u4E0D\u80FD\u5305\u542B\u5DE5\u4F5C\u4EA4\u4ED8\u6216\u9A8C\u6536\u8BB0\u5F55");
      else invariant(r.acceptance?.decision === "accepted", "\u5DE5\u4F5C\u5FC5\u987B\u9A8C\u6536\u540E\u624D\u80FD\u6210\u529F");
    }
  }
  validateHierarchy(state.runs.map((r) => ({ id: r.id, ...r.parentRunId ? { parent: r.parentRunId } : {} })), "\u5DE5\u4F5C");
  validateWorkflowRuns(state);
  validateProjectWork(state);
  validateConversationWorkflows(state);
  validateConversationEmployees(state);
}

// src/ui/icons.tsx
var import_jsx_runtime2 = require("react/jsx-runtime");
var paths = {
  folder: "M3 7V5h6l2 2h10v13H3V7Zm0 3h18",
  people: "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M16 3a4 4 0 0 1 0 8M22 21v-2a4 4 0 0 0-3-3.87M13 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0Z",
  person: "M20 21v-2a7 7 0 0 0-14 0v2M16 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0Z",
  plus: "M12 5v14M5 12h14",
  close: "m6 6 12 12M6 18 18 6",
  chevron: "m9 5 7 7-7 7",
  check: "m5 12 4 4L19 6",
  search: "m21 21-4.3-4.3M19 10a8 8 0 1 1-16 0 8 8 0 0 1 16 0Z",
  settings: "M4 7h9M17 7h3M4 17h3M11 17h9M17 7a2 2 0 1 1-4 0 2 2 0 0 1 4 0ZM11 17a2 2 0 1 1-4 0 2 2 0 0 1 4 0Z",
  briefcase: "M9 6V4h6v2M3 10h18M9 10v3h6v-3M3 6h18v14H3V6Z",
  layers: "m12 3 10 5-10 5L2 8l10-5Zm-10 9 10 5 10-5M2 16l10 5 10-5",
  model: "M9 3v3M15 3v3M9 18v3M15 18v3M3 9h3M3 15h3M18 9h3M18 15h3M6 6h12v12H6V6Zm3 3h6v6H9V9Z",
  memory: "M4 5c0-2 16-2 16 0v14c0 2-16 2-16 0V5Zm0 0c0 2 16 2 16 0M4 12c0 2 16 2 16 0",
  shield: "m12 3 8 3v6c0 5-8 9-8 9S4 17 4 12V6l8-3Zm-4 9 3 3 5-6",
  network: "M12 8v4M5 16v-4h14v4M9 3h6v5H9V3ZM2 16h6v5H2v-5Zm14 0h6v5h-6v-5Z",
  delivery: "M9 3h6v4H9V3ZM9 5H5v16h14V5h-4M8 13l3 3 5-6",
  arrow: "M5 12h14m-5-5 5 5-5 5",
  external: "M14 3h7v7M21 3 10 14M11 3H3v18h18v-8",
  trash: "M3 6h18M9 6V3h6v3M5 6l1 15h12l1-15M10 10v7M14 10v7",
  archive: "M3 3h18v4H3V3ZM5 7v14h14V7M10 11h4",
  clock: "M12 8v4l3 2M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z",
  play: "m8 4 12 8-12 8V4Z",
  refresh: "M20 7v5h-5M4 17v-5h5M5 8a8 8 0 0 1 13-3l2 3M4 16l2 3a8 8 0 0 0 13-3",
  edit: "m15 4 5 5M4 20l5-1L21 7l-5-5L4 14v6Z"
};
function Icon({ name, size = 18, className = "", style }) {
  return /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("svg", { width: size, height: size, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "1.6", strokeLinecap: "round", strokeLinejoin: "round", className, style, "aria-hidden": "true", children: /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("path", { d: paths[name] }) });
}

// src/ui/TeamEditor.tsx
var import_react6 = require("react");

// src/domain/transfer-types.ts
var MAX_TRANSFER_BYTES = 1048576;

// src/domain/transfer-validation.ts
var forbidden = /* @__PURE__ */ new Set(["__proto__", "prototype", "constructor"]);
function scan(value, depth = 0, budget = { nodes: 0 }) {
  invariant(depth <= 35 && ++budget.nodes <= 4e4, "\u5BFC\u5165\u6587\u6863\u5C42\u7EA7\u6216\u5BF9\u8C61\u6570\u91CF\u8D85\u51FA\u4E0A\u9650");
  if (value === null || typeof value === "boolean" || typeof value === "string") return;
  if (typeof value === "number") {
    invariant(Number.isFinite(value), "\u5BFC\u5165\u6587\u6863\u5FC5\u987B\u662F\u6709\u6548 JSON");
    return;
  }
  invariant(typeof value === "object", "\u5BFC\u5165\u6587\u6863\u53EA\u80FD\u5305\u542B JSON \u503C");
  invariant(Array.isArray(value) || Object.getPrototypeOf(value) === Object.prototype || Object.getPrototypeOf(value) === null, "\u5BFC\u5165\u6587\u6863\u5305\u542B\u975E\u6CD5\u5BF9\u8C61");
  for (const [key, entry] of Object.entries(value)) {
    invariant(!forbidden.has(key), "\u5BFC\u5165\u6587\u6863\u5305\u542B\u4E0D\u5B89\u5168\u7684\u5BF9\u8C61\u952E");
    scan(entry, depth + 1, budget);
  }
}
function keys(value, allowed, label) {
  invariant(value !== null && typeof value === "object" && !Array.isArray(value), `${label} \u5FC5\u987B\u4E3A\u5BF9\u8C61`);
  for (const key of Object.keys(value)) invariant(allowed.includes(key), `${label} \u5305\u542B\u672A\u652F\u6301\u7684\u5B57\u6BB5\uFF1A${key}`);
}
function array2(value, label) {
  invariant(Array.isArray(value) && value.length <= 500, `${label} \u6570\u91CF\u8D85\u51FA\u4E0A\u9650`);
}
function modules(value) {
  keys(value, ["responsibilities", "capabilities", "model", "knowledge", "permissions", "collaboration", "delivery"], "\u4E03\u6A21\u5757");
  keys(value.responsibilities, ["mission", "duties", "boundaries"], "\u5C97\u4F4D\u804C\u8D23");
  keys(value.capabilities, ["skills", "tools", "plugins", "mcps"], "\u4E13\u4E1A\u80FD\u529B");
  array2(value.capabilities.skills, "\u6280\u80FD");
  for (const skill of value.capabilities.skills) keys(skill, ["id", "name", "description", "usage", "useWhen"], "\u6280\u80FD");
  array2(value.capabilities.tools, "\u5DE5\u5177");
  for (const tool of value.capabilities.tools) keys(tool, ["id", "description", "useWhen"], "\u5DE5\u5177");
  for (const [key, label] of [["plugins", "\u4F18\u5148\u63D2\u4EF6"], ["mcps", "\u4F18\u5148 MCP"]]) {
    const entries = value.capabilities[key];
    if (entries !== void 0) {
      array2(entries, label);
      for (const entry of entries) keys(entry, ["id", "name", "description"], label);
    }
  }
  keys(value.model, ["mode", "provider", "model", "reasoningEffort"], "\u6A21\u578B\u58F0\u660E");
  keys(value.knowledge, ["sources", "projectMemory", "employeeMemory", "memoryWritePolicy"], "\u77E5\u8BC6\u58F0\u660E");
  array2(value.knowledge.sources, "\u77E5\u8BC6\u6765\u6E90");
  for (const source of value.knowledge.sources) {
    keys(source, ["id", "title", "kind", "value"], "\u77E5\u8BC6\u6765\u6E90");
    if (source.kind === "url" && typeof source.value === "string") {
      let url;
      try {
        url = new URL(source.value);
      } catch {
        throw new Error("\u77E5\u8BC6\u94FE\u63A5\u65E0\u6548");
      }
      invariant(!url.username && !url.password && ![...url.searchParams.keys()].some((key) => /token|secret|password|api[_-]?key|credential|signature/i.test(key)), "\u5BFC\u5165\u6587\u6863\u4E0D\u80FD\u5305\u542B\u5E26\u51ED\u636E\u7684\u77E5\u8BC6\u94FE\u63A5");
    }
  }
  keys(value.permissions, ["allowedTools", "readPaths", "writePaths", "allowShell", "allowNetwork"], "\u6743\u9650\u58F0\u660E");
  keys(value.collaboration, ["canDelegate", "allowedTemplateIds", "maxDepth", "maxConcurrent", "escalationRules"], "\u534F\u4F5C\u58F0\u660E");
  keys(value.delivery, ["requiredArtifacts", "acceptanceCriteria", "reviewRequired"], "\u4EA4\u4ED8\u58F0\u660E");
}
var identity3 = ["id", "name", "version", "createdAt", "updatedAt"];
var stepKeys = ["id", "name", "instruction", "inputs", "outputs", "acceptanceCriteria", "timeoutMs", "onRejectStepId"];
function workflows(value, assignee) {
  array2(value, "\u6D41\u7A0B");
  for (const flow of value) {
    keys(flow, ["id", "name", "version", "maxAttempts", ...assignee === "employeeId" ? ["templateWorkflowId", "templateWorkflowVersion"] : ["sourceTemplateId", "sourceTemplateVersion"], "steps"], "\u6D41\u7A0B");
    array2(flow.steps, "\u6B65\u9AA4");
    for (const step of flow.steps) keys(step, [...stepKeys, assignee], "\u6B65\u9AA4");
  }
}
function parseTransfer(input) {
  let value;
  if (typeof input === "string") {
    invariant(new TextEncoder().encode(input).byteLength <= MAX_TRANSFER_BYTES, "\u5BFC\u5165\u6587\u4EF6\u5927\u5C0F\u8D85\u51FA 1 MiB \u4E0A\u9650");
    try {
      value = JSON.parse(input);
    } catch {
      invariant(false, "\u5BFC\u5165\u6587\u4EF6\u4E0D\u662F\u6709\u6548 JSON");
    }
  } else value = input;
  scan(value);
  invariant(new TextEncoder().encode(JSON.stringify(value)).byteLength <= MAX_TRANSFER_BYTES, "\u5BFC\u5165\u6587\u4EF6\u5927\u5C0F\u8D85\u51FA 1 MiB \u4E0A\u9650");
  keys(value, ["format", "formatVersion", "scope", "kind", "root", "exportedAt", "data"], "\u5BFC\u5165\u683C\u5F0F");
  invariant(value.format === "graph_horses" && value.formatVersion === 1, "\u4E0D\u652F\u6301\u7684 graph_horses \u683C\u5F0F\u6216\u683C\u5F0F\u7248\u672C");
  invariant(value.scope === "template" || value.scope === "project", "\u5BFC\u5165\u8303\u56F4\u65E0\u6548");
  invariant(["employee", "team", "workflow"].includes(String(value.kind)), "\u5BFC\u5165\u7C7B\u578B\u65E0\u6548");
  invariant(typeof value.exportedAt === "string" && Number.isFinite(Date.parse(value.exportedAt)), "\u5BFC\u51FA\u65F6\u95F4\u65E0\u6548");
  keys(value.root, ["id", "teamId"], "\u6839\u5BF9\u8C61");
  invariant(typeof value.root.id === "string" && value.root.id.length > 0, "\u6839\u5BF9\u8C61 ID \u65E0\u6548");
  if (value.root.teamId !== void 0) invariant(typeof value.root.teamId === "string" && value.root.teamId.length > 0, "\u6839\u56E2\u961F ID \u65E0\u6548");
  keys(value.data, ["templates", "teams", "workflowTemplates", "employees", "projectTeams"], "\u5BFC\u5165\u5185\u5BB9");
  for (const key of ["templates", "teams", "workflowTemplates", "employees", "projectTeams"]) array2(value.data[key], key);
  const bundle = value;
  for (const template of bundle.data.templates) {
    keys(template, [...identity3, "description", "status", "modules"], "\u804C\u4E1A\u4EBA\u6A21\u677F");
    modules(template.modules);
  }
  for (const team of bundle.data.teams) {
    keys(team, [...identity3, "description", "knowledgeEnabled", "members", "workflows"], "\u56E2\u961F\u6A21\u677F");
    array2(team.members, "\u56E2\u961F\u6210\u5458");
    for (const member of team.members) keys(member, ["memberId", "templateId", "name", "reportsTo"], "\u56E2\u961F\u6210\u5458");
    if (team.workflows !== void 0) workflows(team.workflows, "memberId");
  }
  for (const workflow of bundle.data.workflowTemplates) {
    keys(workflow, [...identity3, "description", "roles", "steps", "maxAttempts", "team"], "\u901A\u7528\u5DE5\u4F5C\u6D41");
    if (workflow.team !== void 0) {
      keys(workflow.team, ["sourceTeamId", "sourceTeamVersion", "name", "knowledgeEnabled", "members"], "\u5DE5\u4F5C\u6D41\u56E2\u961F");
      array2(workflow.team.members, "\u5DE5\u4F5C\u6D41\u56E2\u961F\u6210\u5458");
      for (const member of workflow.team.members) keys(member, ["memberId", "templateId", "name", "reportsTo"], "\u5DE5\u4F5C\u6D41\u56E2\u961F\u6210\u5458");
    }
    array2(workflow.roles, "\u6D41\u7A0B\u5C97\u4F4D");
    for (const role of workflow.roles) keys(role, ["id", "name", "description", "memberId"], "\u6D41\u7A0B\u5C97\u4F4D");
    array2(workflow.steps, "\u6D41\u7A0B\u6B65\u9AA4");
    for (const step of workflow.steps) keys(step, [...stepKeys, "roleId"], "\u6D41\u7A0B\u6B65\u9AA4");
  }
  for (const employee of bundle.data.employees) {
    keys(employee, [...identity3, "templateId", "templateName", "templateVersion", "modules", "managerId", "teamInstanceId"], "\u9879\u76EE\u804C\u4E1A\u4EBA");
    modules(employee.modules);
  }
  for (const team of bundle.data.projectTeams) {
    keys(team, [...identity3, "teamTemplateId", "teamTemplateVersion", "knowledgeEnabled", "members", "workflows"], "\u9879\u76EE\u56E2\u961F");
    array2(team.members, "\u9879\u76EE\u6210\u5458");
    for (const member of team.members) keys(member, ["memberId", "employeeId"], "\u9879\u76EE\u6210\u5458");
    workflows(team.workflows, "employeeId");
  }
  const projectId = "transfer-validation-project";
  validateState({
    schemaVersion: 1,
    revision: 0,
    templates: bundle.data.templates,
    teams: bundle.data.teams,
    workflowTemplates: bundle.data.workflowTemplates,
    projects: bundle.scope === "project" ? [{ id: projectId, name: "\u672C\u5730\u6821\u9A8C", rootPath: "/", createdAt: bundle.exportedAt, updatedAt: bundle.exportedAt }] : [],
    employees: bundle.data.employees.map((employee) => ({ ...employee, projectId, status: "paused" })),
    projectTeams: bundle.data.projectTeams.map((team) => ({ ...team, projectId, status: "active" })),
    memories: [],
    runs: []
  });
  if (bundle.scope === "template") invariant(bundle.data.employees.length === 0 && bundle.data.projectTeams.length === 0, "\u6A21\u677F\u6587\u6863\u4E0D\u80FD\u5305\u542B\u9879\u76EE\u5B9E\u4F8B");
  const templates = new Set(bundle.data.templates.map((template) => template.id));
  const teams = new Map(bundle.data.teams.map((team) => [team.id, team]));
  const workflowTemplates = new Set(bundle.data.workflowTemplates.map((workflow) => workflow.id));
  for (const entry of [...bundle.data.templates, ...bundle.data.employees]) {
    for (const id of entry.modules.collaboration.allowedTemplateIds) invariant(templates.has(id), "\u534F\u4F5C\u6A21\u677F\u5F15\u7528\u4E0D\u5B8C\u6574");
  }
  for (const employee of bundle.data.employees) {
    invariant(templates.has(employee.templateId), "\u9879\u76EE\u804C\u4E1A\u4EBA\u7684\u6765\u6E90\u6A21\u677F\u5F15\u7528\u4E0D\u5B8C\u6574");
    if (employee.teamInstanceId !== void 0) invariant(bundle.data.projectTeams.some((team) => team.id === employee.teamInstanceId && team.members.some((member) => member.employeeId === employee.id)), "\u9879\u76EE\u804C\u4E1A\u4EBA\u7684\u56E2\u961F\u5F15\u7528\u4E0D\u5B8C\u6574");
  }
  for (const team of bundle.data.teams) for (const flow of team.workflows ?? []) if (flow.sourceTemplateId !== void 0) invariant(workflowTemplates.has(flow.sourceTemplateId), "\u6D41\u7A0B\u6A21\u677F\u5F15\u7528\u4E0D\u5B8C\u6574");
  for (const team of bundle.data.projectTeams) {
    const source = teams.get(team.teamTemplateId);
    invariant(source, "\u9879\u76EE\u56E2\u961F\u6765\u6E90\u6A21\u677F\u5F15\u7528\u4E0D\u5B8C\u6574");
    for (const member of team.members) invariant(source.members.some((entry) => entry.memberId === member.memberId), "\u9879\u76EE\u56E2\u961F\u6210\u5458\u5C97\u4F4D\u5F15\u7528\u4E0D\u5B8C\u6574");
    for (const flow of team.workflows) invariant(source.workflows?.some((entry) => entry.id === flow.templateWorkflowId), "\u9879\u76EE\u5DE5\u4F5C\u6D41\u6765\u6E90\u5F15\u7528\u4E0D\u5B8C\u6574");
  }
  rootName(bundle);
  return structuredClone(bundle);
}
function rootName(bundle) {
  const { scope, kind, root, data } = bundle;
  const entry = kind === "employee" ? (scope === "template" ? data.templates : data.employees).find((entry2) => entry2.id === root.id) : kind === "team" ? (scope === "template" ? data.teams : data.projectTeams).find((entry2) => entry2.id === root.id) : scope === "template" && root.teamId === void 0 ? data.workflowTemplates.find((entry2) => entry2.id === root.id) : (scope === "template" ? data.teams : data.projectTeams).find((team) => team.id === root.teamId)?.workflows?.find((entry2) => entry2.id === root.id);
  invariant(entry, "\u5BFC\u5165\u6839\u5BF9\u8C61\u4E0D\u5B58\u5728\u6216\u5F52\u5C5E\u5F15\u7528\u65E0\u6548");
  return entry.name;
}

// src/domain/transfer-export.ts
var clone = (value) => structuredClone(value);
var timestamp2 = () => (/* @__PURE__ */ new Date()).toISOString();
function find(values, id, label) {
  const entry = values.find((value) => value.id === id);
  invariant(entry, `${label}\u4E0D\u5B58\u5728\uFF1A${id}`);
  return entry;
}
function portableModules(modules2) {
  const output = clone(modules2);
  output.knowledge.sources = output.knowledge.sources.filter((source) => {
    if (source.kind === "project-file") return false;
    if (source.kind !== "url") return true;
    try {
      const url = new URL(source.value);
      return !url.username && !url.password && ![...url.searchParams.keys()].some((key) => /token|secret|password|api[_-]?key|credential|signature/i.test(key));
    } catch {
      return false;
    }
  });
  return output;
}
function exportBundle(state, selection, options = {}) {
  invariant(selection && ["template", "project"].includes(selection.scope) && ["employee", "team", "workflow"].includes(selection.kind), "\u5BFC\u51FA\u8303\u56F4\u6216\u7C7B\u578B\u65E0\u6548");
  textField(selection.id, "\u5BFC\u51FA\u5BF9\u8C61");
  const result = { format: "graph_horses", formatVersion: 1, scope: selection.scope, kind: selection.kind, root: { id: selection.id }, exportedAt: timestamp2(), data: { templates: [], teams: [], workflowTemplates: [], employees: [], projectTeams: [] } };
  const { data } = result;
  const templates = /* @__PURE__ */ new Map();
  const collectTemplate = (id, fallback) => {
    if (templates.has(id)) return;
    let source = state.templates.find((template) => template.id === id);
    if (!source && fallback) source = { id, name: fallback.templateName, description: "", version: fallback.templateVersion, status: "draft", modules: fallback.modules, createdAt: fallback.createdAt, updatedAt: fallback.updatedAt };
    invariant(source, `\u4F9D\u8D56\u804C\u4E1A\u4EBA\u6A21\u677F\u4E0D\u5B58\u5728\uFF1A${id}\uFF0C\u8BF7\u5148\u4FEE\u6B63\u534F\u4F5C\u914D\u7F6E`);
    const portable = { ...clone(source), modules: options.portable === false ? clone(source.modules) : portableModules(source.modules) };
    templates.set(id, portable);
    for (const dependency of portable.modules.collaboration.allowedTemplateIds) collectTemplate(dependency);
  };
  const collectTeam = (source) => {
    const team = clone(source);
    for (const member of team.members) collectTemplate(member.templateId);
    for (const flow of team.workflows ?? []) if (flow.sourceTemplateId) {
      const global = state.workflowTemplates?.find((workflow) => workflow.id === flow.sourceTemplateId);
      if (global && global.version === flow.sourceTemplateVersion) {
        if (!data.workflowTemplates.some((entry) => entry.id === global.id)) collectWorkflow(global);
      } else {
        delete flow.sourceTemplateId;
        delete flow.sourceTemplateVersion;
      }
    }
    data.teams.push(team);
  };
  const collectWorkflow = (workflow) => {
    for (const member of workflow.team?.members ?? []) collectTemplate(member.templateId);
    data.workflowTemplates.push(clone(workflow));
  };
  if (selection.scope === "template") {
    invariant(selection.projectId === void 0, "\u901A\u7528\u6A21\u677F\u5BFC\u51FA\u4E0D\u80FD\u6307\u5B9A\u9879\u76EE");
    if (selection.kind === "employee") collectTemplate(selection.id);
    else if (selection.kind === "team") collectTeam(find(state.teams, selection.id, "\u56E2\u961F"));
    else if (selection.teamId !== void 0) {
      const team = clone(find(state.teams, selection.teamId, "\u56E2\u961F"));
      team.workflows = [find(team.workflows ?? [], selection.id, "\u5DE5\u4F5C\u6D41")];
      result.root.teamId = team.id;
      collectTeam(team);
    } else collectWorkflow(find(state.workflowTemplates ?? [], selection.id, "\u5DE5\u4F5C\u6D41\u6A21\u677F"));
  } else {
    textField(selection.projectId, "\u5BFC\u51FA\u9879\u76EE");
    find(state.projects, selection.projectId, "\u9879\u76EE");
    const employees = /* @__PURE__ */ new Map();
    const collectEmployee = (id) => {
      if (employees.has(id)) return;
      const source = find(state.employees, id, "\u9879\u76EE\u804C\u4E1A\u4EBA");
      invariant(source.projectId === selection.projectId, "\u4E0D\u80FD\u5BFC\u51FA\u5176\u4ED6\u9879\u76EE\u5458\u5DE5");
      const { projectId: _project, status: _status, teamInstanceId: _team, importReview: _review, legacyTeamKnowledgeEnabled: _legacyKnowledge, ...base } = source;
      const entry = { ...clone(base), modules: portableModules(source.modules) };
      employees.set(id, entry);
      collectTemplate(source.templateId, source);
      for (const dependency of entry.modules.collaboration.allowedTemplateIds) collectTemplate(dependency);
      if (source.managerId) collectEmployee(source.managerId);
    };
    if (selection.kind === "employee") collectEmployee(selection.id);
    else {
      const source = selection.kind === "team" ? find(state.projectTeams ?? [], selection.id, "\u9879\u76EE\u56E2\u961F") : (state.projectTeams ?? []).find((team2) => team2.id === selection.teamId && team2.workflows.some((flow) => flow.id === selection.id));
      invariant(source && source.projectId === selection.projectId, "\u9879\u76EE\u56E2\u961F\u6216\u5DE5\u4F5C\u6D41\u4E0D\u5B58\u5728\u4E8E\u6240\u9009\u9879\u76EE");
      const { projectId: _project, status: _status, cancelledAt: _cancelled, resumeEmployeeIds: _resume, ...base } = source;
      const team = clone(base);
      if (selection.kind === "workflow") {
        team.workflows = [find(team.workflows, selection.id, "\u9879\u76EE\u5DE5\u4F5C\u6D41")];
        result.root.teamId = team.id;
      }
      for (const member of team.members) {
        collectEmployee(member.employeeId);
        employees.get(member.employeeId).teamInstanceId = team.id;
      }
      for (const flow of team.workflows) flow.templateWorkflowId = `portable-source-${flow.id}`;
      const original = state.teams.find((entry) => entry.id === team.teamTemplateId);
      const byEmployee = new Map(team.members.map((member) => [member.employeeId, member.memberId]));
      const blueprint = {
        id: team.teamTemplateId,
        name: team.name,
        description: original?.description ?? "",
        version: team.teamTemplateVersion,
        knowledgeEnabled: team.knowledgeEnabled ?? true,
        members: team.members.map((member) => {
          const employee = employees.get(member.employeeId);
          const parent = employee.managerId ? byEmployee.get(employee.managerId) : void 0;
          return { memberId: member.memberId, templateId: employee.templateId, name: employee.name, ...parent ? { reportsTo: parent } : {} };
        }),
        workflows: team.workflows.map((flow) => ({ id: flow.templateWorkflowId, name: flow.name, ...flow.maxAttempts !== void 0 ? { maxAttempts: flow.maxAttempts } : {}, steps: flow.steps.map(({ employeeId, ...step }) => ({ ...clone(step), memberId: byEmployee.get(employeeId) })) })),
        createdAt: team.createdAt,
        updatedAt: team.updatedAt
      };
      data.teams.push(blueprint);
      data.projectTeams.push(team);
    }
    data.employees.push(...employees.values());
  }
  data.templates.push(...templates.values());
  const localRoot = selection.projectId ? state.projects.find((project) => project.id === selection.projectId)?.rootPath : void 0;
  let encoded = JSON.stringify(result);
  if (localRoot && localRoot !== "/") encoded = encoded.split(JSON.stringify(localRoot).slice(1, -1)).join("[project-root]");
  return parseTransfer(encoded);
}

// src/domain/workflow-team.ts
function captureWorkflowTeam(team, templates) {
  return {
    sourceTeamId: team.id,
    sourceTeamVersion: team.version,
    name: team.name,
    knowledgeEnabled: team.knowledgeEnabled ?? true,
    members: team.members.map((member) => ({ ...structuredClone(member), name: member.name || templates.find((template) => template.id === member.templateId)?.name || "\u672A\u547D\u540D\u6210\u5458" }))
  };
}
function adoptWorkflowTeam(workflow, team, templates, bindings = {}) {
  const snapshot = captureWorkflowTeam(team, templates);
  const mapped = /* @__PURE__ */ new Map();
  for (const role of workflow.roles) {
    let memberId = Object.hasOwn(bindings, role.id) ? bindings[role.id] : void 0;
    const previous = workflow.team?.members.find((member) => member.memberId === role.memberId);
    if (!memberId && workflow.team?.sourceTeamId === team.id && snapshot.members.some((member) => member.memberId === role.memberId)) memberId = role.memberId;
    if (!memberId && previous) {
      const candidates = snapshot.members.filter((member) => member.templateId === previous.templateId);
      if (candidates.length === 1) memberId = candidates[0].memberId;
    }
    if (!memberId && !previous) {
      const candidates = snapshot.members.filter((member) => member.name === role.name);
      if (candidates.length === 1) memberId = candidates[0].memberId;
    }
    if (memberId && snapshot.members.some((member) => member.memberId === memberId)) mapped.set(role.id, memberId);
  }
  const roles = snapshot.members.map((member) => {
    const existing = workflow.roles.find((role) => mapped.get(role.id) === member.memberId);
    return { ...existing ?? { id: `role-${globalThis.crypto.randomUUID()}` }, name: member.name, memberId: member.memberId };
  });
  return { team: snapshot, roles, steps: workflow.steps.map((step) => ({ ...structuredClone(step), roleId: roles.find((role) => role.memberId === mapped.get(step.roleId))?.id ?? "" })) };
}
function inferWorkflowTeam(workflow, teams, templates) {
  if (workflow.team) return { team: structuredClone(workflow.team), roles: structuredClone(workflow.roles), steps: structuredClone(workflow.steps) };
  const candidates = [];
  for (const team of teams) for (const flow of team.workflows ?? []) {
    if (flow.sourceTemplateId !== workflow.id || flow.steps.length !== workflow.steps.length) continue;
    const bindings = /* @__PURE__ */ Object.create(null);
    const matches = workflow.steps.every((step, index) => {
      const { id: _stepId, roleId, ...content } = step;
      const { id: _boundId, memberId, ...bound } = flow.steps[index];
      const original = { ...content, ...content.onRejectStepId ? { onRejectStepId: workflow.steps.findIndex((item) => item.id === content.onRejectStepId) } : {} };
      const adopted = { ...bound, ...bound.onRejectStepId ? { onRejectStepId: flow.steps.findIndex((item) => item.id === bound.onRejectStepId) } : {} };
      if (JSON.stringify(original) !== JSON.stringify(adopted) || !team.members.some((member) => member.memberId === memberId) || Object.hasOwn(bindings, roleId) && bindings[roleId] !== memberId) return false;
      bindings[roleId] = memberId;
      return true;
    });
    if (matches) candidates.push({ team, bindings });
  }
  const [first] = candidates;
  if (!first || candidates.some((candidate) => candidate.team.id !== first.team.id || JSON.stringify(candidate.bindings) !== JSON.stringify(first.bindings))) return void 0;
  return {
    team: captureWorkflowTeam(first.team, templates),
    roles: workflow.roles.map((role) => ({ ...structuredClone(role), ...Object.hasOwn(first.bindings, role.id) ? { memberId: first.bindings[role.id] } : {} })),
    steps: structuredClone(workflow.steps)
  };
}
function remapWorkflowTeam(workflow, templates, teams, fresh) {
  if (!workflow.team) return { roles: structuredClone(workflow.roles) };
  const members = new Map(workflow.team.members.map((member) => [member.memberId, fresh()]));
  return {
    team: {
      ...structuredClone(workflow.team),
      sourceTeamId: teams.get(workflow.team.sourceTeamId) ?? workflow.team.sourceTeamId,
      members: workflow.team.members.map((member) => ({ ...structuredClone(member), memberId: members.get(member.memberId), templateId: templates.get(member.templateId), ...member.reportsTo ? { reportsTo: members.get(member.reportsTo) } : {} }))
    },
    roles: workflow.roles.map((role) => ({ ...structuredClone(role), ...role.memberId ? { memberId: members.get(role.memberId) } : {} }))
  };
}

// src/domain/settings-transfer.ts
var clone2 = (value) => structuredClone(value);
var collection = (kind) => kind === "employee" ? "templates" : kind === "team" ? "teams" : "workflowTemplates";
var emptyState = (bundle) => ({ schemaVersion: 1, revision: 0, templates: clone2(bundle.data.templates), teams: clone2(bundle.data.teams), workflowTemplates: clone2(bundle.data.workflowTemplates), employees: [], projectTeams: [], projects: [], memories: [], runs: [] });
var validateKind = (kind) => invariant(["employee", "team", "workflow"].includes(kind), "\u8BBE\u7F6E\u5BFC\u5165\u7C7B\u578B\u65E0\u6548");
function settingsDocument(document2, kind) {
  validateKind(kind);
  const bundle = parseTransfer(document2);
  invariant(bundle.scope === "template" && bundle.kind === kind && bundle.root.teamId === void 0, "\u8BF7\u5BFC\u5165\u76F8\u540C\u7C7B\u578B\u7684\u72EC\u7ACB\u901A\u7528\u6A21\u677F\u914D\u7F6E");
  return bundle;
}
function replace(values, entry) {
  const index = values.findIndex((value) => value.id === entry.id);
  if (index < 0) values.push(clone2(entry));
  else values[index] = clone2(entry);
}
function draftState(state, kind, root, stagedBundle) {
  validateKind(kind);
  textField(root?.id, "\u8BBE\u7F6E\u8349\u7A3F ID");
  const next = clone2(state);
  if (stagedBundle) {
    const staged = settingsDocument(stagedBundle, kind);
    invariant(staged.root.id === root.id, "\u5BFC\u5165\u8349\u7A3F\u4E0E\u5F53\u524D\u5BF9\u8C61\u4E0D\u4E00\u81F4");
    for (const entry of staged.data.templates) replace(next.templates, entry);
    for (const entry of staged.data.teams) replace(next.teams, entry);
    for (const entry of staged.data.workflowTemplates) replace(next.workflowTemplates ??= [], entry);
  }
  const values = next[collection(kind)] ??= [];
  const current2 = state[collection(kind)]?.find((value) => value.id === root.id);
  replace(values, { ...clone2(root), ...current2 ? { id: current2.id, version: current2.version, createdAt: current2.createdAt, updatedAt: current2.updatedAt } : {} });
  return next;
}
function exportSettingsBundle(state, kind, root, stagedBundle) {
  return exportBundle(draftState(state, kind, root, stagedBundle), { scope: "template", kind, id: root.id });
}
function settingsBundleForSave(state, kind, root, stagedBundle) {
  return exportBundle(draftState(state, kind, root, stagedBundle), { scope: "template", kind, id: root.id }, { portable: false });
}
function prepareSettingsImport(state, document2, kind, targetId) {
  const checked = settingsDocument(document2, kind);
  const bundle = exportBundle(emptyState(checked), { scope: "template", kind, id: checked.root.id }, { portable: false });
  const occupied = new Set([...state.templates, ...state.teams, ...state.workflowTemplates ?? [], ...state.employees, ...state.projectTeams ?? []].map((value) => value.id));
  const fresh = () => {
    let id;
    do {
      id = globalThis.crypto.randomUUID();
    } while (occupied.has(id));
    occupied.add(id);
    return id;
  };
  if (targetId !== void 0) textField(targetId, "\u5F53\u524D\u8BBE\u7F6E\u5BF9\u8C61");
  const rootId = targetId ?? fresh();
  occupied.add(rootId);
  const current2 = state[collection(kind)]?.find((value) => value.id === rootId);
  invariant(current2 || ![...state.templates, ...state.teams, ...state.workflowTemplates ?? [], ...state.employees, ...state.projectTeams ?? []].some((value) => value.id === rootId), "\u5F53\u524D\u5BF9\u8C61 ID \u4E0E\u5176\u4ED6\u914D\u7F6E\u51B2\u7A81");
  const date3 = (/* @__PURE__ */ new Date()).toISOString();
  const metadata = (id) => id === rootId && current2 ? { id, version: current2.version, createdAt: current2.createdAt, updatedAt: current2.updatedAt } : { id, version: 1, createdAt: date3, updatedAt: date3 };
  const map = (values, rootKind) => new Map(values.map((value) => [value.id, kind === rootKind && value.id === bundle.root.id ? rootId : fresh()]));
  const templates = map(bundle.data.templates, "employee");
  const teams = map(bundle.data.teams, "team");
  const workflows2 = map(bundle.data.workflowTemplates, "workflow");
  const remapModules = (modules2) => ({
    ...clone2(modules2),
    collaboration: { ...clone2(modules2.collaboration), allowedTemplateIds: modules2.collaboration.allowedTemplateIds.map((id) => templates.get(id)) },
    knowledge: { ...clone2(modules2.knowledge), sources: modules2.knowledge.sources.map((source) => ({ ...clone2(source), id: fresh() })) }
  });
  const output = {
    format: "graph_horses",
    formatVersion: 1,
    scope: "template",
    kind,
    root: { id: rootId },
    exportedAt: date3,
    data: {
      templates: bundle.data.templates.map((source) => ({ ...clone2(source), ...metadata(templates.get(source.id)), modules: remapModules(source.modules) })),
      teams: bundle.data.teams.map((source) => {
        const members = new Map(source.members.map((member) => [member.memberId, fresh()]));
        return {
          ...clone2(source),
          ...metadata(teams.get(source.id)),
          members: source.members.map((member) => ({ ...clone2(member), memberId: members.get(member.memberId), templateId: templates.get(member.templateId), ...member.reportsTo ? { reportsTo: members.get(member.reportsTo) } : {} })),
          workflows: (source.workflows ?? []).map((flow) => ({ ...clone2(flow), id: fresh(), ...flow.sourceTemplateId ? { sourceTemplateId: workflows2.get(flow.sourceTemplateId), sourceTemplateVersion: 1 } : {}, steps: remapWorkflowStepIds(flow.steps.map((step) => ({ ...step, memberId: members.get(step.memberId) })), fresh) }))
        };
      }),
      workflowTemplates: bundle.data.workflowTemplates.map((source) => {
        const roles = new Map(source.roles.map((role) => [role.id, fresh()]));
        const adopted = remapWorkflowTeam(source, templates, teams, fresh);
        return { ...clone2(source), ...adopted, ...metadata(workflows2.get(source.id)), roles: adopted.roles.map((role) => ({ ...role, id: roles.get(role.id) })), steps: remapWorkflowStepIds(source.steps.map((step) => ({ ...step, roleId: roles.get(step.roleId) })), fresh) };
      }),
      employees: [],
      projectTeams: []
    }
  };
  return parseTransfer(output);
}

// src/ui/ObjectSettingsTransfer.tsx
var import_react2 = require("react");
var import_jsx_runtime3 = require("react/jsx-runtime");
var LABELS = { employee: "\u81EA\u7531\u804C\u4E1A\u4EBA", team: "\u56E2\u961F", workflow: "\u5DE5\u4F5C\u6D41" };
function ObjectSettingsTransfer({ state, kind, root, stagedBundle, disabled, onImport, onBusyChange }) {
  const { t, errorMessage } = useI18n();
  const input = (0, import_react2.useRef)(null);
  const mounted = (0, import_react2.useRef)(true);
  const generation = (0, import_react2.useRef)(0);
  const reading = (0, import_react2.useRef)(false);
  const downloads = (0, import_react2.useRef)(/* @__PURE__ */ new Map());
  const [busy, setBusy] = (0, import_react2.useState)(false);
  const [error, setError] = (0, import_react2.useState)("");
  const context = (0, import_react2.useRef)({ state, kind, rootId: root.id, disabled, onImport });
  context.current = { state, kind, rootId: root.id, disabled, onImport };
  (0, import_react2.useEffect)(() => {
    mounted.current = true;
    return () => {
      mounted.current = false;
      generation.current++;
      for (const [url, timer] of downloads.current) {
        window.clearTimeout(timer);
        URL.revokeObjectURL(url);
      }
      downloads.current.clear();
    };
  }, []);
  (0, import_react2.useEffect)(() => {
    generation.current++;
    reading.current = false;
    setBusy(false);
    setError("");
    onBusyChange?.(false);
  }, [root.id, kind]);
  (0, import_react2.useEffect)(() => {
    if (disabled) {
      generation.current++;
      reading.current = false;
      setBusy(false);
      onBusyChange?.(false);
    }
  }, [disabled]);
  async function importFile(file) {
    if (!file || disabled || reading.current) return;
    setError("");
    if (file.size > MAX_TRANSFER_BYTES) {
      setError("\u914D\u7F6E\u6587\u4EF6\u8D85\u8FC7 1 MiB\u3002");
      return;
    }
    const ticket = ++generation.current;
    reading.current = true;
    setBusy(true);
    onBusyChange?.(true);
    try {
      const content = await file.text();
      if (!mounted.current || ticket !== generation.current) return;
      const latest = context.current;
      if (latest.disabled || latest.rootId !== root.id || latest.kind !== kind) return;
      const bundle = prepareSettingsImport(latest.state, content, latest.kind, latest.rootId);
      if (mounted.current && ticket === generation.current && !context.current.disabled) context.current.onImport(bundle);
    } catch (cause) {
      if (mounted.current && ticket === generation.current) setError(cause instanceof Error ? cause.message : String(cause));
    } finally {
      if (mounted.current && ticket === generation.current) {
        reading.current = false;
        setBusy(false);
        onBusyChange?.(false);
      }
    }
  }
  function exportFile() {
    if (disabled || reading.current) return;
    setError("");
    try {
      const bundle = exportSettingsBundle(state, kind, root, stagedBundle);
      const blob = new Blob([JSON.stringify(bundle, null, 2) + "\n"], { type: "application/json;charset=utf-8" });
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = `graph-horses-template-${kind}-${root.id.replace(/[^a-zA-Z0-9_-]/g, "_")}.json`;
      document.body.append(link);
      link.click();
      link.remove();
      const timer = window.setTimeout(() => {
        URL.revokeObjectURL(url);
        downloads.current.delete(url);
      }, 1e3);
      downloads.current.set(url, timer);
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : String(cause));
    }
  }
  return /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "wf-settings-transfer", "aria-busy": busy || void 0, children: [
    /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("input", { ref: input, type: "file", hidden: true, accept: ".json,application/json", "aria-label": t("\u5BFC\u5165{kind}\u8BBE\u7F6E\u6587\u4EF6", { kind: t(LABELS[kind]) }), disabled: disabled || busy, onChange: (event) => {
      const file = event.target.files?.[0];
      event.target.value = "";
      void importFile(file);
    } }),
    /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("button", { type: "button", className: "wf-button", disabled: disabled || busy, title: t("\u5BFC\u5165\u517C\u5BB9\u914D\u7F6E\u5E76\u8986\u76D6\u5F53\u524D\u8868\u5355\uFF0C\u4FDD\u5B58\u540E\u751F\u6548"), onClick: () => input.current?.click(), children: busy ? t("\u5BFC\u5165\u4E2D\u2026") : t("\u5BFC\u5165") }),
    /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("button", { type: "button", className: "wf-button", disabled: disabled || busy, title: t("\u5BFC\u51FA\u5F53\u524D{kind}\u914D\u7F6E", { kind: t(LABELS[kind]) }), onClick: exportFile, children: t("\u5BFC\u51FA") }),
    error && /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: "wf-settings-transfer-error", role: "alert", children: errorMessage(error) })
  ] });
}

// src/ui/fields.tsx
var import_react3 = require("react");
var import_jsx_runtime4 = require("react/jsx-runtime");
function Field({ label, labelAction, hint, children, className = "", literalLabel = false }) {
  const { t } = useI18n();
  const id = (0, import_react3.useId)();
  const isControl = (0, import_react3.isValidElement)(children) && typeof children.type === "string" && ["input", "select", "textarea"].includes(children.type);
  const heading = /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("label", { className: "wf-field-label", htmlFor: isControl ? id : void 0, children: literalLabel ? label : t(label) });
  return /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: `wf-field ${className}`, children: [
    labelAction ? /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "wf-field-heading", children: [
      heading,
      labelAction
    ] }) : heading,
    isControl ? (0, import_react3.cloneElement)(children, { id, "aria-describedby": hint ? `${id}-hint` : void 0 }) : children,
    hint && /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("span", { className: "wf-hint", id: `${id}-hint`, children: t(hint) })
  ] });
}
function TextField({ label, labelAction, value, onChange, hint, placeholder, multiline = false, rows = 3 }) {
  const { t } = useI18n();
  return /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(Field, { label: t(label), labelAction, hint: hint ? t(hint) : void 0, children: multiline ? /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("textarea", { rows, value, onChange: (e) => onChange(e.target.value), placeholder: placeholder ? t(placeholder) : void 0 }) : /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("input", { value, onChange: (e) => onChange(e.target.value), placeholder: placeholder ? t(placeholder) : void 0 }) });
}
function SelectField({ label, value, onChange, children, hint, disabled, literalLabel = false }) {
  const { t } = useI18n();
  return /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(Field, { label: literalLabel ? label : t(label), literalLabel, hint: hint ? t(hint) : void 0, children: /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("select", { value, disabled, onChange: (e) => onChange(e.target.value), children }) });
}

// src/ui/TeamOrgChart.tsx
var import_react4 = require("react");

// src/domain/team-hierarchy.ts
function uniqueMembers(members) {
  const seen = /* @__PURE__ */ new Set();
  return members.filter((member) => {
    if (seen.has(member.memberId)) return false;
    seen.add(member.memberId);
    return true;
  });
}
function buildTeamHierarchy(members) {
  const ordered = uniqueMembers(members);
  const positions = new Map(ordered.map((member, index) => [member.memberId, index]));
  const parents = /* @__PURE__ */ new Map();
  for (const member of ordered) {
    if (member.reportsTo && member.reportsTo !== member.memberId && positions.has(member.reportsTo)) {
      parents.set(member.memberId, member.reportsTo);
    }
  }
  const resolved = /* @__PURE__ */ new Set();
  for (const member of ordered) {
    const path = [];
    const visiting = /* @__PURE__ */ new Map();
    let current2 = member.memberId;
    while (current2 !== void 0 && !resolved.has(current2)) {
      const cycleStart = visiting.get(current2);
      if (cycleStart !== void 0) {
        const cycle = path.slice(cycleStart);
        const root = cycle.reduce((first, id) => positions.get(id) < positions.get(first) ? id : first);
        parents.delete(root);
        break;
      }
      visiting.set(current2, path.length);
      path.push(current2);
      current2 = parents.get(current2);
    }
    for (const id of path) resolved.add(id);
  }
  const nodes = new Map(ordered.map((member) => [member.memberId, { member, level: 1, children: [] }]));
  const roots = [];
  for (const member of ordered) {
    const node = nodes.get(member.memberId);
    const parentId = parents.get(member.memberId);
    if (parentId !== void 0) nodes.get(parentId).children.push(node);
    else roots.push(node);
  }
  const pending = [...roots];
  for (let index = 0; index < pending.length; index++) {
    const node = pending[index];
    for (const child of node.children) {
      child.level = node.level + 1;
      pending.push(child);
    }
  }
  return roots;
}
function getTeamMemberLevel(members, memberId) {
  const pending = buildTeamHierarchy(members);
  for (let index = 0; index < pending.length; index++) {
    const node = pending[index];
    if (node.member.memberId === memberId) return node.level;
    pending.push(...node.children);
  }
  return 0;
}
function getTeamLevels(members) {
  const levels = /* @__PURE__ */ new Map();
  const pending = buildTeamHierarchy(members);
  for (let index = 0; index < pending.length; index++) {
    const node = pending[index];
    levels.set(node.member.memberId, node.level);
    pending.push(...node.children);
  }
  return levels;
}
function getEligibleTeamManagers(members, memberId, selectedLevel) {
  if (selectedLevel !== void 0 && (!Number.isInteger(selectedLevel) || selectedLevel <= 1)) return [];
  const ordered = uniqueMembers(members);
  const reports = /* @__PURE__ */ new Map();
  for (const member of ordered) {
    if (!member.reportsTo) continue;
    const children = reports.get(member.reportsTo) ?? [];
    children.push(member.memberId);
    reports.set(member.reportsTo, children);
  }
  const excluded = /* @__PURE__ */ new Set([memberId]);
  const pending = [memberId];
  for (let index = 0; index < pending.length; index++) {
    for (const id of reports.get(pending[index]) ?? []) {
      if (excluded.has(id)) continue;
      excluded.add(id);
      pending.push(id);
    }
  }
  const levels = selectedLevel === void 0 ? void 0 : getTeamLevels(ordered);
  return ordered.filter((member) => !excluded.has(member.memberId) && (levels === void 0 || levels.get(member.memberId) === selectedLevel - 1));
}
function getSelectableTeamLevels(members, memberId) {
  const levels = getTeamLevels(members);
  let maximum = 1;
  for (const manager of getEligibleTeamManagers(members, memberId)) {
    maximum = Math.max(maximum, (levels.get(manager.memberId) ?? 0) + 1);
  }
  return Array.from({ length: maximum }, (_, index) => index + 1);
}

// src/ui/team-org-layout.ts
var TEAM_ORG_CARD_WIDTH = 184;
var TEAM_ORG_CARD_HEIGHT = 88;
var COLUMN_GAP = 24;
var ROW_GAP = 36;
var PADDING = 16;
function layoutTeamHierarchy(roots) {
  const widths = /* @__PURE__ */ new Map();
  const measure = (node) => {
    const width2 = Math.max(TEAM_ORG_CARD_WIDTH, node.children.reduce((sum, child) => sum + measure(child), 0) + Math.max(0, node.children.length - 1) * COLUMN_GAP);
    widths.set(node, width2);
    return width2;
  };
  const width = roots.reduce((sum, root) => sum + measure(root), 0) + Math.max(0, roots.length - 1) * COLUMN_GAP + PADDING * 2;
  const nodes = [];
  const edges = [];
  const place = (node, left2) => {
    const x = left2 + (widths.get(node) - TEAM_ORG_CARD_WIDTH) / 2;
    const y = PADDING + (node.level - 1) * (TEAM_ORG_CARD_HEIGHT + ROW_GAP);
    const positioned = { node, x, y };
    nodes.push(positioned);
    let childLeft = left2;
    const children = node.children.map((child) => {
      const placed = place(child, childLeft);
      childLeft += widths.get(child) + COLUMN_GAP;
      return placed;
    });
    if (children.length) {
      const center = x + TEAM_ORG_CARD_WIDTH / 2;
      const junction = y + TEAM_ORG_CARD_HEIGHT + ROW_GAP / 2;
      edges.push(`M ${center} ${y + TEAM_ORG_CARD_HEIGHT} V ${junction}`);
      if (children.length > 1) edges.push(`M ${children[0].x + TEAM_ORG_CARD_WIDTH / 2} ${junction} H ${children.at(-1).x + TEAM_ORG_CARD_WIDTH / 2}`);
      for (const child of children) edges.push(`M ${child.x + TEAM_ORG_CARD_WIDTH / 2} ${junction} V ${child.y}`);
    }
    return positioned;
  };
  let left = PADDING;
  for (const root of roots) {
    place(root, left);
    left += widths.get(root) + COLUMN_GAP;
  }
  const height = nodes.reduce((bottom, node) => Math.max(bottom, node.y + TEAM_ORG_CARD_HEIGHT), 0) + PADDING;
  return { width, height, nodes, edges };
}
function fitTeamOrgChart(chart, viewport) {
  const width = Math.max(1, viewport.width);
  const height = Math.max(1, viewport.height);
  const scale = Math.min(width / Math.max(1, chart.width), height / Math.max(1, chart.height));
  return { scale, x: (width - chart.width * scale) / 2, y: (height - chart.height * scale) / 2 };
}
function zoomTeamOrgChart(view, factor, x, y, fitScale) {
  const scale = Math.max(Math.min(0.05, fitScale), Math.min(Math.max(4, fitScale * 4), view.scale * factor));
  const ratio = scale / view.scale;
  return { scale, x: x - (x - view.x) * ratio, y: y - (y - view.y) * ratio };
}

// src/ui/TeamOrgChart.tsx
var import_jsx_runtime5 = require("react/jsx-runtime");
function TeamOrgChart({ members, templates, selectedMemberId, onSelect, readOnly = false }) {
  const { t } = useI18n();
  const layout = (0, import_react4.useMemo)(() => layoutTeamHierarchy(buildTeamHierarchy(members)), [members]);
  const structure = JSON.stringify(members.map((member) => [member.memberId, member.reportsTo]));
  const viewport = (0, import_react4.useRef)(null);
  const [size, setSize] = (0, import_react4.useState)({ width: 800, height: 360 });
  const [view, setView] = (0, import_react4.useState)({ x: 0, y: 0, scale: 1 });
  const drag = (0, import_react4.useRef)(void 0);
  const [panning, setPanning] = (0, import_react4.useState)(false);
  const templateNames = new Map(templates.map((template) => [template.id, template.name]));
  const fit = () => fitTeamOrgChart(layout, size);
  const zoom = (factor) => setView((previous) => zoomTeamOrgChart(previous, factor, size.width / 2, size.height / 2, fit().scale));
  (0, import_react4.useEffect)(() => {
    const element = viewport.current;
    if (!element) return;
    const measure = () => {
      const { width, height } = element.getBoundingClientRect();
      if (width > 0 && height > 0) setSize((previous) => previous.width === width && previous.height === height ? previous : { width, height });
    };
    const observer = typeof ResizeObserver === "undefined" ? void 0 : new ResizeObserver(measure);
    observer?.observe(element);
    window.addEventListener("resize", measure);
    measure();
    return () => {
      observer?.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [members.length > 0]);
  (0, import_react4.useEffect)(() => {
    setView(fitTeamOrgChart(layout, size));
  }, [structure, layout.width, layout.height, size.width, size.height]);
  (0, import_react4.useEffect)(() => {
    const element = viewport.current;
    if (!element) return;
    const wheel = (event) => {
      event.preventDefault();
      const bounds = element.getBoundingClientRect();
      const delta = event.deltaY * (event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? bounds.height : 1);
      setView((previous) => zoomTeamOrgChart(previous, Math.exp(-Math.max(-400, Math.min(400, delta)) * 15e-4), event.clientX - bounds.left, event.clientY - bounds.top, fitTeamOrgChart(layout, size).scale));
    };
    element.addEventListener("wheel", wheel, { passive: false });
    return () => element.removeEventListener("wheel", wheel);
  }, [members.length > 0, layout.width, layout.height, size.width, size.height]);
  const startPan = (event) => {
    if (event.button !== 0 || event.target instanceof Element && event.target.closest("button")) return;
    drag.current = { pointerId: event.pointerId, clientX: event.clientX, clientY: event.clientY, x: view.x, y: view.y };
    event.currentTarget.setPointerCapture?.(event.pointerId);
    setPanning(true);
  };
  const pan = (event) => {
    const start = drag.current;
    if (start?.pointerId === event.pointerId) setView((previous) => ({ ...previous, x: start.x + event.clientX - start.clientX, y: start.y + event.clientY - start.clientY }));
  };
  const endPan = (event) => {
    if (drag.current?.pointerId !== event.pointerId) return;
    drag.current = void 0;
    setPanning(false);
    if (event.currentTarget.hasPointerCapture?.(event.pointerId)) event.currentTarget.releasePointerCapture(event.pointerId);
  };
  const navigate = (event) => {
    if (event.target !== event.currentTarget) return;
    const direction = { ArrowLeft: [40, 0], ArrowRight: [-40, 0], ArrowUp: [0, 40], ArrowDown: [0, -40] }[event.key];
    if (direction) {
      event.preventDefault();
      setView((previous) => ({ ...previous, x: previous.x + direction[0], y: previous.y + direction[1] }));
    } else if (event.key === "+" || event.key === "=") {
      event.preventDefault();
      zoom(1.2);
    } else if (event.key === "-") {
      event.preventDefault();
      zoom(1 / 1.2);
    } else if (event.key === "0" || event.key === "Home") {
      event.preventDefault();
      setView(fit());
    }
  };
  if (!members.length) return /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: "wf-team-org-empty", children: [
    /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(Icon, { name: "network", size: 26 }),
    /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("p", { children: t("\u6682\u65E0\u56E2\u961F\u6210\u5458") })
  ] });
  return /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: "wf-team-org", role: "region", "aria-label": t("\u56E2\u961F\u7EC4\u7EC7\u67B6\u6784"), children: [
    /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: "wf-team-org-controls", role: "toolbar", "aria-label": t("\u56FE\u8C31\u89C6\u56FE"), children: [
      /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("button", { type: "button", "aria-label": t("\u653E\u5927"), title: t("\u653E\u5927"), onClick: () => zoom(1.2), children: "\uFF0B" }),
      /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("output", { "aria-live": "off", children: [
        Math.round(view.scale * 100),
        "%"
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("button", { type: "button", "aria-label": t("\u7F29\u5C0F"), title: t("\u7F29\u5C0F"), onClick: () => zoom(1 / 1.2), children: "\u2212" }),
      /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("button", { type: "button", "aria-label": t("\u9002\u914D\u89C6\u56FE"), title: `${t("\u9002\u914D\u89C6\u56FE")} \xB7 0`, onClick: () => setView(fit()), children: /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("svg", { viewBox: "0 0 20 20", width: "16", height: "16", fill: "none", stroke: "currentColor", strokeWidth: "1.5", "aria-hidden": "true", children: /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("path", { d: "M7 3H3v4m10-4h4v4M3 13v4h4m10-4v4h-4" }) }) })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("div", { className: `wf-team-org-viewport${panning ? " is-panning" : ""}`, ref: viewport, tabIndex: 0, "aria-label": t("\u56E2\u961F\u7EC4\u7EC7\u67B6\u6784"), onKeyDown: navigate, onPointerDown: startPan, onPointerMove: pan, onPointerUp: endPan, onPointerCancel: endPan, onLostPointerCapture: endPan, children: /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: "wf-team-org-canvas", "data-scale": view.scale, style: { width: layout.width, height: layout.height, transform: `translate(${view.x}px, ${view.y}px) scale(${view.scale})` }, children: [
      /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("svg", { className: "wf-team-org-lines", width: layout.width, height: layout.height, "aria-hidden": "true", children: layout.edges.map((path, index) => /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("path", { d: path }, index)) }),
      layout.nodes.map(({ node, x, y }) => {
        const templateName = templateNames.get(node.member.templateId) ?? t("\u672A\u9009\u62E9\u5458\u5DE5\u6A21\u677F");
        const name = node.member.name?.trim() || templateName;
        const content = /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)(import_jsx_runtime5.Fragment, { children: [
          /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("span", { className: "wf-team-org-node-meta", children: [
            /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(Icon, { name: "person", size: 16 }),
            /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { children: t("\u7B2C {level} \u7EA7", { level: node.level }) })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("strong", { children: name }),
          name !== templateName && /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { className: "wf-team-org-template", children: templateName })
        ] });
        const style = { left: x, top: y, width: TEAM_ORG_CARD_WIDTH, height: TEAM_ORG_CARD_HEIGHT };
        const title = t("{name} \xB7 \u7B2C {level} \u7EA7", { name, level: node.level });
        return readOnly ? /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("div", { className: "wf-team-org-node is-read-only", style, title, children: content }, node.member.memberId) : /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(
          "button",
          {
            type: "button",
            className: `wf-team-org-node${selectedMemberId === node.member.memberId ? " is-selected" : ""}`,
            style,
            "aria-label": t("\u914D\u7F6E\u56E2\u961F\u6210\u5458 {name}", { name }),
            "aria-pressed": selectedMemberId === node.member.memberId,
            title,
            onClick: () => onSelect?.(node.member.memberId),
            children: content
          },
          node.member.memberId
        );
      })
    ] }) })
  ] });
}

// src/ui/LibrarianToggle.tsx
var import_react5 = require("react");
var import_jsx_runtime6 = require("react/jsx-runtime");
function LibrarianToggle({ enabled, disabled, onChange, compact = false }) {
  const { t } = useI18n();
  const descriptionId = (0, import_react5.useId)();
  if (compact) return /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("button", { type: "button", className: "wf-librarian-switch", role: "switch", "aria-label": t("\u8D44\u6599\u7BA1\u7406\u5458"), "aria-checked": enabled, disabled, onClick: () => onChange(!enabled), children: [
    /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("span", { className: "wf-librarian-switch-track", "aria-hidden": "true", children: /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("span", {}) }),
    /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("span", { children: t("\u8D44\u6599\u7BA1\u7406\u5458") })
  ] });
  return /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: "wf-librarian", "data-testid": "team-librarian", children: [
    /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: "wf-librarian-heading", children: [
      /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("label", { children: [
        /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("input", { type: "checkbox", checked: enabled, disabled, "aria-describedby": descriptionId, onChange: (event) => onChange(event.target.checked) }),
        /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(Icon, { name: "memory", size: 17 }),
        /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("strong", { children: t("\u8D44\u6599\u7BA1\u7406\u5458") })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("span", { className: `wf-pill ${enabled ? "wf-pill-ready" : ""}`, children: enabled ? t("\u5DF2\u542F\u7528") : t("\u5DF2\u5173\u95ED") })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("p", { id: descriptionId, children: t("\u81EA\u52A8\u6574\u7406\u56E2\u961F\u4E0E\u5458\u5DE5\u77E5\u8BC6\uFF0C\u6A21\u578B\u8DDF\u968F\u56E2\u961F\u8D1F\u8D23\u4EBA\u3002\u5173\u95ED\u540E\u505C\u6B62\u77E5\u8BC6\u5F52\u6863\u4E0E\u8BFB\u53D6\uFF0C\u4FDD\u7559\u5DF2\u6709\u77E5\u8BC6\u548C\u4EFB\u52A1\u8BB0\u5F55\u3002") })
  ] });
}

// src/ui/drafts.ts
var drafts = /* @__PURE__ */ new Map();
var activeDraft;
function readUiDraft(key) {
  const value = drafts.get(key);
  return value === void 0 ? void 0 : structuredClone(value);
}
function writeUiDraft(key, value) {
  drafts.set(key, structuredClone(value));
}
function activateUiDraft(key) {
  activeDraft = key;
}
function removeUiDraft(key) {
  drafts.delete(key);
}
function discardActiveUiDraft() {
  if (activeDraft) drafts.delete(activeDraft);
}
function clearWorkforceDrafts() {
  activeDraft = void 0;
  drafts.clear();
}

// src/domain/team-member-removal.ts
function removeTeamMember(members, workflows2, memberId, replacementMemberId) {
  const departing = members.find((member) => member.memberId === memberId);
  invariant(departing, "\u6B64\u56E2\u961F\u5C97\u4F4D\u5DF2\u4E0D\u5B58\u5728\uFF0C\u8BF7\u91CD\u65B0\u9009\u62E9");
  const affected = workflows2.some((workflow) => workflow.steps.some((step) => step.memberId === memberId));
  if (affected) invariant(replacementMemberId !== memberId && members.some((member) => member.memberId === replacementMemberId), "\u8BF7\u9009\u62E9\u6709\u6548\u7684\u6B65\u9AA4\u63A5\u624B\u4EBA\u540E\u518D\u79FB\u9664\u5C97\u4F4D");
  return {
    members: members.filter((member) => member.memberId !== memberId).map((member) => {
      if (member.reportsTo !== memberId) return structuredClone(member);
      const next = { ...member };
      if (departing.reportsTo) next.reportsTo = departing.reportsTo;
      else delete next.reportsTo;
      return next;
    }),
    workflows: workflows2.map((workflow) => ({ ...structuredClone(workflow), steps: workflow.steps.map((step) => ({ ...structuredClone(step), ...step.memberId === memberId ? { memberId: replacementMemberId } : {} })) }))
  };
}

// src/ui/TeamEditor.tsx
var import_jsx_runtime7 = require("react/jsx-runtime");
var draftFrom = (team) => ({
  name: team?.name ?? "",
  description: team?.description ?? "",
  settingsBundle: void 0,
  knowledgeEnabled: team?.knowledgeEnabled ?? true,
  members: structuredClone(team?.members ?? []),
  workflows: structuredClone(team?.workflows ?? []),
  baseVersion: team?.version ?? 0
});
function TeamEditor({ team, templates, settingsState, busy, unavailable = false, onDirty, onSave, onDelete }) {
  const { t, errorMessage } = useI18n();
  const cacheKey = `team-draft:${team?.id ?? "new"}`;
  const restored = readUiDraft(cacheKey);
  const rootId = (0, import_react6.useRef)(team?.id ?? restored?.settingsBundle?.root.id ?? "");
  if (!rootId.current) rootId.current = `team-${crypto.randomUUID()}`;
  const createdAt = (0, import_react6.useRef)(team?.createdAt ?? (/* @__PURE__ */ new Date()).toISOString());
  const [draft, setDraft] = (0, import_react6.useState)(() => ({ ...draftFrom(team), ...restored, knowledgeEnabled: restored?.knowledgeEnabled ?? team?.knowledgeEnabled ?? true }));
  const [dirty, setDirty] = (0, import_react6.useState)(!!restored);
  const [selectedHorse, setSelectedHorse] = (0, import_react6.useState)("");
  const [transferBusy, setTransferBusy] = (0, import_react6.useState)(false);
  const [transferError, setTransferError] = (0, import_react6.useState)("");
  const [removingMemberId, setRemovingMemberId] = (0, import_react6.useState)();
  const blocked = busy || unavailable || transferBusy;
  (0, import_react6.useEffect)(() => {
    onDirty(dirty);
  }, [dirty, onDirty]);
  (0, import_react6.useEffect)(() => {
    activateUiDraft(cacheKey);
    if (dirty) writeUiDraft(cacheKey, draft);
    else removeUiDraft(cacheKey);
  }, [cacheKey, dirty, draft]);
  (0, import_react6.useEffect)(() => {
    if (!dirty && !unavailable) setDraft(draftFrom(team));
  }, [team, dirty, unavailable]);
  const change = (value) => {
    if (!busy && !unavailable) {
      setDraft((current2) => ({ ...current2, ...value }));
      setTransferError("");
      setDirty(true);
    }
  };
  const members = draft.members;
  const allTemplates = [...draft.settingsBundle?.data.templates ?? [], ...templates.filter((template) => !draft.settingsBundle?.data.templates.some((imported) => imported.id === template.id))];
  const availableHorses = allTemplates.filter((template) => template.status !== "archived");
  const wouldCycle = (memberId, managerId) => {
    const seen = /* @__PURE__ */ new Set([memberId]);
    let next = managerId;
    while (next) {
      if (seen.has(next)) return true;
      seen.add(next);
      next = members.find((member) => member.memberId === next)?.reportsTo;
    }
    return false;
  };
  let workflowsReady = true;
  try {
    validateWorkflows(draft.workflows, "memberId", new Set(members.map((member) => member.memberId)));
  } catch {
    workflowsReady = false;
  }
  const root = { id: rootId.current, name: draft.name, description: draft.description, members: draft.members, workflows: draft.workflows, knowledgeEnabled: draft.knowledgeEnabled, version: draft.baseVersion || 1, createdAt: team?.createdAt ?? createdAt.current, updatedAt: team?.updatedAt ?? createdAt.current };
  async function saveDraft() {
    if (blocked) return;
    setTransferError("");
    try {
      const bundle = draft.settingsBundle && settingsState ? settingsBundleForSave(settingsState, "team", { ...root, name: draft.name.trim() }, draft.settingsBundle) : void 0;
      if (draft.settingsBundle && !bundle) throw new Error("\u914D\u7F6E\u4F9D\u8D56\u5C1A\u672A\u5C31\u7EEA\uFF0C\u8BF7\u91CD\u65B0\u6253\u5F00\u56E2\u961F\u540E\u4FDD\u5B58\u3002");
      const ok = await onSave(draft.name.trim(), draft.description, draft.members, draft.baseVersion, draft.workflows, draft.knowledgeEnabled, bundle);
      if (ok) {
        removeUiDraft(cacheKey);
        setDirty(false);
      }
    } catch (error) {
      setTransferError(error instanceof Error ? error.message : String(error));
    }
  }
  const removeMember = (memberId, replacementMemberId) => {
    if (blocked) return;
    try {
      change(removeTeamMember(draft.members, draft.workflows, memberId, replacementMemberId));
      setRemovingMemberId(void 0);
    } catch (error) {
      setTransferError(error instanceof Error ? error.message : String(error));
    }
  };
  return /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("main", { className: "wf-team-editor wf-team-editor-compact", children: [
    /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("header", { className: "wf-team-toolbar", children: [
      /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { className: "wf-team-identity", children: [
        /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("h2", { "aria-label": draft.name || t("\u65B0\u5EFA\u56E2\u961F"), children: /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("input", { className: "wf-team-name", "aria-label": t("\u56E2\u961F\u540D\u79F0"), value: draft.name, disabled: blocked, onChange: (event) => change({ name: event.target.value }), placeholder: t("\u8F93\u5165\u56E2\u961F\u540D\u79F0") }) }),
        /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("span", { children: [
          t("\u7EC4\u7EC7\u7ED3\u6784"),
          dirty && t(" \xB7 \u672A\u4FDD\u5B58")
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { className: "wf-object-header-actions", children: [
        /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(LibrarianToggle, { compact: true, enabled: draft.knowledgeEnabled, disabled: blocked, onChange: (knowledgeEnabled) => change({ knowledgeEnabled }) }),
        /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("button", { type: "button", className: "wf-button wf-danger-text", "aria-label": t("\u79FB\u9664\u56E2\u961F"), disabled: blocked || !onDelete, onClick: () => {
          if (window.confirm(t("\u786E\u5B9A\u79FB\u9664\u56E2\u961F\u201C{name}\u201D\uFF1F\u5DF2\u6709\u9879\u76EE\u5458\u5DE5\u4E0D\u4F1A\u88AB\u4FEE\u6539\u3002", { name: draft.name.trim() || team?.name || t("\u672A\u547D\u540D\u56E2\u961F") }))) void onDelete?.();
        }, children: [
          /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(Icon, { name: "trash", size: 15 }),
          t("\u79FB\u9664")
        ] }),
        settingsState && /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(ObjectSettingsTransfer, { state: settingsState, kind: "team", root, stagedBundle: draft.settingsBundle, disabled: busy || unavailable, onBusyChange: setTransferBusy, onImport: (bundle) => {
          const imported = bundle.data.teams.find((item) => item.id === bundle.root.id);
          if (!imported) throw new Error("\u5BFC\u5165\u6587\u4EF6\u7F3A\u5C11\u56E2\u961F\u914D\u7F6E\u3002");
          change({ name: imported.name, description: imported.description, members: structuredClone(imported.members), workflows: structuredClone(imported.workflows ?? []), knowledgeEnabled: imported.knowledgeEnabled ?? true, settingsBundle: structuredClone(bundle) });
          setSelectedHorse("");
        } }),
        /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("button", { type: "button", className: "wf-button wf-primary", "aria-label": t("\u4FDD\u5B58\u56E2\u961F"), disabled: blocked || !draft.name.trim() || !workflowsReady || !dirty && !!team || draft.members.some((member) => !member.templateId), onClick: () => void saveDraft(), children: [
          /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(Icon, { name: "check", size: 15 }),
          busy ? t("\u4FDD\u5B58\u4E2D\u2026") : t("\u4FDD\u5B58")
        ] })
      ] })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { className: "wf-team-content", children: [
      transferError && /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("p", { className: "wf-error-box", role: "alert", children: errorMessage(transferError) }),
      unavailable && /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("p", { className: "wf-error-box", role: "alert", children: t("\u6B64\u56E2\u961F\u5DF2\u88AB\u79FB\u9664\u3002\u5F53\u524D\u8349\u7A3F\u5DF2\u4FDD\u7559\uFF0C\u8BF7\u9009\u62E9\u5176\u4ED6\u56E2\u961F\u3002") }),
      /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("section", { className: "wf-team-sheet wf-team-chart-pane", "aria-label": t("\u7EC4\u7EC7\u7ED3\u6784"), children: [
        /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("fieldset", { className: "wf-team-workflow-fields wf-team-members", disabled: blocked, children: [
          /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { className: "wf-team-member-add", children: [
            /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("select", { "aria-label": t("\u9009\u62E9\u8981\u5F15\u8FDB\u4EBA\u5458"), value: selectedHorse, onChange: (event) => setSelectedHorse(event.target.value), children: [
              /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("option", { value: "", children: t("\u9009\u62E9\u8981\u5F15\u8FDB\u4EBA\u5458") }),
              availableHorses.map((template) => /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("option", { value: template.id, children: [
                template.name,
                " \xB7 v",
                template.version
              ] }, template.id))
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("button", { type: "button", className: "wf-button", disabled: !selectedHorse, onClick: () => {
              const template = availableHorses.find((item) => item.id === selectedHorse);
              if (template) change({ members: [...members, { memberId: `member-${crypto.randomUUID()}`, templateId: template.id, name: template.name }] });
              setSelectedHorse("");
            }, children: [
              /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(Icon, { name: "plus", size: 14 }),
              t("\u5F15\u5165\u56E2\u961F")
            ] })
          ] }),
          !availableHorses.length && /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("p", { className: "wf-hint", children: t("\u5148\u5728\u81EA\u7531\u804C\u4E1A\u4EBA\u5E93\u4E2D\u914D\u7F6E\u5C97\u4F4D\uFF0C\u518D\u5C06\u5C97\u4F4D\u5F15\u5165\u56E2\u961F\u3002") }),
          /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("div", { className: "wf-team-member-grid", children: members.map((member) => {
            const memberName = member.name?.trim() || allTemplates.find((template) => template.id === member.templateId)?.name || t("\u672A\u547D\u540D\u5C97\u4F4D");
            const usedByWorkflow = draft.workflows.some((workflow) => workflow.steps.some((step) => step.memberId === member.memberId));
            return /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { className: "wf-team-member-row", children: [
              /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(TextField, { label: t("\u56E2\u961F\u5C97\u4F4D"), value: member.name ?? allTemplates.find((template) => template.id === member.templateId)?.name ?? "", onChange: (name) => change({ members: members.map((item) => item.memberId === member.memberId ? { ...item, name } : item) }) }),
              /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)(SelectField, { label: t("\u4E0A\u4E00\u7EA7"), value: member.reportsTo ?? "", onChange: (reportsTo) => change({ members: members.map((item) => item.memberId === member.memberId ? { ...item, reportsTo: reportsTo || void 0 } : item) }), children: [
                /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("option", { value: "", children: t("\u56E2\u961F\u8D1F\u8D23\u4EBA / \u65E0\u4E0A\u7EA7") }),
                members.filter((item) => !wouldCycle(member.memberId, item.memberId)).map((item) => /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("option", { value: item.memberId, children: item.name || allTemplates.find((template) => template.id === item.templateId)?.name }, item.memberId))
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("button", { type: "button", className: "wf-icon-button wf-danger-text", "aria-label": t("\u79FB\u9664\u5C97\u4F4D {name}", { name: memberName }), title: t("\u79FB\u9664\u5C97\u4F4D {name}", { name: memberName }), onClick: () => {
                if (usedByWorkflow) setRemovingMemberId(member.memberId);
                else if (window.confirm(t("\u786E\u5B9A\u79FB\u9664\u56E2\u961F\u5C97\u4F4D\u201C{name}\u201D\uFF1F", { name: memberName }))) removeMember(member.memberId);
              }, children: /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(Icon, { name: "trash", size: 15 }) })
            ] }, member.memberId);
          }) })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(TeamOrgChart, { members, templates: allTemplates, readOnly: true })
      ] })
    ] }),
    removingMemberId && members.some((member) => member.memberId === removingMemberId) && /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(TeamMemberRemovalDialog, { memberId: removingMemberId, members, templates: allTemplates, workflows: draft.workflows, disabled: blocked, onClose: () => setRemovingMemberId(void 0), onConfirm: (replacement) => removeMember(removingMemberId, replacement) })
  ] });
}
function TeamMemberRemovalDialog({ memberId, members, templates, workflows: workflows2, disabled, onClose, onConfirm }) {
  const { t, errorMessage } = useI18n();
  const dialog = (0, import_react6.useRef)(null);
  const member = members.find((item) => item.memberId === memberId);
  const choices = members.filter((item) => item.memberId !== memberId);
  const [replacement, setReplacement] = (0, import_react6.useState)(member.reportsTo ?? "");
  const nameOf = (item) => item.name?.trim() || templates.find((template) => template.id === item.templateId)?.name || t("\u672A\u547D\u540D\u5C97\u4F4D");
  const affected = workflows2.flatMap((workflow) => workflow.steps.filter((step) => step.memberId === memberId).map((step) => ({ workflow: workflow.name, step: step.name, id: `${workflow.id}/${step.id}` })));
  (0, import_react6.useEffect)(() => {
    const previous = document.activeElement instanceof HTMLElement ? document.activeElement : void 0;
    const element = dialog.current;
    element?.showModal();
    element?.querySelector("select")?.focus();
    return () => {
      element?.close();
      if (previous?.isConnected) previous.focus();
    };
  }, []);
  return /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("dialog", { ref: dialog, className: "wf-team-removal-dialog", "aria-label": t("\u79FB\u9664\u56E2\u961F\u5C97\u4F4D"), onKeyDown: (event) => {
    if (event.key === "Escape" || event.key === "Tab") event.stopPropagation();
  }, onCancel: (event) => {
    event.preventDefault();
    onClose();
  }, children: [
    /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("header", { children: [
      /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("h2", { children: t("\u79FB\u9664\u56E2\u961F\u5C97\u4F4D") }),
      /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("button", { type: "button", className: "wf-icon-button", "aria-label": t("\u5173\u95ED\u5C97\u4F4D\u79FB\u9664"), onClick: onClose, children: /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(Icon, { name: "close", size: 18 }) })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("form", { onSubmit: (event) => {
      event.preventDefault();
      if (!disabled && choices.some((item) => item.memberId === replacement)) onConfirm(replacement);
    }, children: [
      /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("p", { children: t("\u786E\u5B9A\u79FB\u9664\u201C{name}\u201D\uFF1F\u8BF7\u4E3A\u4EE5\u4E0B {count} \u4E2A\u6B65\u9AA4\u9009\u62E9\u63A5\u624B\u4EBA\u3002", { name: nameOf(member), count: affected.length }) }),
      /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("ul", { "aria-label": t("\u9700\u8981\u4EA4\u63A5\u7684\u6B65\u9AA4"), children: affected.map((item) => /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("li", { children: [
        item.workflow,
        " \xB7 ",
        item.step
      ] }, item.id)) }),
      /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)(SelectField, { label: t("\u6B65\u9AA4\u63A5\u624B\u4EBA"), value: replacement, onChange: setReplacement, disabled, children: [
        /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("option", { value: "", children: t("\u9009\u62E9\u63A5\u624B\u4EBA") }),
        choices.map((item) => /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("option", { value: item.memberId, children: nameOf(item) }, item.memberId))
      ] }),
      !choices.length && /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("p", { role: "alert", children: t("\u8BF7\u5148\u5F15\u5165\u63A5\u624B\u4EBA\uFF0C\u518D\u79FB\u9664\u6B64\u5C97\u4F4D\u3002") }),
      /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("p", { className: "wf-hint", children: t("\u4FDD\u5B58\u56E2\u961F\u540E\u751F\u6548\u3002\u76F4\u5C5E\u4E0B\u5C5E\u6539\u4E3A\u5411\u539F\u4E0A\u4E00\u7EA7\u6C47\u62A5\uFF0C\u5DF2\u6709\u9879\u76EE\u5458\u5DE5\u3001\u77E5\u8BC6\u548C\u4EFB\u52A1\u8BB0\u5F55\u4FDD\u7559\u3002") }),
      /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("footer", { children: [
        /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("button", { type: "button", className: "wf-button", onClick: onClose, children: t("\u53D6\u6D88") }),
        /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("button", { type: "submit", className: "wf-button wf-danger-text", disabled: disabled || !choices.some((item) => item.memberId === replacement), children: t("\u786E\u8BA4\u79FB\u9664") })
      ] })
    ] })
  ] });
}

// src/ui/TeamSidebar.tsx
var import_react8 = require("react");

// src/domain/library-order.ts
function mergeVisibleOrder(allIds, visibleIds) {
  const visible = new Set(visibleIds);
  let index = 0;
  return allIds.map((id) => visible.has(id) ? visibleIds[index++] : id);
}

// src/ui/useLibraryReorder.ts
var import_react7 = require("react");
function useLibraryReorder(ids, disabled, onReorder) {
  const { t } = useI18n();
  const group = (0, import_react7.useId)();
  const pointer = (0, import_react7.useRef)(void 0);
  const suppressClick = (0, import_react7.useRef)(false);
  const committing = (0, import_react7.useRef)(false);
  const [dragId, setDragId] = (0, import_react7.useState)();
  const [drop, setDrop] = (0, import_react7.useState)();
  const [announcement, setAnnouncement] = (0, import_react7.useState)("");
  const clear = () => {
    pointer.current = void 0;
    setDragId(void 0);
    setDrop(void 0);
  };
  (0, import_react7.useEffect)(() => {
    const cancel = (event) => {
      if (event.key !== "Escape" || !pointer.current) return;
      event.preventDefault();
      event.stopPropagation();
      suppressClick.current = true;
      clear();
    };
    document.addEventListener("keydown", cancel, true);
    return () => document.removeEventListener("keydown", cancel, true);
  }, []);
  (0, import_react7.useEffect)(() => {
    if (disabled) clear();
  }, [disabled]);
  const destination = (x, y) => {
    const row = document.elementFromPoint(x, y)?.closest("[data-library-order-id]");
    if (row?.dataset.libraryOrderGroup !== group || !ids.includes(row.dataset.libraryOrderId)) return;
    const box = row.getBoundingClientRect();
    return { id: row.dataset.libraryOrderId, after: y > box.top + box.height / 2 };
  };
  async function commit(next, focusId) {
    if (disabled || committing.current || next.every((id, index) => id === ids[index])) return;
    committing.current = true;
    try {
      const result = await onReorder(next);
      setAnnouncement(result === false ? "\u6392\u5E8F\u672A\u4FDD\u5B58\uFF0C\u8BF7\u67E5\u770B\u9519\u8BEF\u63D0\u793A\u540E\u91CD\u8BD5\u3002" : "\u6392\u5E8F\u5DF2\u4FDD\u5B58\uFF0C\u4F7F\u7528 Alt \u52A0\u4E0A\u4E0B\u65B9\u5411\u952E\u7EE7\u7EED\u8C03\u6574\u3002");
    } catch {
      setAnnouncement("\u6392\u5E8F\u672A\u4FDD\u5B58\uFF0C\u8BF7\u67E5\u770B\u9519\u8BEF\u63D0\u793A\u540E\u91CD\u8BD5\u3002");
    } finally {
      committing.current = false;
      requestAnimationFrame(() => {
        const row = [...document.querySelectorAll("[data-library-order-id]")].find((row2) => row2.dataset.libraryOrderGroup === group && row2.dataset.libraryOrderId === focusId);
        row?.focus({ preventScroll: true });
      });
    }
  }
  const move = (event) => {
    const source = pointer.current;
    if (!source || disabled) return;
    if (!source.moving && Math.hypot(event.clientX - source.x, event.clientY - source.y) < 5) return;
    source.moving = true;
    suppressClick.current = true;
    setDragId(source.id);
    const sidebar = event.currentTarget.closest(".wf-sidebar");
    if (sidebar) {
      const bounds = sidebar.getBoundingClientRect();
      if (event.clientY < bounds.top + 30) sidebar.scrollTop -= 12;
      else if (event.clientY > bounds.bottom - 30) sidebar.scrollTop += 12;
    }
    setDrop(destination(event.clientX, event.clientY));
  };
  function rowProps(id) {
    return {
      "data-library-order-id": id,
      "data-library-order-group": group,
      "data-library-movable": !disabled && ids.length > 1,
      "aria-keyshortcuts": "Alt+ArrowUp Alt+ArrowDown",
      "aria-description": t("\u6309\u4F4F\u9F20\u6807\u4E0A\u4E0B\u62D6\u62FD\u6392\u5E8F\uFF1B\u4E5F\u53EF\u6309 Alt \u52A0\u4E0A\u4E0B\u65B9\u5411\u952E\u3002"),
      className: `${dragId === id ? " wf-library-order-dragging" : ""}${drop?.id === id && dragId !== id ? ` wf-library-order-${drop.after ? "after" : "before"}` : ""}`,
      onPointerDown: (event) => {
        suppressClick.current = false;
        if (disabled || ids.length < 2 || event.button !== 0 || event.pointerType === "touch") return;
        pointer.current = { id, x: event.clientX, y: event.clientY, moving: false };
        event.currentTarget.setPointerCapture(event.pointerId);
      },
      onPointerMove: move,
      onPointerUp: (event) => {
        const source = pointer.current, target = source?.moving ? destination(event.clientX, event.clientY) : void 0;
        clear();
        if (event.currentTarget.hasPointerCapture(event.pointerId)) event.currentTarget.releasePointerCapture(event.pointerId);
        if (!source || !target || source.id === target.id || disabled) return;
        const next = ids.filter((item) => item !== source.id);
        next.splice(next.indexOf(target.id) + (target.after ? 1 : 0), 0, source.id);
        void commit(next, source.id);
      },
      onPointerCancel: clear,
      onLostPointerCapture: clear,
      onClickCapture: (event) => {
        if (suppressClick.current) {
          event.preventDefault();
          event.stopPropagation();
          suppressClick.current = false;
        }
      },
      onKeyDown: (event) => {
        if (disabled || !event.altKey || !["ArrowUp", "ArrowDown"].includes(event.key)) return;
        event.preventDefault();
        const from = ids.indexOf(id), to = from + (event.key === "ArrowUp" ? -1 : 1);
        if (from < 0 || to < 0 || to >= ids.length) return;
        const next = [...ids];
        [next[from], next[to]] = [next[to], next[from]];
        void commit(next, id);
      }
    };
  }
  return { rowProps, announcement: t(announcement) };
}

// src/ui/TeamSidebar.tsx
var import_jsx_runtime8 = require("react/jsx-runtime");
function TeamSidebar({ teams, templates, query, activeTeamId, onSelect, reorderDisabled = false, onReorder }) {
  const { t } = useI18n();
  const [expanded, setExpanded] = (0, import_react8.useState)(() => new Set(activeTeamId ? [activeTeamId] : teams[0] ? [teams[0].id] : []));
  const search = query.trim().toLocaleLowerCase();
  const nameOf = (node) => node.member.name || templates.find((template) => template.id === node.member.templateId)?.name || t("\u672A\u914D\u7F6E\u5458\u5DE5");
  const matches = (node) => nameOf(node).toLocaleLowerCase().includes(search) || node.children.some(matches);
  const visibleTeams = teams.filter((team) => !search || team.name.toLocaleLowerCase().includes(search) || buildTeamHierarchy(team.members).some(matches));
  const teamOrder = useLibraryReorder(visibleTeams.map((team) => team.id), reorderDisabled || !onReorder, (ids) => onReorder?.(mergeVisibleOrder(teams.map((team) => team.id), ids)) ?? Promise.resolve());
  function members(nodes, teamId, filter) {
    return /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("ul", { className: "wf-team-nav-members", children: nodes.filter((node) => !filter || matches(node)).map((node) => /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("li", { children: [
      /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("div", { className: "wf-team-nav-member is-read-only", title: t("{name} \xB7 \u7B2C {level} \u7EA7", { name: nameOf(node), level: node.level }), children: [
        /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(Icon, { name: "person", size: 14 }),
        /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("span", { children: nameOf(node) })
      ] }),
      node.children.length > 0 && members(node.children, teamId, filter)
    ] }, node.member.memberId)) });
  }
  return /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("div", { className: "wf-team-nav", children: [
    /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("span", { className: "wf-library-order-status", role: "status", children: teamOrder.announcement }),
    visibleTeams.map((team) => {
      const roots = buildTeamHierarchy(team.members);
      const teamMatches = team.name.toLocaleLowerCase().includes(search);
      if (search && !teamMatches && !roots.some(matches)) return null;
      const open = expanded.has(team.id) || !!search;
      const contentId = `wf-team-members-${team.id}`;
      return /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("div", { children: [
        /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("button", { ...teamOrder.rowProps(team.id), className: `wf-nav-flat wf-team-nav-heading ${activeTeamId === team.id ? "is-active" : ""}${teamOrder.rowProps(team.id).className}`, "aria-label": team.name, "aria-expanded": open, "aria-controls": contentId, onClick: () => {
          if (!onSelect(team.id)) return;
          setExpanded((current2) => {
            const next = new Set(current2);
            if (current2.has(team.id)) next.delete(team.id);
            else next.add(team.id);
            return next;
          });
        }, children: [
          /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(Icon, { name: "chevron", className: open ? "is-open" : "", size: 13 }),
          /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(Icon, { name: "people", size: 15 }),
          /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("span", { className: "wf-ellipsis", children: team.name }),
          /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("small", { children: team.members.length })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("div", { id: contentId, hidden: !open, children: team.members.length ? members(roots, team.id, !!search && !teamMatches) : /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("p", { className: "wf-team-nav-empty", children: t("\u6682\u65E0\u5458\u5DE5") }) })
      ] }, team.id);
    })
  ] });
}

// src/ui/EmployeeEditor.tsx
var import_react14 = require("react");

// src/knowledge/software-knowledge.ts
var memoryConcepts = [
  ["evidence", "\u539F\u59CB\u8BC1\u636E", "\u80FD\u591F\u5B9A\u4F4D\u5230\u5177\u4F53\u6587\u4EF6\u3001\u8D44\u6599\u7248\u672C\u548C\u884C\u53F7\u7684\u89C2\u5BDF\u6216\u8BB0\u5F55\uFF1B\u53C2\u8003\u65B9\u6CD5\u4E0D\u80FD\u66FF\u4EE3\u9879\u76EE\u8BC1\u636E\u3002"],
  ["candidate", "\u5019\u9009\u7EFC\u5408", "\u7531\u8D44\u6599\u6574\u7406\u6216\u5206\u6790\u5F97\u5230\u3001\u5C1A\u672A\u7ECF\u8FC7\u4EBA\u5DE5\u786E\u8BA4\u7684\u89E3\u91CA\uFF0C\u5E94\u4FDD\u7559\u6765\u6E90\u3001\u4E0D\u786E\u5B9A\u6027\u4E0E\u9002\u7528\u6761\u4EF6\u3002"],
  ["review", "\u4EBA\u5DE5\u9A8C\u6536", "\u7528\u6237\u4F9D\u636E\u7EA6\u5B9A\u6807\u51C6\u68C0\u67E5\u771F\u5B9E\u4EA4\u4ED8\u53CA\u8BC1\u636E\uFF0C\u5E76\u51B3\u5B9A\u63A5\u53D7\u3001\u9000\u56DE\u6216\u4FDD\u7559\u5F85\u786E\u8BA4\u4E8B\u9879\u3002"],
  ["memory", "\u5DF2\u786E\u8BA4\u8BB0\u5FC6", "\u7ECF\u7528\u6237\u660E\u786E\u786E\u8BA4\u6216\u6709\u5DF2\u9A8C\u6536\u6210\u679C\u652F\u6301\u7684\u957F\u671F\u8BB0\u5F55\uFF0C\u4FDD\u7559\u6765\u6E90\u3001\u7248\u672C\u3001\u9002\u7528\u8303\u56F4\u53CA\u91CD\u65B0\u6838\u9A8C\u6761\u4EF6\u3002"]
];
var memoryRelations = [["candidate", "\u4F9D\u636E", "evidence"], ["review", "\u6838\u5BF9", "evidence"], ["memory", "\u7ECF\u8FC7", "review"], ["memory", "\u4FDD\u7559\u6765\u6E90", "evidence"]];
var references = [
  { role: "product", title: "\u4EA7\u54C1\u8D1F\u8D23\u4EBA\u7684\u9700\u6C42\u4E0E\u9A8C\u6536\u77E5\u8BC6", concepts: [
    ["requirements", "\u7528\u6237\u9700\u6C42", "\u63CF\u8FF0\u7528\u6237\u76EE\u6807\u3001\u5F53\u524D\u95EE\u9898\u3001\u7EA6\u675F\u4E0E\u6210\u529F\u6761\u4EF6\uFF1B\u672A\u786E\u8BA4\u5047\u8BBE\u5355\u5217\uFF0C\u4E0D\u66FF\u7528\u6237\u51B3\u5B9A\u5173\u952E\u53D6\u820D\u3002"],
    ["scope", "\u8303\u56F4\u8FB9\u754C", "\u5B9A\u4E49\u672C\u6B21\u4EA4\u4ED8\u8986\u76D6\u7684\u9700\u6C42\u3001\u660E\u786E\u7684\u975E\u76EE\u6807\u548C\u4F9D\u8D56\uFF0C\u53D8\u66F4\u65F6\u6838\u5BF9\u6210\u672C\u4E0E\u5F71\u54CD\u3002"],
    ["criteria", "\u9A8C\u6536\u6807\u51C6", "\u4E3A\u9700\u6C42\u7ED9\u51FA\u53EF\u89C2\u5BDF\u3001\u53EF\u9A8C\u8BC1\u7684\u5B8C\u6210\u6761\u4EF6\uFF0C\u5305\u62EC\u6B63\u5E38\u3001\u5931\u8D25\u548C\u8FB9\u754C\u884C\u4E3A\u3002"],
    ["priority", "\u9700\u6C42\u4F18\u5148\u7EA7", "\u7ED3\u5408\u7528\u6237\u4EF7\u503C\u3001\u98CE\u9669\u3001\u4F9D\u8D56\u4E0E\u8D44\u6E90\u5B89\u6392\u5B9E\u65BD\u987A\u5E8F\uFF0C\u5173\u952E\u53D6\u820D\u7531\u7528\u6237\u786E\u8BA4\u3002"],
    ["coverage", "\u9700\u6C42\u8986\u76D6", "\u5C06\u9700\u6C42\u5173\u8054\u5230\u5B9E\u9645\u4EA4\u4ED8\u4E0E\u6D4B\u8BD5\u8BC1\u636E\uFF0C\u6807\u660E\u672A\u5B9E\u73B0\u3001\u672A\u9A8C\u8BC1\u53CA\u5269\u4F59\u98CE\u9669\u3002"]
  ], relations: [["requirements", "\u9650\u5B9A", "scope"], ["requirements", "\u5B9A\u4E49", "criteria"], ["priority", "\u6392\u5E8F", "requirements"], ["coverage", "\u8FFD\u6EAF", "requirements"], ["coverage", "\u5F15\u7528", "evidence"], ["review", "\u4F9D\u636E", "criteria"]] },
  { role: "architect", title: "\u6280\u672F\u8D1F\u8D23\u4EBA\u7684\u67B6\u6784\u4E0E\u5951\u7EA6\u77E5\u8BC6", concepts: [
    ["quality", "\u8D28\u91CF\u5C5E\u6027", "\u4ECE\u4E1A\u52A1\u76EE\u6807\u63D0\u53D6\u6027\u80FD\u3001\u53EF\u9760\u6027\u3001\u5B89\u5168\u3001\u53EF\u7EF4\u62A4\u6027\u7B49\u8D28\u91CF\u8981\u6C42\uFF0C\u5E76\u7ED9\u51FA\u5177\u4F53\u573A\u666F\u4E0E\u6D4B\u91CF\u6761\u4EF6\u3002"],
    ["boundary", "\u6A21\u5757\u8FB9\u754C", "\u6309\u804C\u8D23\u4E0E\u53D8\u5316\u539F\u56E0\u5212\u5206\u6A21\u5757\uFF0C\u660E\u786E\u6570\u636E\u5F52\u5C5E\u3001\u4F9D\u8D56\u65B9\u5411\u4E0E\u751F\u547D\u5468\u671F\u3002"],
    ["contract", "\u63A5\u53E3\u5951\u7EA6", "\u5B9A\u4E49\u8F93\u5165\u3001\u8F93\u51FA\u3001\u4E0D\u53D8\u91CF\u3001\u9519\u8BEF\u3001\u5E76\u53D1\u3001\u6743\u9650\u53CA\u517C\u5BB9\u8981\u6C42\uFF0C\u4F9B\u5B9E\u73B0\u548C\u9A8C\u8BC1\u5171\u540C\u6838\u5BF9\u3002"],
    ["decision", "\u67B6\u6784\u51B3\u7B56", "\u8BB0\u5F55\u73B0\u72B6\u8BC1\u636E\u3001\u5907\u9009\u65B9\u6848\u3001\u53D6\u820D\u3001\u9002\u7528\u6761\u4EF6\u53CA\u540E\u679C\uFF1B\u7ED3\u8BBA\u968F\u5173\u952E\u8BC1\u636E\u53D8\u5316\u91CD\u65B0\u8BC4\u4F30\u3002"],
    ["recovery", "\u6545\u969C\u6062\u590D", "\u9488\u5BF9\u8D85\u65F6\u3001\u53D6\u6D88\u3001\u91CD\u8BD5\u3001\u90E8\u5206\u5931\u8D25\u4E0E\u8FDB\u7A0B\u91CD\u542F\u5B9A\u4E49\u6062\u590D\u884C\u4E3A\uFF0C\u9632\u6B62\u91CD\u590D\u6267\u884C\u548C\u6570\u636E\u4E22\u5931\u3002"]
  ], relations: [["quality", "\u7EA6\u675F", "decision"], ["decision", "\u5212\u5206", "boundary"], ["boundary", "\u901A\u8FC7\u63A5\u53E3\u534F\u4F5C", "contract"], ["contract", "\u89C4\u5B9A", "recovery"], ["decision", "\u4F9D\u636E", "evidence"], ["review", "\u6838\u9A8C", "contract"]] },
  { role: "designer", title: "\u8BBE\u8BA1\u5E08\u7684\u4EA4\u4E92\u4E0E\u4F53\u9A8C\u77E5\u8BC6", concepts: [
    ["task", "\u7528\u6237\u4EFB\u52A1", "\u4ECE\u7528\u6237\u76EE\u6807\u53CA\u4F7F\u7528\u573A\u666F\u7EC4\u7EC7\u5173\u952E\u8DEF\u5F84\uFF0C\u660E\u786E\u64CD\u4F5C\u524D\u63D0\u3001\u53CD\u9988\u4E0E\u5B8C\u6210\u72B6\u6001\u3002"],
    ["information", "\u4FE1\u606F\u67B6\u6784", "\u6309\u7528\u6237\u4EFB\u52A1\u5B89\u6392\u5185\u5BB9\u5C42\u7EA7\u3001\u5BFC\u822A\u3001\u547D\u540D\u548C\u4FE1\u606F\u4F18\u5148\u7EA7\uFF0C\u907F\u514D\u6982\u5FF5\u6DF7\u7528\u3002"],
    ["state", "\u4EA4\u4E92\u72B6\u6001", "\u5B9A\u4E49\u6B63\u5E38\u3001\u7A7A\u3001\u52A0\u8F7D\u3001\u9519\u8BEF\u3001\u7981\u7528\u548C\u6743\u9650\u53D7\u9650\u72B6\u6001\uFF0C\u4EE5\u53CA\u53D6\u6D88\u3001\u91CD\u8BD5\u4E0E\u6062\u590D\u8DEF\u5F84\u3002"],
    ["accessibility", "\u53EF\u8BBF\u95EE\u6027", "\u4FDD\u8BC1\u952E\u76D8\u64CD\u4F5C\u3001\u7126\u70B9\u987A\u5E8F\u3001\u8BED\u4E49\u6807\u7B7E\u3001\u6587\u672C\u5BF9\u6BD4\u548C\u975E\u989C\u8272\u53CD\u9988\uFF0C\u517C\u987E\u4E0D\u540C\u7A97\u53E3\u5C3A\u5BF8\u3002"],
    ["experience", "\u4F53\u9A8C\u9A8C\u6536", "\u5728\u771F\u5B9E\u754C\u9762\u6838\u5BF9\u4EFB\u52A1\u8DEF\u5F84\u3001\u72B6\u6001\u3001\u54CD\u5E94\u5F0F\u548C\u53EF\u8BBF\u95EE\u6027\uFF1B\u622A\u56FE\u4E0D\u80FD\u66FF\u4EE3\u53EF\u64CD\u4F5C\u6027\u9A8C\u8BC1\u3002"]
  ], relations: [["task", "\u7EC4\u7EC7", "information"], ["task", "\u9700\u8981", "state"], ["state", "\u9075\u5FAA", "accessibility"], ["experience", "\u6838\u5BF9", "task"], ["experience", "\u5F15\u7528", "evidence"], ["review", "\u4F9D\u636E", "experience"]] },
  { role: "developer", title: "\u5F00\u53D1\u4EBA\u5458\u7684\u5B9E\u73B0\u4E0E\u4FEE\u590D\u77E5\u8BC6", concepts: [
    ["contract", "\u5B9E\u65BD\u5951\u7EA6", "\u5728\u4FEE\u6539\u524D\u786E\u8BA4\u8F93\u5165\u8F93\u51FA\u3001\u4E0D\u53D8\u91CF\u3001\u8FB9\u754C\u3001\u4F9D\u8D56\u548C\u9A8C\u6536\u6761\u4EF6\uFF0C\u5E76\u6838\u5BF9\u73B0\u6709\u5B9E\u73B0\u3002"],
    ["increment", "\u589E\u91CF\u5B9E\u73B0", "\u628A\u6539\u52A8\u62C6\u6210\u53EF\u72EC\u7ACB\u9A8C\u8BC1\u7684\u5C0F\u5DE5\u4F5C\u5305\uFF0C\u8986\u76D6\u6B63\u5E38\u3001\u5931\u8D25\u3001\u5E76\u53D1\u4E0E\u6062\u590D\u884C\u4E3A\u3002"],
    ["regression", "\u56DE\u5F52\u6D4B\u8BD5", "\u7528\u80FD\u590D\u73B0\u5B9E\u9645\u7F3A\u9677\u6216\u68C0\u67E5\u53EF\u89C2\u5BDF\u884C\u4E3A\u7684\u65AD\u8A00\u4FDD\u62A4\u5951\u7EA6\uFF0C\u907F\u514D\u53EA\u955C\u50CF\u5B9E\u73B0\u7EC6\u8282\u3002"],
    ["cause", "\u6839\u56E0\u5206\u6790", "\u4ECE\u7A33\u5B9A\u590D\u73B0\u3001\u65E5\u5FD7\u3001\u8F93\u5165\u548C\u72B6\u6001\u53D8\u5316\u5F62\u6210\u53EF\u8BC1\u4F2A\u89E3\u91CA\uFF0C\u9A8C\u8BC1\u4FEE\u590D\u6D88\u9664\u4E86\u539F\u56E0\u800C\u4E0D\u53EA\u662F\u73B0\u8C61\u3002"],
    ["delivery", "\u4EE3\u7801\u4EA4\u4ED8", "\u63D0\u4F9B\u5B9E\u9645\u53D8\u66F4\u3001\u6267\u884C\u547D\u4EE4\u3001\u6D4B\u8BD5\u7ED3\u679C\u53CA\u672A\u89E3\u51B3\u9650\u5236\uFF0C\u7ECF\u8FC7\u72EC\u7ACB\u5BA1\u67E5\u548C\u9A8C\u6536\u540E\u4EA4\u63A5\u3002"]
  ], relations: [["increment", "\u9075\u5FAA", "contract"], ["regression", "\u4FDD\u62A4", "contract"], ["cause", "\u4F9D\u636E", "evidence"], ["cause", "\u6307\u5BFC", "increment"], ["delivery", "\u9644\u5E26", "regression"], ["review", "\u6838\u5BF9", "delivery"]] },
  { role: "tester", title: "\u6D4B\u8BD5\u8D1F\u8D23\u4EBA\u7684\u9A8C\u8BC1\u4E0E\u6027\u80FD\u77E5\u8BC6", concepts: [
    ["risk", "\u98CE\u9669\u6D4B\u8BD5\u77E9\u9635", "\u628A\u9700\u6C42\u3001\u5173\u952E\u8D28\u91CF\u98CE\u9669\u548C\u5931\u8D25\u6A21\u5F0F\u6620\u5C04\u4E3A\u6D4B\u8BD5\u573A\u666F\uFF0C\u660E\u786E\u73AF\u5883\u3001\u6B65\u9AA4\u3001\u9884\u671F\u4E0E\u8986\u76D6\u7F3A\u53E3\u3002"],
    ["functional", "\u529F\u80FD\u9A8C\u8BC1", "\u6838\u5BF9\u6B63\u5E38\u3001\u5931\u8D25\u3001\u8FB9\u754C\u3001\u6743\u9650\u3001\u5E76\u53D1\u3001\u6062\u590D\u4E0E\u6570\u636E\u9694\u79BB\uFF0C\u533A\u5206\u6A21\u62DF\u4E0E\u771F\u5B9E\u7CFB\u7EDF\u8BC1\u636E\u3002"],
    ["load", "\u6027\u80FD\u8D1F\u8F7D", "\u8BB0\u5F55\u6570\u636E\u89C4\u6A21\u3001\u5E76\u53D1\u3001\u9884\u70ED\u3001\u6837\u672C\u3001\u5206\u4F4D\u6570\u53CA\u8D44\u6E90\u73AF\u5883\uFF1B\u4E00\u6B21\u6D4B\u91CF\u4E0D\u80FD\u4EE3\u8868\u751F\u4EA7\u5BB9\u91CF\u3002"],
    ["reproduction", "\u7F3A\u9677\u590D\u73B0", "\u4FDD\u7559\u8F93\u5165\u3001\u524D\u7F6E\u72B6\u6001\u3001\u6B65\u9AA4\u3001\u9884\u671F\u548C\u5B9E\u9645\u7ED3\u679C\uFF0C\u4F7F\u95EE\u9898\u53EF\u72EC\u7ACB\u91CD\u590D\u5B9A\u4F4D\u3002"],
    ["regression", "\u56DE\u5F52\u8BC1\u636E", "\u5728\u4FEE\u590D\u540E\u7684\u76F8\u540C\u6761\u4EF6\u91CD\u8DD1\u76F8\u5173\u573A\u666F\u5E76\u6838\u5BF9\u76F8\u90BB\u98CE\u9669\uFF0C\u672A\u6267\u884C\u68C0\u67E5\u5FC5\u987B\u660E\u786E\u5217\u51FA\u3002"]
  ], relations: [["risk", "\u7EC4\u7EC7", "functional"], ["risk", "\u5B9A\u4E49", "load"], ["reproduction", "\u63D0\u4F9B", "evidence"], ["regression", "\u590D\u6838", "reproduction"], ["regression", "\u8865\u5145", "functional"], ["review", "\u4F9D\u636E", "regression"]] },
  { role: "operator", title: "\u8FD0\u7EF4\u8D1F\u8D23\u4EBA\u7684\u4EA4\u4ED8\u4E0E\u751F\u547D\u5468\u671F\u77E5\u8BC6", concepts: [
    ["build", "\u53EF\u590D\u73B0\u6784\u5EFA", "\u56FA\u5B9A\u6E90\u7248\u672C\u3001\u4F9D\u8D56\u4E0E\u6784\u5EFA\u547D\u4EE4\uFF0C\u8BF4\u660E\u5DE5\u5177\u548C\u73AF\u5883\u6761\u4EF6\uFF0C\u4EA7\u51FA\u53EF\u5BA1\u67E5\u7684\u5B9E\u9645\u5236\u54C1\u3002"],
    ["archive", "\u7248\u672C\u5F52\u6863", "\u5C06\u5B89\u88C5\u5305\u3001\u7248\u672C\u3001SHA-256\u3001\u8BB8\u53EF\u3001\u53D8\u66F4\u548C\u9A8C\u6536\u8BB0\u5F55\u7ED1\u5B9A\uFF0C\u907F\u514D\u7528\u65E7\u8BC1\u636E\u8BC1\u660E\u65B0\u5305\u3002"],
    ["compatibility", "\u517C\u5BB9\u9A8C\u8BC1", "\u5728\u58F0\u660E\u8303\u56F4\u5185\u7684\u5E72\u51C0\u5B98\u65B9\u73AF\u5883\u9A8C\u8BC1\u5B89\u88C5\u3001\u6838\u5FC3\u529F\u80FD\u548C\u539F\u751F\u529F\u80FD\uFF0C\u4E0D\u4EC5\u4FEE\u6539\u7248\u672C\u53F7\u653E\u884C\u3002"],
    ["rollback", "\u56DE\u6EDA\u65B9\u6848", "\u8BB0\u5F55\u53EF\u6062\u590D\u7684\u65E7\u5236\u54C1\u3001\u914D\u7F6E\u4E0E\u6570\u636E\u517C\u5BB9\u6761\u4EF6\uFF0C\u5728\u53D8\u66F4\u524D\u660E\u786E\u5931\u8D25\u65F6\u7684\u6062\u590D\u6B65\u9AA4\u3002"],
    ["uninstall", "\u5B8C\u6574\u5378\u8F7D", "\u505C\u6B62\u63D2\u4EF6\u8FD0\u884C\u8D44\u6E90\u5E76\u6309\u5F52\u5C5E\u79FB\u9664\u4E13\u5C5E\u914D\u7F6E\u3001\u6570\u636E\u3001\u7F13\u5B58\u548C\u670D\u52A1\uFF0C\u4FDD\u7559\u7528\u6237\u6210\u679C\u4E0E\u5171\u4EAB\u51ED\u636E\u3002"]
  ], relations: [["build", "\u751F\u6210", "archive"], ["compatibility", "\u9A8C\u8BC1", "archive"], ["rollback", "\u4F9D\u8D56", "archive"], ["compatibility", "\u6F14\u7EC3", "uninstall"], ["archive", "\u7ED1\u5B9A", "evidence"], ["review", "\u68C0\u67E5", "compatibility"]] },
  { role: "team", title: "\u8F6F\u4EF6\u5F00\u53D1\u56E2\u7684\u534F\u4F5C\u4E0E\u77E5\u8BC6\u4EA4\u63A5", concepts: [
    ["product", "\u4EA7\u54C1\u8D1F\u8D23\u4EBA", "\u4F5C\u4E3A\u56E2\u961F\u8D1F\u8D23\u4EBA\u7EDF\u4E00\u9700\u6C42\u3001\u8303\u56F4\u3001\u4F18\u5148\u7EA7\u4E0E\u7528\u6237\u9A8C\u6536\uFF0C\u5904\u7406\u5173\u952E\u4E1A\u52A1\u53D6\u820D\u3002"],
    ["architect", "\u6280\u672F\u8D1F\u8D23\u4EBA/\u67B6\u6784\u5E08", "\u5411\u4EA7\u54C1\u8D1F\u8D23\u4EBA\u6C47\u62A5\uFF0C\u8D1F\u8D23\u67B6\u6784\u5951\u7EA6\u3001\u6280\u672F\u62C6\u89E3\u3001\u72EC\u7ACB\u4EE3\u7801\u5BA1\u67E5\u548C\u6280\u672F\u98CE\u9669\u534F\u8C03\u3002"],
    ["specialists", "\u4E13\u4E1A\u8D1F\u8D23\u4EBA", "UX/UI\u8BBE\u8BA1\u5E08\u3001\u6D4B\u8BD5\u8D1F\u8D23\u4EBA\u3001\u8FD0\u7EF4\u8D1F\u8D23\u4EBA\u76F4\u63A5\u5411\u4EA7\u54C1\u8D1F\u8D23\u4EBA\u6C47\u62A5\uFF0C\u4E0E\u6280\u672F\u8D1F\u8D23\u4EBA\u5E73\u7EA7\uFF0C\u5206\u522B\u72EC\u7ACB\u8D1F\u8D23\u4F53\u9A8C\u3001\u8D28\u91CF\u9A8C\u8BC1\u548C\u53D1\u5E03\u8FD0\u884C\u51C6\u5907\u3002"],
    ["developer", "\u5F00\u53D1\u4EBA\u5458", "\u5411\u6280\u672F\u8D1F\u8D23\u4EBA/\u67B6\u6784\u5E08\u6C47\u62A5\uFF0C\u4F9D\u636E\u786E\u8BA4\u5951\u7EA6\u5B9E\u65BD\u4E0E\u4FEE\u590D\uFF1B\u5B9E\u73B0\u4ECD\u9700\u72EC\u7ACB\u6280\u672F\u5BA1\u67E5\u3001\u8D28\u91CF\u9A8C\u8BC1\u548C\u7528\u6237\u9A8C\u6536\u3002"],
    ["handover", "\u8DE8\u5C97\u4F4D\u4EA4\u4ED8\u5951\u7EA6", "\u6BCF\u4E00\u6B65\u660E\u786E\u8D1F\u8D23\u4EBA\u3001\u8F93\u5165\u3001\u4EA7\u7269\u3001\u9A8C\u6536\u6807\u51C6\u4E0E\u8FD4\u5DE5\u76EE\u6807\u3002\u8BBE\u8BA1\u3001\u6280\u672F\u3001\u6D4B\u8BD5\u548C\u8FD0\u7EF4\u534F\u540C\u4EA4\u63A5\u76EE\u6807\u3001\u51B3\u5B9A\u3001\u8BC1\u636E\u53CA\u98CE\u9669\uFF1B\u5207\u6362\u8D1F\u8D23\u4EBA\u4E0D\u7B49\u4E8E\u5DE5\u4F5C\u5B8C\u6210\u3002"]
  ], relations: [["architect", "\u6C47\u62A5\u7ED9", "product"], ["specialists", "\u6C47\u62A5\u7ED9", "product"], ["developer", "\u6C47\u62A5\u7ED9", "architect"], ["developer", "\u9075\u5FAA", "handover"], ["review", "\u6838\u5BF9", "handover"], ["handover", "\u4F20\u9012", "evidence"]] }
];
var allConcepts = (reference) => [...reference.concepts, ...memoryConcepts];
var allRelations = (reference) => [...reference.relations, ...memoryRelations];
var conceptLine = ([, name, definition]) => `${name}\uFF1A${definition}`;
function relationLine(reference, [from, predicate, to]) {
  const names = new Map(allConcepts(reference).map(([id, name]) => [id, name]));
  return `${names.get(from)} \u2014${predicate}\u2192 ${names.get(to)}\u3002`;
}
function referenceText(reference) {
  return [
    `# ${reference.title}`,
    "\u672C\u8D44\u6599\u662F\u63D2\u4EF6\u968F\u5305\u63D0\u4F9B\u7684\u4E13\u4E1A\u53C2\u8003\u5B9A\u4E49\uFF0C\u4E0D\u4EE3\u8868\u4EFB\u4F55\u7528\u6237\u9879\u76EE\u5DF2\u7ECF\u6267\u884C\u3001\u901A\u8FC7\u9A8C\u6536\u6216\u5F62\u6210\u5DF2\u786E\u8BA4\u8BB0\u5FC6\u3002",
    "",
    "## \u4E13\u4E1A\u6982\u5FF5",
    ...allConcepts(reference).map(conceptLine),
    "",
    "## \u660E\u786E\u5173\u7CFB",
    ...allRelations(reference).map((relation) => relationLine(reference, relation))
  ].join("\n");
}
var softwareTeamKnowledgeDescription = referenceText(references.find((item) => item.role === "team"));

// src/domain/seed.ts
function createBlankModules() {
  return {
    responsibilities: { mission: "", duties: [], boundaries: [] },
    capabilities: { skills: [], tools: [] },
    model: { mode: "inherit" },
    knowledge: { sources: [], projectMemory: true, employeeMemory: true, memoryWritePolicy: "explicit-only" },
    permissions: { allowedTools: [], readPaths: [], writePaths: [], allowShell: false, allowNetwork: false },
    collaboration: { canDelegate: true, allowedTemplateIds: [], maxDepth: 2, maxConcurrent: 2, escalationRules: [] },
    delivery: { requiredArtifacts: [], acceptanceCriteria: [], reviewRequired: true }
  };
}

// src/ui/ModelSelector.tsx
var import_react9 = require("react");

// src/domain/model-catalog.ts
function resolveEmployeeModelSelection(value, catalog) {
  return value.mode === "inherit" && catalog.default ? { mode: "override", ...catalog.default } : value;
}

// src/ui/ModelSelector.tsx
var import_jsx_runtime9 = require("react/jsx-runtime");
function modelOptionValue(model) {
  return JSON.stringify([model.provider, model.model]);
}
function selectEmployeeModel(current2, selected) {
  const reasoningEffort = selected.reasoningEfforts?.some((effort) => effort.id === current2.reasoningEffort) ? current2.reasoningEffort : void 0;
  return { ...current2, mode: "override", provider: selected.provider, model: selected.model, reasoningEffort };
}
function ModelSelector({ client, value, onChange }) {
  const { t, errorMessage } = useI18n();
  const radioName = (0, import_react9.useId)();
  const [catalog, setCatalog] = (0, import_react9.useState)();
  const [loading, setLoading] = (0, import_react9.useState)(true);
  const [error, setError] = (0, import_react9.useState)("");
  const [attempt, setAttempt] = (0, import_react9.useState)(0);
  (0, import_react9.useEffect)(() => {
    let active = true;
    setLoading(true);
    setError("");
    void client.listModels().then((next) => {
      if (active) setCatalog(next);
    }).catch((cause) => {
      if (active) setError(cause instanceof Error ? cause.message : String(cause));
    }).finally(() => {
      if (active) setLoading(false);
    });
    return () => {
      active = false;
    };
  }, [client, attempt]);
  const models = catalog?.models ?? [];
  const effective = resolveEmployeeModelSelection(value, catalog ?? { models: [] });
  const currentValue = effective.mode === "override" && effective.provider && effective.model ? modelOptionValue({ provider: effective.provider, model: effective.model }) : "";
  const selected = models.find((model) => modelOptionValue(model) === currentValue);
  const missing = !!currentValue && !!catalog && !selected;
  const efforts = selected?.reasoningEfforts ?? [];
  const missingEffort = !!effective.reasoningEffort && !!selected && !efforts.some((effort) => effort.id === effective.reasoningEffort);
  const groups2 = /* @__PURE__ */ new Map();
  for (const model of models) {
    const group = groups2.get(model.provider) ?? { name: model.providerName || model.provider, models: [] };
    group.models.push(model);
    groups2.set(model.provider, group);
  }
  const defaultEffort = efforts.find((effort) => effort.id === selected?.defaultReasoningEffort)?.name;
  return /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("div", { className: "wf-model-selector", children: [
    /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("div", { className: "wf-model-catalog-status", children: [
      /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("h3", { className: "wf-field-label", id: `${radioName}-label`, children: t("\u5C97\u4F4D\u6A21\u578B") }),
      loading ? /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("span", { className: "wf-hint", role: "status", children: [
        /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("span", { className: "wf-spinner" }),
        t("\u8BFB\u53D6 DSH \u5DF2\u914D\u7F6E\u6A21\u578B\u2026")
      ] }) : null,
      !loading && !error && models.length > 0 && !currentValue && /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("span", { className: "wf-model-warning", role: "status", children: t("\u672A\u8BFB\u53D6\u5230 DSH \u9ED8\u8BA4\u6A21\u578B") }),
      /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("button", { type: "button", className: "wf-button", disabled: loading, onClick: () => setAttempt((current2) => current2 + 1), "aria-label": error ? t("\u91CD\u8BD5\u8BFB\u53D6\u6A21\u578B\u5217\u8868") : t("\u5237\u65B0\u6A21\u578B\u5217\u8868"), children: error ? t("\u91CD\u8BD5") : t("\u5237\u65B0\u6A21\u578B") })
    ] }),
    error && /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("div", { className: "wf-banner wf-banner-error", role: "alert", children: t("\u8BFB\u53D6 DSH \u6A21\u578B\u5217\u8868\u5931\u8D25\uFF1A{error}\u3002\u73B0\u6709\u914D\u7F6E\u5DF2\u4FDD\u7559\uFF0C\u53EF\u4EE5\u91CD\u8BD5\u3002", { error: errorMessage(error) }) }),
    !loading && !error && models.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("p", { className: "wf-hint", role: "status", children: t("\u5F53\u524D\u672A\u8BFB\u53D6\u5230\u53EF\u9009\u6A21\u578B\u3002\u8BF7\u68C0\u67E5 DSH \u6A21\u578B\u8BBE\u7F6E\uFF0C\u6216\u7A0D\u540E\u5237\u65B0\u5217\u8868\u3002") }),
    /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("fieldset", { className: "wf-model-options", disabled: loading, "aria-labelledby": `${radioName}-label`, children: [
      currentValue && !selected && /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("label", { className: "wf-model-option is-selected is-unavailable", children: [
        /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("input", { type: "radio", name: radioName, value: currentValue, checked: true, disabled: true }),
        /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("span", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("strong", { children: effective.model }),
          /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("small", { children: [
            effective.provider,
            missing ? t(" \xB7 \u5F53\u524D DSH \u4E2D\u5DF2\u7F3A\u5931") : t(" \xB7 \u539F\u914D\u7F6E\uFF0C\u5F85\u786E\u8BA4")
          ] })
        ] })
      ] }),
      [...groups2.entries()].map(([provider, group], index) => /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("div", { className: "wf-model-provider", role: "group", "aria-labelledby": `${radioName}-provider-${index}`, children: [
        /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("h3", { id: `${radioName}-provider-${index}`, children: group.name }),
        /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("div", { className: "wf-model-provider-options", children: group.models.map((model) => {
          const optionValue = modelOptionValue(model);
          const checked = optionValue === currentValue;
          return /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("label", { className: `wf-model-option${checked ? " is-selected" : ""}`, children: [
            /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("input", { type: "radio", name: radioName, value: optionValue, checked, onChange: () => onChange(selectEmployeeModel(effective, model)) }),
            /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("span", { children: [
              /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("strong", { children: model.modelName || model.model }),
              model.modelName && model.modelName !== model.model && /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("small", { children: model.model })
            ] })
          ] }, optionValue);
        }) })
      ] }, provider))
    ] }),
    missing && /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("p", { className: "wf-model-warning", role: "status", children: t("\u5DF2\u4FDD\u5B58\u7684\u6A21\u578B\u4E0D\u5728\u5F53\u524D DSH \u6A21\u578B\u5217\u8868\u4E2D\u3002\u914D\u7F6E\u5C06\u4FDD\u7559\uFF1B\u9700\u8981\u6267\u884C\u4EFB\u52A1\u65F6\uFF0C\u8BF7\u91CD\u65B0\u9009\u62E9\u53EF\u7528\u6A21\u578B\u3002") }),
    selected && (efforts.length > 0 || effective.reasoningEffort) && /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(Field, { label: t("\u63A8\u7406\u5F3A\u5EA6"), hint: missingEffort ? t("\u539F\u63A8\u7406\u5F3A\u5EA6\u4E0D\u53D7\u5F53\u524D\u6A21\u578B\u652F\u6301\uFF0C\u5DF2\u4FDD\u7559\u539F\u503C\u3002\u53EF\u9009\u62E9\u652F\u6301\u7684\u503C\u6216\u4F7F\u7528\u6A21\u578B\u9ED8\u8BA4\u8BBE\u7F6E\u3002") : void 0, children: /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("select", { value: effective.reasoningEffort ?? "", onChange: (event) => onChange({ ...effective, reasoningEffort: event.target.value || void 0 }), children: [
      /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("option", { value: "", children: [
        t("\u4F7F\u7528\u6A21\u578B\u9ED8\u8BA4\u8BBE\u7F6E"),
        defaultEffort ? t("\uFF08{text}\uFF09", { text: defaultEffort }) : ""
      ] }),
      missingEffort && /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("option", { value: effective.reasoningEffort, disabled: true, children: [
        effective.reasoningEffort,
        t("\uFF08\u5F53\u524D\u6A21\u578B\u4E0D\u652F\u6301\uFF09")
      ] }),
      efforts.map((effort) => /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("option", { value: effort.id, children: effort.name || effort.id }, effort.id))
    ] }) }),
    selected && efforts.length === 0 && !effective.reasoningEffort && /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("p", { className: "wf-hint", children: t("\u8BE5\u6A21\u578B\u6CA1\u6709\u53EF\u5355\u72EC\u9009\u62E9\u7684\u63A8\u7406\u5F3A\u5EA6\uFF0C\u5C06\u4F7F\u7528 DSH \u9ED8\u8BA4\u8BBE\u7F6E\u3002") })
  ] });
}

// src/ui/CapabilitySelector.tsx
var import_react10 = require("react");

// build-support/version-lock.json
var version_lock_default = {
  version: "0.4.1",
  packages: {
    "": {
      version: "0.4.1",
      engines: {
        dsh: "0.4.1-alpha.1",
        node: "^24.22.3 || >=26.13.1"
      },
      peerDependencies: {
        "@deepseek-ai/cordis": "4.3.1-alpha.1",
        "@deepseek-ai/cordis-plugin-loader": "1.3.1-alpha.1",
        "@deepseek-ai/dsh-agent": "0.4.1-alpha.1",
        "@deepseek-ai/dsh-agent-default-model": "0.4.1-alpha.1",
        "@deepseek-ai/dsh-agent-preset-registry": "0.4.1-alpha.1",
        "@deepseek-ai/dsh-api-session-controller": "0.4.1-alpha.1",
        "@deepseek-ai/dsh-api-settings-controller": "0.4.1-alpha.1",
        "@deepseek-ai/dsh-api-workspace-controller": "0.4.1-alpha.1",
        "@deepseek-ai/dsh-client-connection": "0.4.1-alpha.1",
        "@deepseek-ai/dsh-client-input-trigger": "0.4.1-alpha.1",
        "@deepseek-ai/dsh-client-locale": "0.4.1-alpha.1",
        "@deepseek-ai/dsh-client-ui-conversation": "0.4.1-alpha.1",
        "@deepseek-ai/dsh-client-ui-input-trigger": "0.4.1-alpha.1",
        "@deepseek-ai/dsh-client-ui-layout": "0.4.1-alpha.1",
        "@deepseek-ai/dsh-client-ui-plugin-manager": "0.4.1-alpha.1",
        "@deepseek-ai/dsh-client-ui-renderer": "0.4.1-alpha.1",
        "@deepseek-ai/dsh-client-ui-sidebar": "0.4.1-alpha.1",
        "@deepseek-ai/dsh-client-ui-workspace": "0.4.1-alpha.1",
        "@deepseek-ai/dsh-compaction": "0.4.1-alpha.1",
        "@deepseek-ai/dsh-host-webserver": "0.4.1-alpha.1",
        "@deepseek-ai/dsh-llm": "0.4.1-alpha.1",
        "@deepseek-ai/dsh-mcp-manager": "0.4.1-alpha.1",
        "@deepseek-ai/dsh-permission-presets": "0.4.1-alpha.1",
        "@deepseek-ai/dsh-plugin-manager": "0.4.1-alpha.1",
        "@deepseek-ai/dsh-sandbox": "0.4.1-alpha.1",
        "@deepseek-ai/dsh-sandbox-policy": "0.4.1-alpha.1",
        "@deepseek-ai/dsh-session": "0.4.1-alpha.1",
        "@deepseek-ai/dsh-session-persistence": "0.4.1-alpha.1",
        "@deepseek-ai/dsh-session-projection": "0.4.1-alpha.1",
        "@deepseek-ai/dsh-session-query": "0.4.1-alpha.1",
        "@deepseek-ai/dsh-skill": "0.4.1-alpha.1",
        "@deepseek-ai/dsh-system-prompt": "0.4.1-alpha.1",
        "@deepseek-ai/dsh-token-meter": "0.4.1-alpha.1",
        "@deepseek-ai/dsh-tool-ask-user": "0.4.1-alpha.1",
        "@deepseek-ai/dsh-tool-fs": "0.4.1-alpha.1",
        "@deepseek-ai/dsh-tool-fs-search": "0.4.1-alpha.1",
        "@deepseek-ai/dsh-tool-present": "0.4.1-alpha.1",
        "@deepseek-ai/dsh-tool-todo": "0.4.1-alpha.1",
        "@deepseek-ai/dsh-tool-web": "0.4.1-alpha.1",
        "@deepseek-ai/dsh-tools": "0.4.1-alpha.1",
        "@deepseek-ai/dsh-user-approval": "0.4.1-alpha.1",
        "@deepseek-ai/dsh-working-directory": "0.4.1-alpha.1",
        "@deepseek-ai/dsh-workspace": "0.4.1-alpha.1"
      },
      peerDependenciesMeta: {
        "@deepseek-ai/dsh-mcp-manager": {
          optional: true
        }
      },
      devDependencies: {
        "@deepseek-ai/dsh-agent-instructions": "0.4.1-alpha.1",
        "@deepseek-ai/dsh-agent-loop": "0.4.1-alpha.1",
        "@deepseek-ai/dsh-client-ui-slots": "0.4.1-alpha.1",
        "@deepseek-ai/dsh-credentials": "0.4.1-alpha.1",
        "@deepseek-ai/dsh-credentials-local": "0.4.1-alpha.1",
        "@deepseek-ai/dsh-fs-local": "0.4.1-alpha.1",
        "@deepseek-ai/dsh-fs-observation-policy": "0.4.1-alpha.1",
        "@deepseek-ai/dsh-fs-sandbox": "0.4.1-alpha.1",
        "@deepseek-ai/dsh-llm-deepseek": "0.4.1-alpha.1",
        "@deepseek-ai/dsh-mcp-manager": "0.4.1-alpha.1",
        "@deepseek-ai/dsh-plugin-market-index": "0.4.1-alpha.1",
        "@deepseek-ai/dsh-session-data": "0.4.1-alpha.1",
        "@deepseek-ai/dsh-session-data-persisted": "0.4.1-alpha.1",
        "@deepseek-ai/dsh-session-format": "0.4.1-alpha.1",
        "@deepseek-ai/dsh-session-format-catalog": "0.4.1-alpha.1",
        "@deepseek-ai/dsh-session-persistence-jsonl": "0.4.1-alpha.1",
        "@deepseek-ai/dsh-session-store": "0.4.1-alpha.1",
        "@deepseek-ai/dsh-skill-filesystem": "0.4.1-alpha.1",
        "@deepseek-ai/dsh-subprocess-local": "0.4.1-alpha.1",
        "@deepseek-ai/dsh-tool-bash": "0.4.1-alpha.1",
        "@deepseek-ai/dsh-tool-registry-native": "0.4.1-alpha.1",
        "@deepseek-ai/dsh-tool-registry-ptc": "0.4.1-alpha.1",
        "@deepseek-ai/dsh-tool-skill": "0.4.1-alpha.1",
        "@deepseek-ai/dsh-web": "0.4.1-alpha.1"
      }
    }
  }
};

// src/ui/CapabilitySelector.tsx
var import_jsx_runtime10 = require("react/jsx-runtime");
var officialDocs = `https://github.com/deepseek-ai/deepseek-harness/blob/dsh-v${version_lock_default.packages[""].engines.dsh}`;
function selectSkillUsage(modules2, skill, usage) {
  const existing = modules2.capabilities.skills.find((item) => item.id === skill.id);
  return { ...modules2, capabilities: { ...modules2.capabilities, skills: [
    ...modules2.capabilities.skills.filter((item) => item.id !== skill.id),
    ...usage ? [{ ...existing, id: skill.id, name: skill.name, description: existing?.description ?? skill.description, usage }] : []
  ] } };
}
function resolveSelectedSkillName(skill, skills) {
  return skills?.find((option) => option.id === skill.id)?.name ?? skill.id;
}
var skillSources = {
  bundled: "\u968F\u5305\u63D0\u4F9B",
  runtime: "\u63D2\u4EF6\u6CE8\u518C",
  "project-dsh": "\u9879\u76EE\u76EE\u5F55",
  "project-agents": "\u9879\u76EE\u5171\u4EAB\u76EE\u5F55",
  "user-dsh": "\u7528\u6237 DSH \u76EE\u5F55",
  "user-agents": "\u7528\u6237\u5171\u4EAB\u76EE\u5F55",
  custom: "\u81EA\u5B9A\u4E49\u6765\u6E90"
};
var skillSourceLabel = (source) => skillSources[source] ?? "\u81EA\u5B9A\u4E49\u6765\u6E90";
function selectPreferredIntegration(modules2, kind, option, selected) {
  if (selected && !option.available) return modules2;
  const entries = modules2.capabilities[kind] ?? [];
  if (selected && entries.some((item) => item.id === option.id)) return modules2;
  return { ...modules2, capabilities: { ...modules2.capabilities, [kind]: [
    ...entries.filter((item) => item.id !== option.id),
    ...selected ? [{ id: option.id, name: option.name, description: option.description }] : []
  ] } };
}
var groups = [
  { id: "required", label: "\u5FC5\u5907 Skill", hint: "\u6BCF\u6B21\u4EFB\u52A1" },
  { id: "preferred", label: "\u4F18\u5148 Skill" },
  { id: "plugins", label: "\u4F18\u5148\u63D2\u4EF6" },
  { id: "mcps", label: "\u4F18\u5148 MCP" }
];
function CapabilitySelector({ client, projectId, modules: modules2, onChange }) {
  const { t, errorMessage, locale } = useI18n();
  const [catalog, setCatalog] = (0, import_react10.useState)();
  const [loading, setLoading] = (0, import_react10.useState)(true);
  const [error, setError] = (0, import_react10.useState)("");
  const [generation, setGeneration] = (0, import_react10.useState)(0);
  const [picker, setPicker] = (0, import_react10.useState)();
  const [query, setQuery] = (0, import_react10.useState)("");
  const [actionError, setActionError] = (0, import_react10.useState)("");
  const [showMcpGuide, setShowMcpGuide] = (0, import_react10.useState)(false);
  const dialog = (0, import_react10.useRef)(null);
  const opener = (0, import_react10.useRef)(void 0);
  const search = (0, import_react10.useRef)(null);
  const guideHeading = (0, import_react10.useRef)(null);
  const headingId = (0, import_react10.useId)();
  (0, import_react10.useEffect)(() => {
    let alive = true;
    setLoading(true);
    setError("");
    setCatalog(void 0);
    void client.listCapabilities(projectId).then((value) => {
      if (alive) setCatalog(value);
    }).catch((value) => {
      if (alive) setError(value instanceof Error ? value.message : "\u80FD\u529B\u76EE\u5F55\u8BFB\u53D6\u5931\u8D25");
    }).finally(() => {
      if (alive) setLoading(false);
    });
    return () => {
      alive = false;
    };
  }, [client, projectId, generation]);
  (0, import_react10.useEffect)(() => {
    if (!picker) return;
    const element = dialog.current;
    element?.showModal();
    search.current?.focus();
    return () => {
      element?.close();
    };
  }, [picker]);
  (0, import_react10.useEffect)(() => {
    if (picker) (showMcpGuide ? guideHeading.current : search.current)?.focus();
  }, [picker, showMcpGuide]);
  const entriesFor = (kind) => kind === "required" || kind === "preferred" ? modules2.capabilities.skills.filter((skill) => kind === "preferred" ? skill.usage === "preferred" : skill.usage !== "preferred") : modules2.capabilities[kind] ?? [];
  const optionsFor = (kind) => kind === "required" || kind === "preferred" ? catalog?.skills ?? [] : catalog?.[kind] ?? [];
  const errorFor = (kind) => error || (kind === "plugins" ? catalog?.pluginError : kind === "mcps" ? catalog?.mcpError : void 0);
  const closePicker = () => {
    dialog.current?.close();
    setPicker(void 0);
    opener.current?.focus();
  };
  const openNativePlugins = (bundleName) => {
    setActionError("");
    try {
      if (!client.openNativePlugins) throw new Error("unavailable");
      client.openNativePlugins(bundleName);
      closePicker();
    } catch {
      setActionError("\u65E0\u6CD5\u6253\u5F00 DSH \u63D2\u4EF6\u9875\u9762\uFF0C\u8BF7\u7A0D\u540E\u91CD\u8BD5\u6216\u4ECE DSH \u4FA7\u680F\u6253\u5F00\u201C\u63D2\u4EF6\u201D\u3002");
    }
  };
  const manage = (kind, option) => {
    if (kind === "plugins") openNativePlugins(option.id);
    else if (kind === "mcps") {
      const integration = option;
      if (integration.managementBundle) openNativePlugins(integration.managementBundle);
      else {
        setActionError("");
        setShowMcpGuide(true);
      }
    }
  };
  const remove = (kind, item) => {
    onChange(kind === "required" || kind === "preferred" ? selectSkillUsage(modules2, { ...item, source: "" }) : selectPreferredIntegration(modules2, kind, { ...item, available: true }, false));
  };
  const add = (kind, option) => {
    onChange(kind === "required" || kind === "preferred" ? selectSkillUsage(modules2, option, kind) : selectPreferredIntegration(modules2, kind, option, true));
    closePicker();
  };
  const selectedGroup = groups.find((group) => group.id === picker);
  const pickerError = picker ? errorFor(picker) : void 0;
  const options = picker ? optionsFor(picker).filter((option) => `${option.name} ${option.id} ${option.description}`.toLowerCase().includes(query.trim().toLowerCase())) : [];
  return /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("section", { className: "wf-capability-selector", "aria-label": t("\u80FD\u529B\u7EC4\u5408"), children: [
    groups.map((group) => /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("section", { className: "wf-capability-group", "aria-label": t(group.label), children: [
      /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("div", { className: "wf-capability-group-heading", children: [
        /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("h3", { children: [
          t(group.label),
          "hint" in group && /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("small", { children: t("\uFF08{text}\uFF09", { text: t(group.hint) }) })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("button", { type: "button", className: "wf-capability-action", "aria-label": t("\u6DFB\u52A0{group}", { group: t(group.label) }), title: t("\u6DFB\u52A0{group}", { group: t(group.label) }), onClick: (event) => {
          opener.current = event.currentTarget;
          setQuery("");
          setActionError("");
          setShowMcpGuide(false);
          setPicker(group.id);
        }, children: "\uFF0B" })
      ] }),
      entriesFor(group.id).length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("ul", { className: "wf-capability-list", children: entriesFor(group.id).map((item) => {
        const option = optionsFor(group.id).find((option2) => option2.id === item.id);
        const isSkill = group.id === "required" || group.id === "preferred";
        const displayName = isSkill ? resolveSelectedSkillName(item, catalog?.skills) : item.name;
        const source = isSkill && option && "source" in option ? skillSourceLabel(option.source) : void 0;
        const title = isSkill && item.name !== displayName ? `${item.name}\uFF1A${item.description}` : item.description;
        const unavailable = !!catalog && (option ? "available" in option && !option.available : !errorFor(group.id));
        return /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("li", { className: "wf-capability-selection-row", children: [
          /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("span", { className: "wf-capability-selection-name", title, children: [
            displayName,
            source && /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("small", { className: "wf-capability-source", children: t(source) })
          ] }),
          unavailable && /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("small", { className: "wf-capability-unavailable", title: option && "reason" in option ? option.reason ? errorMessage(option.reason) : void 0 : void 0, children: t("\u5F53\u524D\u4E0D\u53EF\u7528") }),
          /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("button", { type: "button", className: "wf-capability-action wf-danger-text", "aria-label": t("\u79FB\u9664 {name}", { name: displayName ?? item.id }), title: t("\u79FB\u9664 {name}", { name: displayName ?? item.id }), onClick: () => remove(group.id, item), children: "\u2212" })
        ] }, item.id);
      }) }) : /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("p", { className: "wf-capability-empty", children: t("\u672A\u6DFB\u52A0") })
    ] }, group.id)),
    picker && /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("dialog", { ref: dialog, className: "wf-capability-picker", "aria-labelledby": headingId, onCancel: (event) => {
      event.preventDefault();
      closePicker();
    }, onClose: closePicker, children: [
      /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("div", { className: "wf-capability-picker-heading", children: [
        /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("h3", { id: headingId, children: t("\u6DFB\u52A0{group}", { group: selectedGroup ? t(selectedGroup.label) : "" }) }),
        /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("button", { type: "button", className: "wf-capability-action", "aria-label": t("\u5173\u95ED\u80FD\u529B\u9009\u62E9"), onClick: closePicker, children: "\xD7" })
      ] }),
      actionError && /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("p", { className: "wf-banner wf-banner-error", role: "alert", children: errorMessage(actionError) }),
      showMcpGuide ? /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("section", { className: "wf-capability-mcp-guide", "aria-label": t("MCP \u63A5\u5165\u8BF4\u660E"), children: [
        /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("h4", { ref: guideHeading, tabIndex: -1, children: t("\u63A5\u5165 MCP") }),
        /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("p", { children: t("\u5728 DSH \u7684\u201C\u63D2\u4EF6\u201D\u4E2D\u627E\u5230\u201C\u5B9E\u9A8C\u6027\u63D2\u4EF6\u201D\uFF0C\u542F\u7528\u9ED8\u8BA4\u5173\u95ED\u7684\u201C\u8FDE\u63A5\u5668\u201D\u3002\u5728\u201C\u5DF2\u5B89\u88C5\u201D\u4E2D\uFF0C\u70B9\u51FB\u201C\u8FDE\u63A5\u5668\u201D\u65C1\u7684\u201C\uFF0B\u201D\u6DFB\u52A0 MCP \u670D\u52A1\u5668\uFF0C\u6216\u9009\u62E9\u5DF2\u6709\u670D\u52A1\u5668\u8FDB\u884C\u914D\u7F6E\u548C\u6D4B\u8BD5\u3002") }),
        /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("button", { type: "button", className: "wf-button", onClick: () => openNativePlugins(), children: t("\u6253\u5F00 DSH \u63D2\u4EF6\u9875\u9762") }),
        /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("p", { children: t("\u4E5F\u53EF\u4EE5\u624B\u52A8\u914D\u7F6E\u3002\u5DF2\u901A\u8FC7\u8FDE\u63A5\u5668\u6DFB\u52A0\u7684\u670D\u52A1\u5668\u65E0\u9700\u91CD\u590D\u914D\u7F6E\u3002") }),
        /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("ol", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("li", { children: t("\u51C6\u5907\u672C\u5730 MCP \u7A0B\u5E8F\uFF0C\u6216\u53D6\u5F97\u8FDC\u7A0B\u670D\u52A1\u5730\u5740\u53CA\u8BA4\u8BC1\u65B9\u5F0F\u3002") }),
          /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("li", { children: [
            t("\u5C06\u8FDE\u63A5\u914D\u7F6E\u5408\u5E76\u5230"),
            " ",
            /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("code", { children: "$DSH_HOME/profiles/<name>/cordis.patch.yml" }),
            t("\uFF0C\u5C06 <name> \u6362\u6210\u5F53\u524D\u914D\u7F6E\u540D\u79F0\uFF0C\u4FDD\u7559\u5DF2\u6709\u5185\u5BB9\u3002")
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("li", { children: t("\u91CD\u8F7D\u914D\u7F6E\u6216\u91CD\u542F DSH\uFF0C\u9A8C\u8BC1\u8FDE\u63A5\u540E\u8FD4\u56DE\u8FD9\u91CC\u5237\u65B0\u5E76\u9009\u62E9\u3002") })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("table", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("tr", { children: [
            /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("th", { children: t("\u7C7B\u578B") }),
            /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("th", { children: t("\u8FDE\u63A5\u914D\u7F6E") })
          ] }) }),
          /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("tbody", { children: [
            /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("tr", { children: [
              /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("td", { children: t("\u672C\u5730\u7A0B\u5E8F") }),
              /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("td", { children: [
                /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("code", { children: "stdio" }),
                t("\u3001\u542F\u52A8\u547D\u4EE4\u3001\u53C2\u6570\u53CA\u73AF\u5883\u53D8\u91CF")
              ] })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("tr", { children: [
              /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("td", { children: t("\u8FDC\u7A0B\u670D\u52A1") }),
              /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("td", { children: [
                /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("code", { children: "streamable-http" }),
                t("\u3001\u670D\u52A1 URL \u53CA\u8BA4\u8BC1\u8BF7\u6C42\u5934")
              ] })
            ] })
          ] })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("p", { children: /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("a", { href: `${officialDocs}/docs/user/guide/mcp-memory${locale === "zh" ? ".zh" : ""}.md`, target: "_blank", rel: "noreferrer", children: t("\u67E5\u770B DSH \u5B98\u65B9\u914D\u7F6E\u793A\u4F8B") }) }),
        /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("button", { type: "button", className: "wf-button", onClick: () => setShowMcpGuide(false), children: t("\u8FD4\u56DE MCP \u5217\u8868") })
      ] }) : /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)(import_jsx_runtime10.Fragment, { children: [
        /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("div", { className: "wf-capability-picker-search", children: [
          /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("input", { ref: search, type: "search", "aria-label": t("\u641C\u7D22\u5DF2\u5B89\u88C5\u80FD\u529B"), placeholder: picker === "plugins" ? t("\u641C\u7D22 DSH \u5DF2\u88C5\u63D2\u4EF6") : picker === "mcps" ? t("\u641C\u7D22 DSH \u5DF2\u88C5 MCP") : t("\u641C\u7D22 DSH \u5DF2\u6709 Skill"), value: query, onChange: (event) => setQuery(event.target.value) }),
          /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("button", { type: "button", className: "wf-button", disabled: loading, onClick: () => setGeneration((value) => value + 1), children: pickerError ? t("\u91CD\u8BD5") : t("\u5237\u65B0") })
        ] }),
        picker === "plugins" && /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("div", { className: "wf-capability-picker-actions", children: /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("button", { type: "button", className: "wf-button", title: t("\u6253\u5F00 DSH \u539F\u751F\u63D2\u4EF6\u9875\uFF0C\u5728\u9875\u9762\u4E2D\u70B9\u51FB\u201C\u6DFB\u52A0\u63D2\u4EF6\u201D"), onClick: () => openNativePlugins(), children: t("\u5728 DSH \u4E2D\u6DFB\u52A0\u63D2\u4EF6") }) }),
        picker === "mcps" && /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("div", { className: "wf-capability-picker-actions", children: /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("button", { type: "button", className: "wf-button", onClick: () => setShowMcpGuide(true), children: t("\u5982\u4F55\u63A5\u5165 MCP") }) }),
        loading ? /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("p", { className: "wf-hint", role: "status", children: t("\u6B63\u5728\u8BFB\u53D6 DSH \u76EE\u5F55\u2026") }) : /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)(import_jsx_runtime10.Fragment, { children: [
          pickerError && /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("p", { className: "wf-banner wf-banner-error", role: "alert", children: errorMessage(pickerError) }),
          /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("ul", { className: "wf-capability-picker-list", children: options.map((option) => {
            const selected = entriesFor(picker).some((item) => item.id === option.id);
            const unavailable = "available" in option && !option.available;
            const managementLabel = picker === "plugins" ? t("\u53BB\u542F\u7528") : "managementBundle" in option && option.managementBundle ? t("\u53BB\u914D\u7F6E") : t("\u63A5\u5165\u8BF4\u660E");
            const buttonLabel = unavailable ? managementLabel : selected ? t("\u5DF2\u6DFB\u52A0") : t("\u6DFB\u52A0");
            return /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("li", { children: [
              /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("span", { children: [
                /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("strong", { children: option.name }),
                option.name !== option.id && /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("small", { children: option.id }),
                "source" in option && /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("small", { className: "wf-capability-source", children: t(skillSourceLabel(option.source)) }),
                option.description && /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("small", { children: option.description }),
                unavailable && /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("small", { className: "wf-capability-unavailable", children: option.reason ? errorMessage(option.reason) : t("\u5F53\u524D\u4E0D\u53EF\u7528") })
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("button", { type: "button", className: "wf-button", "aria-label": `${buttonLabel} ${option.name}`, disabled: selected && !unavailable, onClick: () => unavailable ? manage(picker, option) : add(picker, option), children: buttonLabel })
            ] }, option.id);
          }) }),
          !pickerError && options.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("p", { className: "wf-hint", role: "status", children: query.trim() ? t("\u6CA1\u6709\u5339\u914D\u7684\u9879\u76EE\u3002") : picker === "plugins" ? t("\u6682\u65E0\u5DF2\u5B89\u88C5\u63D2\u4EF6\u3002\u8BF7\u5148\u5728 DSH \u5B89\u88C5\u63D2\u4EF6\uFF0C\u518D\u5237\u65B0\u3002") : picker === "mcps" ? t("\u6682\u65E0\u5DF2\u914D\u7F6E MCP\u3002\u8BF7\u5148\u5728 DSH \u914D\u7F6E MCP\uFF0C\u518D\u5237\u65B0\u3002") : t("\u6682\u65E0\u53EF\u9009 Skill\u3002\u8BF7\u5148\u5728 DSH \u6DFB\u52A0 Skill\uFF0C\u518D\u5237\u65B0\u3002") })
        ] })
      ] })
    ] })
  ] });
}

// src/ui/KnowledgeLibrary.tsx
var import_react13 = require("react");

// src/knowledge/library-api.ts
var KNOWLEDGE_SOURCE_CATEGORIES = [
  { id: "reference", label: "\u4E13\u4E1A\u77E5\u8BC6", description: "\u7BA1\u7406\u4E13\u4E1A\u8D44\u6599" },
  { id: "task-evidence", label: "\u4EFB\u52A1\u6863\u6848", description: "\u8BB0\u5F55\u9700\u6C42\u51B3\u7B56\u4E0E\u4EFB\u52A1\u6210\u679C" },
  { id: "incident/reflection-proposal", label: "\u590D\u76D8\u7ECF\u9A8C", description: "\u79EF\u7D2F\u590D\u76D8\u63D0\u6848\u4E0E\u5DF2\u786E\u8BA4\u7ECF\u9A8C" },
  { id: "environment/constraint", label: "\u5DE5\u4F5C\u7EA6\u675F", description: "\u660E\u786E\u73AF\u5883\u6743\u9650\u4E0E\u5DE5\u4F5C\u8FB9\u754C" }
];

// src/ui/KnowledgeGraph.tsx
var import_react11 = require("react");

// src/ui/knowledge-graph-layout.ts
var hash = (id) => {
  let value = 2166136261;
  for (const char of id) {
    value ^= char.codePointAt(0);
    value = Math.imul(value, 16777619);
  }
  return value >>> 0;
};
function layoutConceptGraph(concepts, relations) {
  const nodes = [...new Map(concepts.map((node) => [node.id, node])).values()].sort((a, b) => a.id.localeCompare(b.id));
  const count = nodes.length;
  const radius = Math.max(150, Math.sqrt(count) * 78);
  const positions = nodes.map((node, index) => {
    const angle = index * Math.PI * 2 / Math.max(count, 1) + hash(node.id) % 100 * 1e-3;
    const width = Math.max(104, Math.min(208, [...node.name].reduce((total, char) => total + (char.charCodeAt(0) > 255 ? 13 : 7), 0) + 28));
    return { id: node.id, x: Math.cos(angle) * radius, y: Math.sin(angle) * radius, width, height: 44 };
  });
  const byId = new Map(positions.map((node, index) => [node.id, index]));
  const edges = relations.flatMap((edge) => {
    const from = byId.get(edge.sourceId);
    const to = byId.get(edge.targetId);
    return from === void 0 || to === void 0 || from === to ? [] : [{ from, to }];
  }).sort((a, b) => a.from - b.from || a.to - b.to);
  const iterations = count > 250 ? 90 : 180;
  for (let iteration = 0; iteration < iterations; iteration++) {
    const delta = positions.map(() => ({ x: 0, y: 0 }));
    const temperature = 20 * (1 - iteration / iterations) + 0.4;
    for (let a = 0; a < count; a++) for (let b = a + 1; b < count; b++) {
      const dx = positions[a].x - positions[b].x;
      const dy = positions[a].y - positions[b].y;
      const distance = Math.max(1, Math.hypot(dx, dy));
      const collision = Math.abs(dx) < (positions[a].width + positions[b].width) / 2 + 38 && Math.abs(dy) < 94;
      const force = Math.min(80, 9500 / (distance * distance) + (collision ? 12 : 0));
      const x = dx / distance * force;
      const y = dy / distance * force;
      delta[a].x += x;
      delta[a].y += y;
      delta[b].x -= x;
      delta[b].y -= y;
    }
    for (const edge of edges) {
      const a = positions[edge.from];
      const b = positions[edge.to];
      const dx = b.x - a.x;
      const dy = b.y - a.y;
      const distance = Math.max(1, Math.hypot(dx, dy));
      const desired = Math.max(220, (a.width + b.width) / 2 + 100);
      const force = (distance - desired) * 0.025;
      delta[edge.from].x += dx / distance * force;
      delta[edge.from].y += dy / distance * force;
      delta[edge.to].x -= dx / distance * force;
      delta[edge.to].y -= dy / distance * force;
    }
    positions.forEach((node, index) => {
      const force = delta[index];
      force.x -= node.x * 18e-4;
      force.y -= node.y * 18e-4;
      const distance = Math.max(1, Math.hypot(force.x, force.y));
      node.x += force.x / distance * Math.min(distance, temperature);
      node.y += force.y / distance * Math.min(distance, temperature);
    });
  }
  if (count === 1) {
    positions[0].x = 0;
    positions[0].y = 0;
  }
  return new Map(positions.map((node) => [node.id, node]));
}
function fitGraph(positions, width, height) {
  if (!positions.size || width <= 0 || height <= 0) return { x: width / 2, y: height / 2, scale: 1 };
  const nodes = [...positions.values()];
  const left = Math.min(...nodes.map((node) => node.x - node.width / 2)) - 45;
  const right = Math.max(...nodes.map((node) => node.x + node.width / 2)) + 45;
  const top = Math.min(...nodes.map((node) => node.y - node.height / 2)) - 55;
  const bottom = Math.max(...nodes.map((node) => node.y + node.height / 2)) + 55;
  const scale = Math.max(0.01, Math.min(1.2, (width - 32) / (right - left), (height - 32) / (bottom - top)));
  return { scale, x: width / 2 - (left + right) / 2 * scale, y: height / 2 - (top + bottom) / 2 * scale };
}
function relationGeometry(from, to, index = 0, total = 1) {
  if (from.id === to.id) return { path: `M ${from.x - 20} ${from.y - from.height / 2} C ${from.x - 100} ${from.y - 130}, ${from.x + 100} ${from.y - 130}, ${from.x + 20} ${from.y - from.height / 2 - 5}`, labelX: from.x, labelY: from.y - 101 };
  const dx = to.x - from.x;
  const dy = to.y - from.y;
  const distance = Math.max(1, Math.hypot(dx, dy));
  const fromRatio = Math.min((from.width / 2 + 7) / Math.max(1e-3, Math.abs(dx)), (from.height / 2 + 7) / Math.max(1e-3, Math.abs(dy)), 0.45);
  const toRatio = Math.min((to.width / 2 + 11) / Math.max(1e-3, Math.abs(dx)), (to.height / 2 + 11) / Math.max(1e-3, Math.abs(dy)), 0.45);
  const x1 = from.x + dx * fromRatio;
  const y1 = from.y + dy * fromRatio;
  const x2 = to.x - dx * toRatio;
  const y2 = to.y - dy * toRatio;
  const direction = from.id.localeCompare(to.id) < 0 ? 1 : -1;
  const bend = (index - (total - 1) / 2) * 58 * direction;
  const cx = (x1 + x2) / 2 - dy / distance * bend;
  const cy = (y1 + y2) / 2 + dx / distance * bend;
  return { path: `M ${x1} ${y1} Q ${cx} ${cy}, ${x2} ${y2}`, labelX: (x1 + 2 * cx + x2) / 4, labelY: (y1 + 2 * cy + y2) / 4 };
}

// src/ui/KnowledgeGraph.tsx
var import_jsx_runtime11 = require("react/jsx-runtime");
var sourceKey = (id, version) => JSON.stringify([id, version]);
function buildKnowledgeGraph(view, entries) {
  const articles = [...new Map(entries.map((entry) => [entry.id, entry])).values()];
  const articleIds = new Set(articles.map((entry) => entry.id));
  const conceptGraph = view.snapshot?.conceptGraph;
  const concepts = [...new Map((conceptGraph?.concepts ?? []).map((concept) => [concept.id, concept])).values()].filter((concept) => concept.entryIds.some((id) => articleIds.has(id))).map((concept) => ({ ...concept, entryIds: [...new Set(concept.entryIds)].filter((id) => articleIds.has(id)) }));
  const conceptIds = new Set(concepts.map((concept) => concept.id));
  const relations = [...new Map((conceptGraph?.relations ?? []).map((relation) => [relation.id, relation])).values()].filter((relation) => conceptIds.has(relation.sourceId) && conceptIds.has(relation.targetId)).map((relation) => ({ ...relation, entryIds: [...new Set(relation.entryIds)].filter((id) => articleIds.has(id)) }));
  const sources = new Map(view.sources.map((source) => [sourceKey(source.id, source.version), source]));
  return { concepts, relations, articles, sources };
}
function KnowledgeGraph({ view, entries, onEntry, onSource, onRebuild, rebuilding }) {
  const { t } = useI18n();
  const graph = (0, import_react11.useMemo)(() => buildKnowledgeGraph(view, entries), [view, entries]);
  const layoutKey = JSON.stringify([
    graph.concepts.map((concept) => [concept.id, concept.name]).sort(),
    graph.relations.map((relation) => [relation.sourceId, relation.targetId]).sort()
  ]);
  const initialPositions = (0, import_react11.useMemo)(() => layoutConceptGraph(graph.concepts, graph.relations), [layoutKey]);
  const [positions, setPositions] = (0, import_react11.useState)(initialPositions);
  const [transform, setTransform] = (0, import_react11.useState)({ x: 0, y: 0, scale: 1 });
  const [size, setSize] = (0, import_react11.useState)({ width: 800, height: 480 });
  const [selection, setSelection] = (0, import_react11.useState)();
  const [query, setQuery] = (0, import_react11.useState)("");
  const svg = (0, import_react11.useRef)(null);
  const drag = (0, import_react11.useRef)(void 0);
  const suppressClick = (0, import_react11.useRef)(false);
  const nodeButtons = (0, import_react11.useRef)(/* @__PURE__ */ new Map());
  const markerId = `wf-concept-arrow-${(0, import_react11.useId)().replaceAll(":", "")}`;
  const selectedConcept = selection?.kind === "concept" ? graph.concepts.find((concept) => concept.id === selection.id) : void 0;
  const selectedRelation = selection?.kind === "relation" ? graph.relations.find((relation) => relation.id === selection.id) : void 0;
  const detail = selectedConcept ?? selectedRelation;
  const showingArticles = selection?.kind === "articles";
  const conceptMap = new Map(graph.concepts.map((concept) => [concept.id, concept]));
  const needle = query.trim().toLocaleLowerCase();
  const matches = new Set(graph.concepts.filter((concept) => !needle || [concept.name, ...concept.aliases ?? []].some((name) => name.toLocaleLowerCase().includes(needle))).map((concept) => concept.id));
  const neighbors = new Set(selectedConcept ? [selectedConcept.id, ...graph.relations.filter((relation) => relation.sourceId === selectedConcept.id || relation.targetId === selectedConcept.id).flatMap((relation) => [relation.sourceId, relation.targetId])] : selectedRelation ? [selectedRelation.sourceId, selectedRelation.targetId] : []);
  const busy = rebuilding || view.status.state === "compiling";
  const failed = view.status.state === "failed";
  const emptyStatus = busy ? "\u6B63\u5728\u6574\u7406\u6982\u5FF5\u56FE\u8C31\u2026" : failed ? "\u56FE\u8C31\u6574\u7406\u5931\u8D25" : view.status.state === "ready" && view.snapshot?.conceptGraph ? "\u6682\u65E0\u53EF\u5C55\u793A\u6982\u5FF5" : "\u6982\u5FF5\u56FE\u8C31\u5F85\u6574\u7406";
  (0, import_react11.useEffect)(() => {
    setPositions(initialPositions);
    setSelection(void 0);
  }, [initialPositions]);
  (0, import_react11.useEffect)(() => {
    const element = svg.current;
    if (!element) return;
    const measure = () => {
      const bounds = element.getBoundingClientRect();
      if (bounds.width > 0 && bounds.height > 0) setSize((previous) => previous.width === bounds.width && previous.height === bounds.height ? previous : { width: bounds.width, height: bounds.height });
    };
    const observer = typeof ResizeObserver === "undefined" ? void 0 : new ResizeObserver(measure);
    observer?.observe(element);
    window.addEventListener("resize", measure);
    measure();
    return () => {
      observer?.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [graph.concepts.length > 0]);
  (0, import_react11.useEffect)(() => {
    setTransform(fitGraph(initialPositions, size.width, size.height));
  }, [initialPositions, size]);
  const zoomAt = (factor, x = size.width / 2, y = size.height / 2) => setTransform((previous) => {
    const scale = Math.max(0.03, Math.min(3, previous.scale * factor));
    const ratio = scale / previous.scale;
    return { scale, x: x - (x - previous.x) * ratio, y: y - (y - previous.y) * ratio };
  });
  (0, import_react11.useEffect)(() => {
    const element = svg.current;
    if (!element) return;
    const wheel = (event) => {
      event.preventDefault();
      const bounds = element.getBoundingClientRect();
      const x = event.clientX - bounds.left;
      const y = event.clientY - bounds.top;
      setTransform((previous) => {
        const scale = Math.max(0.03, Math.min(3, previous.scale * Math.exp(-event.deltaY * 15e-4)));
        const ratio = scale / previous.scale;
        return { scale, x: x - (x - previous.x) * ratio, y: y - (y - previous.y) * ratio };
      });
    };
    element.addEventListener("wheel", wheel, { passive: false });
    return () => element.removeEventListener("wheel", wheel);
  }, [graph.concepts.length > 0]);
  const startDrag = (event, nodeId) => {
    if (event.button !== 0 || !svg.current) return;
    event.stopPropagation();
    const node = nodeId ? positions.get(nodeId) : void 0;
    drag.current = {
      pointerId: event.pointerId,
      startX: event.clientX,
      startY: event.clientY,
      x: node?.x ?? transform.x,
      y: node?.y ?? transform.y,
      nodeId,
      moved: false,
      capture: event.currentTarget
    };
    suppressClick.current = false;
    event.currentTarget.setPointerCapture?.(event.pointerId);
  };
  const moveDrag = (event) => {
    const active = drag.current;
    if (!active || active.pointerId !== event.pointerId) return;
    const dx = event.clientX - active.startX;
    const dy = event.clientY - active.startY;
    if (Math.hypot(dx, dy) > 4) active.moved = true;
    if (!active.moved) return;
    if (active.nodeId) setPositions((previous) => {
      const node = previous.get(active.nodeId);
      return node ? new Map(previous).set(active.nodeId, { ...node, x: active.x + dx / transform.scale, y: active.y + dy / transform.scale }) : previous;
    });
    else setTransform((previous) => ({ ...previous, x: active.x + dx, y: active.y + dy }));
  };
  const finishDrag = (event) => {
    const active = drag.current;
    if (!active || active.pointerId !== event.pointerId) return;
    suppressClick.current = active.moved;
    drag.current = void 0;
    if (active.capture.hasPointerCapture?.(event.pointerId)) active.capture.releasePointerCapture(event.pointerId);
  };
  const choose = (value) => {
    if (!suppressClick.current) setSelection(value);
    suppressClick.current = false;
  };
  const focusMatch = () => {
    const id = graph.concepts.find((concept) => matches.has(concept.id))?.id;
    const position = id ? positions.get(id) : void 0;
    if (!id || !position) return;
    setSelection({ kind: "concept", id });
    setTransform((previous) => ({ ...previous, x: size.width / 2 - position.x * previous.scale, y: size.height / 2 - position.y * previous.scale }));
    nodeButtons.current.get(id)?.focus();
  };
  const nodeKey = (event, concept) => {
    if (event.key === "Enter" && selectedConcept?.id === concept.id && concept.entryIds[0]) {
      event.preventDefault();
      event.stopPropagation();
      onEntry(concept.entryIds[0]);
      return;
    }
    const direction = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[event.key];
    const origin = positions.get(concept.id);
    if (!direction || !origin) return;
    event.preventDefault();
    event.stopPropagation();
    const next = [...positions.values()].filter((node) => node.id !== concept.id && (node.x - origin.x) * direction[0] + (node.y - origin.y) * direction[1] > 0).sort((a, b) => Math.hypot(a.x - origin.x, a.y - origin.y) - Math.hypot(b.x - origin.x, b.y - origin.y))[0];
    if (next) nodeButtons.current.get(next.id)?.focus();
  };
  const canvasKey = (event) => {
    if (event.target !== event.currentTarget) return;
    const delta = { ArrowLeft: [40, 0], ArrowRight: [-40, 0], ArrowUp: [0, 40], ArrowDown: [0, -40] }[event.key];
    if (delta) {
      event.preventDefault();
      setTransform((previous) => ({ ...previous, x: previous.x + delta[0], y: previous.y + delta[1] }));
    } else if (event.key === "+" || event.key === "=") {
      event.preventDefault();
      zoomAt(1.2);
    } else if (event.key === "-") {
      event.preventDefault();
      zoomAt(1 / 1.2);
    } else if (event.key === "0") {
      event.preventDefault();
      setTransform(fitGraph(positions, size.width, size.height));
    } else if (event.key === "Escape") setSelection(void 0);
  };
  const evidence = (citations) => [...new Map(citations.map((citation) => [JSON.stringify([citation.sourceId, citation.sourceVersion, citation.startLine, citation.endLine]), citation])).values()];
  const renderDetail = (value) => /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)(import_jsx_runtime11.Fragment, { children: [
    value.summary && /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("p", { className: "wf-concept-summary", children: value.summary }),
    selectedRelation?.basis === "inferred" && /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("span", { className: "wf-concept-inferred", children: t("\u6A21\u578B\u63A8\u65AD") }),
    value.entryIds.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)("section", { "aria-label": t("\u5173\u8054\u6587\u7AE0"), children: [
      /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("h4", { children: t("\u5173\u8054\u6587\u7AE0") }),
      value.entryIds.map((id) => {
        const article = graph.articles.find((entry) => entry.id === id);
        return article ? /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)("button", { type: "button", className: "wf-concept-detail-link", "aria-label": t("\u9605\u8BFB\u77E5\u8BC6 {name}", { name: article.title }), onClick: () => onEntry(id), children: [
          article.title,
          /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("span", { "aria-hidden": "true", children: "\u2197" })
        ] }, id) : null;
      })
    ] }),
    value.citations.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)("section", { "aria-label": t("\u6765\u6E90\u4F9D\u636E"), children: [
      /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("h4", { children: t("\u6765\u6E90\u4F9D\u636E") }),
      evidence(value.citations).map((citation) => {
        const source = graph.sources.get(sourceKey(citation.sourceId, citation.sourceVersion));
        return /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)(
          "button",
          {
            type: "button",
            className: "wf-concept-detail-link",
            disabled: !source,
            "aria-label": source ? t("\u67E5\u770B\u8D44\u6599 {name} \u7B2C {start} \u81F3 {end} \u884C", { name: source.title, start: citation.startLine, end: citation.endLine }) : t("\u5F15\u7528\u8D44\u6599\u4E0D\u53EF\u7528"),
            onClick: () => source && onSource(source, citation),
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)("span", { children: [
                source?.title ?? t("\u5F15\u7528\u8D44\u6599\u4E0D\u53EF\u7528"),
                /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("small", { children: t("\u7B2C {start}\u2013{end} \u884C \xB7 v{version}", { start: citation.startLine, end: citation.endLine, version: citation.sourceVersion }) })
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("span", { "aria-hidden": "true", children: "\u2197" })
            ]
          },
          JSON.stringify(citation)
        );
      })
    ] })
  ] });
  const articlePanel = /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)("aside", { className: "wf-concept-detail", "aria-label": t("\u77E5\u8BC6\u6587\u7AE0\u76EE\u5F55"), children: [
    /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)("header", { children: [
      /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("div", { children: /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("h3", { children: t("\u77E5\u8BC6\u6587\u7AE0") }) }),
      /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("button", { type: "button", "aria-label": t("\u5173\u95ED\u56FE\u8C31\u8BE6\u60C5"), onClick: () => setSelection(void 0), children: "\xD7" })
    ] }),
    graph.articles.map((article) => /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)("button", { type: "button", className: "wf-concept-detail-link", "aria-label": t("\u9605\u8BFB\u77E5\u8BC6 {name}", { name: article.title }), onClick: () => onEntry(article.id), children: [
      article.title,
      /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("span", { "aria-hidden": "true", children: "\u2197" })
    ] }, article.id))
  ] });
  return /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)("section", { className: "wf-knowledge-graph", "aria-label": t("\u6982\u5FF5\u77E5\u8BC6\u56FE\u8C31"), onKeyDown: (event) => {
    if (event.key === "Escape") setSelection(void 0);
  }, children: [
    /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)("div", { className: "wf-concept-toolbar", children: [
      /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("strong", { children: t("\u77E5\u8BC6\u56FE\u8C31") }),
      graph.articles.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("button", { type: "button", className: "wf-concept-articles", "aria-label": t("\u6253\u5F00\u77E5\u8BC6\u6587\u7AE0"), "aria-pressed": showingArticles, onClick: () => setSelection(showingArticles ? void 0 : { kind: "articles" }), children: t("\u6587\u7AE0") }),
      graph.concepts.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)(import_jsx_runtime11.Fragment, { children: [
        /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)("form", { role: "search", onSubmit: (event) => {
          event.preventDefault();
          focusMatch();
        }, children: [
          /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("input", { type: "search", "aria-label": t("\u641C\u7D22\u6982\u5FF5"), placeholder: t("\u641C\u7D22\u6982\u5FF5"), value: query, onChange: (event) => setQuery(event.target.value) }),
          /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("button", { type: "submit", "aria-label": t("\u5B9A\u4F4D\u6982\u5FF5"), title: t("\u5B9A\u4F4D\u6982\u5FF5"), children: "\u2315" })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)("div", { className: "wf-concept-controls", "aria-label": t("\u56FE\u8C31\u89C6\u56FE"), children: [
          /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("button", { type: "button", "aria-label": t("\u653E\u5927\u56FE\u8C31"), title: t("\u653E\u5927"), onClick: () => zoomAt(1.2), children: "\uFF0B" }),
          /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("button", { type: "button", "aria-label": t("\u7F29\u5C0F\u56FE\u8C31"), title: t("\u7F29\u5C0F"), onClick: () => zoomAt(1 / 1.2), children: "\u2212" }),
          /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("button", { type: "button", "aria-label": t("\u9002\u914D\u56FE\u8C31"), title: t("\u9002\u914D\u89C6\u56FE"), onClick: () => setTransform(fitGraph(positions, size.width, size.height)), children: "\u26F6" })
        ] })
      ] }),
      graph.concepts.length > 0 && failed && /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("span", { className: "wf-concept-failed", role: "status", children: t("\u56FE\u8C31\u6574\u7406\u5931\u8D25") }),
      onRebuild && view.sources.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("button", { type: "button", className: "wf-concept-rebuild", "aria-label": t("\u91CD\u65B0\u6574\u7406\u56FE\u8C31"), title: t(failed ? "\u6574\u7406\u5931\u8D25\uFF0C\u70B9\u51FB\u91CD\u8BD5" : "\u91CD\u65B0\u6574\u7406\u56FE\u8C31"), disabled: busy, onClick: onRebuild, children: busy ? t("\u6574\u7406\u4E2D\u2026") : "\u21BB" })
    ] }),
    graph.concepts.length ? /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)("div", { className: "wf-concept-body", children: [
      /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)("div", { className: "wf-concept-stage", children: [
        needle && !matches.size && /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("span", { className: "wf-concept-no-match", role: "status", children: t("\u672A\u627E\u5230\u6982\u5FF5") }),
        /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)(
          "svg",
          {
            ref: svg,
            className: "wf-concept-canvas",
            "aria-label": t("\u6982\u5FF5\u56FE\u8C31\u753B\u5E03"),
            tabIndex: 0,
            viewBox: `0 0 ${size.width} ${size.height}`,
            onPointerDown: (event) => startDrag(event),
            onPointerMove: moveDrag,
            onPointerUp: finishDrag,
            onPointerCancel: finishDrag,
            onLostPointerCapture: finishDrag,
            onKeyDown: canvasKey,
            onClick: (event) => {
              if (event.target === event.currentTarget && !suppressClick.current) setSelection(void 0);
              suppressClick.current = false;
            },
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)("defs", { children: [
                /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("marker", { id: markerId, viewBox: "0 0 10 10", refX: "9", refY: "5", markerWidth: "7", markerHeight: "7", orient: "auto-start-reverse", children: /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("path", { d: "M 1 1 L 9 5 L 1 9 z" }) }),
                /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("marker", { id: `${markerId}-active`, viewBox: "0 0 10 10", refX: "9", refY: "5", markerWidth: "7", markerHeight: "7", orient: "auto-start-reverse", children: /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("path", { d: "M 1 1 L 9 5 L 1 9 z", className: "is-active" }) })
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)("g", { className: "wf-concept-scene", transform: `translate(${transform.x} ${transform.y}) scale(${transform.scale})`, children: [
                graph.relations.map((relation) => {
                  const from = positions.get(relation.sourceId);
                  const to = positions.get(relation.targetId);
                  if (!from || !to) return null;
                  const parallel = graph.relations.filter((edge) => JSON.stringify([edge.sourceId, edge.targetId].sort()) === JSON.stringify([relation.sourceId, relation.targetId].sort()));
                  const geometry = relationGeometry(from, to, parallel.indexOf(relation), parallel.length);
                  const active = selectedRelation?.id === relation.id || selectedConcept && (relation.sourceId === selectedConcept.id || relation.targetId === selectedConcept.id);
                  const dimmed = needle ? !matches.has(relation.sourceId) && !matches.has(relation.targetId) : neighbors.size > 0 && !active;
                  const label = `${conceptMap.get(relation.sourceId)?.name} ${relation.predicate} ${conceptMap.get(relation.targetId)?.name}`;
                  return /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)("g", { className: `wf-concept-relation${active ? " is-active" : ""}${dimmed ? " is-dimmed" : ""}${relation.basis === "inferred" ? " is-inferred" : ""}`, children: [
                    /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("path", { d: geometry.path, className: "wf-concept-edge", markerEnd: `url(#${markerId}${active ? "-active" : ""})` }),
                    /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("path", { d: geometry.path, className: "wf-concept-edge-hit", onPointerDown: (event) => event.stopPropagation(), onClick: () => choose({ kind: "relation", id: relation.id }) }),
                    /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("foreignObject", { x: geometry.labelX - 52, y: geometry.labelY - 12, width: "104", height: "24", className: "wf-concept-edge-label", children: /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(
                      "button",
                      {
                        type: "button",
                        title: label,
                        "aria-label": t("\u67E5\u770B\u5173\u7CFB {name}", { name: label }),
                        "aria-pressed": selectedRelation?.id === relation.id,
                        onPointerDown: (event) => event.stopPropagation(),
                        onClick: () => choose({ kind: "relation", id: relation.id }),
                        children: relation.predicate
                      }
                    ) })
                  ] }, relation.id);
                }),
                graph.concepts.map((concept) => {
                  const position = positions.get(concept.id);
                  if (!position) return null;
                  const dimmed = needle ? !matches.has(concept.id) : neighbors.size > 0 && !neighbors.has(concept.id);
                  return /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(
                    "foreignObject",
                    {
                      x: position.x - position.width / 2,
                      y: position.y - position.height / 2,
                      width: position.width,
                      height: position.height,
                      className: `wf-concept-node${selectedConcept?.id === concept.id ? " is-selected" : ""}${dimmed ? " is-dimmed" : ""}${needle && matches.has(concept.id) ? " is-match" : ""}`,
                      children: /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(
                        "button",
                        {
                          type: "button",
                          ref: (element) => {
                            if (element) nodeButtons.current.set(concept.id, element);
                            else nodeButtons.current.delete(concept.id);
                          },
                          title: concept.name,
                          "aria-label": t("\u67E5\u770B\u6982\u5FF5 {name}", { name: concept.name }),
                          "aria-pressed": selectedConcept?.id === concept.id,
                          onPointerDown: (event) => startDrag(event, concept.id),
                          onClick: () => choose({ kind: "concept", id: concept.id }),
                          onKeyDown: (event) => nodeKey(event, concept),
                          children: concept.name
                        }
                      )
                    },
                    concept.id
                  );
                })
              ] })
            ]
          }
        )
      ] }),
      detail && /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)("aside", { className: "wf-concept-detail", "aria-label": t(selectedConcept ? "\u6982\u5FF5\u8BE6\u60C5" : "\u5173\u7CFB\u8BE6\u60C5"), children: [
        /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)("header", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)("div", { children: [
            /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("h3", { children: selectedConcept?.name ?? selectedRelation?.predicate }),
            selectedConcept?.aliases?.length ? /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("p", { children: selectedConcept.aliases.join("\u3001") }) : null
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("button", { type: "button", "aria-label": t("\u5173\u95ED\u56FE\u8C31\u8BE6\u60C5"), onClick: () => setSelection(void 0), children: "\xD7" })
        ] }),
        selectedRelation && /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)("p", { className: "wf-concept-direction", children: [
          conceptMap.get(selectedRelation.sourceId)?.name,
          /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("span", { "aria-hidden": "true", children: " \u2192 " }),
          conceptMap.get(selectedRelation.targetId)?.name
        ] }),
        renderDetail(detail)
      ] }),
      showingArticles && articlePanel
    ] }) : /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)("div", { className: "wf-concept-body", children: [
      /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("div", { className: "wf-concept-empty", children: /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("p", { role: "status", children: t(emptyStatus) }) }),
      showingArticles && articlePanel
    ] })
  ] });
}

// src/ui/SharedWikiGraph.tsx
var import_react12 = require("react");
var import_jsx_runtime12 = require("react/jsx-runtime");
var NAMESPACE = "workforce-llm-wiki";
var PROTOCOL_VERSION = 1;
var citationKey = (c) => JSON.stringify([c.sourceId, c.sourceVersion, c.startLine, c.endLine]);
var citationsFor = (view) => new Set([...view.pages.flatMap((page) => page.citations), ...view.graph.edges.flatMap((edge) => (edge.relations ?? []).flatMap((relation) => relation.citations))].map(citationKey));
function SharedWikiGraph({ client, target, library, onRebuild, rebuilding }) {
  const { t, locale, errorMessage } = useI18n();
  const holder = (0, import_react12.useRef)(null);
  const frame = (0, import_react12.useRef)(null);
  const targetKey2 = JSON.stringify([target.scope, target.projectId, target.employeeId, target.library, target.teamId]);
  const context = (0, import_react12.useMemo)(() => ({}), [client, targetKey2]);
  const dataKey = JSON.stringify([library.snapshot?.version ?? 0, library.enabled, library.sources.map((source) => [source.id, source.version])]);
  const [loaded, setLoaded] = (0, import_react12.useState)();
  const [error, setError] = (0, import_react12.useState)("");
  const [revision, setRevision] = (0, import_react12.useState)(0);
  const [ready, setReady] = (0, import_react12.useState)(false);
  const initialized = (0, import_react12.useRef)(false);
  const [theme, setTheme] = (0, import_react12.useState)({ mode: "light", colors: { background: "#fafbfd", text: "#263142", border: "#e0e5ec" } });
  const channel = (0, import_react12.useRef)(crypto.randomUUID());
  const epoch = (0, import_react12.useRef)(0);
  const previousBinding = (0, import_react12.useRef)("");
  const latestRead = (0, import_react12.useRef)(0);
  const wiki = loaded?.context === context && loaded.dataKey === dataKey ? loaded.view : void 0;
  const bindingId = wiki ? JSON.stringify([targetKey2, wiki.spaceId, wiki.version, dataKey]) : "";
  if (bindingId !== previousBinding.current) {
    epoch.current++;
    previousBinding.current = bindingId;
  }
  const binding = wiki ? { channel: channel.current, epoch: epoch.current, spaceId: wiki.spaceId, version: wiki.version } : void 0;
  const active = (0, import_react12.useRef)({ context, client, target, wiki, binding, library, onRebuild, rebuilding, theme, locale });
  active.current = { context, client, target, wiki, binding, library, onRebuild, rebuilding, theme, locale };
  (0, import_react12.useEffect)(() => {
    let current2 = true;
    const requestId = ++latestRead.current;
    setError("");
    if (client.knowledgeWiki) void client.knowledgeWiki(target).then((view) => {
      if (current2 && requestId === latestRead.current) setLoaded({ context, dataKey, view });
    }).catch((reason) => {
      if (current2 && requestId === latestRead.current) setError(reason);
    });
    return () => {
      current2 = false;
    };
  }, [client, targetKey2, dataKey, revision]);
  (0, import_react12.useEffect)(() => {
    const element = holder.current;
    if (!element) return;
    let animation;
    const sync = () => {
      const style = getComputedStyle(element);
      const background = style.backgroundColor;
      const rgb = /rgba?\(\s*(\d+)[, ]+\s*(\d+)[, ]+\s*(\d+)/.exec(background);
      const dark = style.colorScheme === "dark" || style.colorScheme !== "light" && !!rgb && +rgb[1] * 0.2126 + +rgb[2] * 0.7152 + +rgb[3] * 0.0722 < 128;
      const next = { mode: dark ? "dark" : "light", colors: { background, text: style.color, border: style.borderTopColor } };
      setTheme((previous) => JSON.stringify(previous) === JSON.stringify(next) ? previous : next);
    };
    const observer = new MutationObserver(() => {
      if (animation === void 0) animation = requestAnimationFrame(() => {
        animation = void 0;
        sync();
      });
    });
    observer.observe(document.documentElement, { attributes: true, subtree: true, attributeFilter: ["class", "style", "data-theme"] });
    const media = window.matchMedia("(prefers-color-scheme: dark)");
    media.addEventListener("change", sync);
    sync();
    return () => {
      observer.disconnect();
      media.removeEventListener("change", sync);
      if (animation !== void 0) cancelAnimationFrame(animation);
    };
  }, []);
  const postView = (type) => {
    const current2 = active.current;
    if (!current2.wiki || !current2.binding) return;
    frame.current?.contentWindow?.postMessage({
      namespace: NAMESPACE,
      protocolVersion: PROTOCOL_VERSION,
      type: initialized.current ? type : "init",
      channel: current2.binding.channel,
      epoch: current2.binding.epoch,
      view: { ...current2.wiki, status: current2.library.status },
      theme: current2.theme,
      locale: current2.locale,
      rebuilding: !!current2.rebuilding,
      canRebuild: !!current2.onRebuild && current2.library.enabled
    }, "*");
    initialized.current = true;
  };
  (0, import_react12.useEffect)(() => {
    const receive = (event) => {
      if (event.source !== frame.current?.contentWindow || event.origin !== "null") return;
      const message2 = event.data;
      if (!message2 || typeof message2 !== "object" || message2.namespace !== NAMESPACE || message2.protocolVersion !== PROTOCOL_VERSION) return;
      if (message2.type === "ready") {
        setReady(true);
        postView("init");
        return;
      }
      const current2 = active.current;
      const bound = current2.binding;
      if (!bound || message2.channel !== bound.channel || message2.epoch !== bound.epoch || message2.spaceId !== bound.spaceId || message2.version !== bound.version) return;
      if (message2.type === "rebuild-request") {
        if (current2.library.enabled && !current2.rebuilding && current2.library.status.state !== "compiling") current2.onRebuild?.();
      } else if (message2.type === "source-request") {
        const citation = message2.citation;
        if (!citation || typeof citation.sourceId !== "string" || !Number.isSafeInteger(citation.sourceVersion) || !Number.isSafeInteger(citation.startLine) || citation.startLine < 1 || !Number.isSafeInteger(citation.endLine) || citation.endLine < citation.startLine || typeof message2.requestId !== "string" || message2.requestId.length > 128 || !current2.wiki || !citationsFor(current2.wiki).has(citationKey(citation))) return;
        if (!current2.library.sources.some((item) => item.id === citation.sourceId)) return;
        const exactSource = current2.library.sources.find((item) => item.id === citation.sourceId && item.version === citation.sourceVersion);
        const requestContext = current2.context;
        const stillAuthorized = () => {
          const latest = active.current;
          const latestBinding = latest.binding;
          return latest.context === requestContext && !!latestBinding && latestBinding.channel === bound.channel && latestBinding.epoch === bound.epoch && latestBinding.spaceId === bound.spaceId && latestBinding.version === bound.version && latest.wiki?.spaceId === bound.spaceId && latest.wiki.version === bound.version && latest.library.sources.some((item) => item.id === citation.sourceId) && citationsFor(latest.wiki).has(citationKey(citation));
        };
        const respond = (source) => {
          if (!stillAuthorized()) return;
          const valid = source?.id === citation.sourceId && source.version === citation.sourceVersion && typeof source.text === "string" && citation.endLine <= source.text.split("\n").length;
          frame.current?.contentWindow?.postMessage({
            namespace: NAMESPACE,
            protocolVersion: PROTOCOL_VERSION,
            type: "source-response",
            ...bound,
            requestId: message2.requestId,
            citation,
            ...valid ? { source: { id: source.id, version: source.version, title: source.title, text: source.text } } : { error: "\u539F\u59CB\u8D44\u6599\u6682\u4E0D\u53EF\u7528" }
          }, "*");
        };
        if (exactSource) respond(exactSource);
        else if (current2.client.knowledgeSource) void current2.client.knowledgeSource(current2.target, citation.sourceId, citation.sourceVersion).then(respond).catch(() => respond());
        else respond();
      }
    };
    window.addEventListener("message", receive);
    return () => window.removeEventListener("message", receive);
  }, []);
  (0, import_react12.useEffect)(() => {
    if (ready && wiki) postView("update");
  }, [ready, wiki, library.status, rebuilding, onRebuild, theme, locale]);
  return /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("div", { className: "wf-shared-wiki", ref: holder, "aria-busy": !wiki && !error, children: [
    !wiki && /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("div", { className: "wf-shared-wiki-status", role: error ? "alert" : "status", children: [
      error ? errorMessage(error) : t("\u6B63\u5728\u8BFB\u53D6\u77E5\u8BC6\u56FE\u8C31\u2026"),
      Boolean(error) && /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("button", { type: "button", className: "wf-button", onClick: () => setRevision((value) => value + 1), children: t("\u91CD\u8BD5") })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(
      "iframe",
      {
        ref: frame,
        title: t("Wiki\u77E5\u8BC6\u56FE\u8C31"),
        src: "/digital-workers/api/wiki",
        sandbox: "allow-scripts",
        referrerPolicy: "no-referrer",
        hidden: !wiki,
        onLoad: () => {
          initialized.current = false;
          setReady(true);
          postView("init");
        }
      }
    )
  ] });
}

// src/ui/ModelUsage.tsx
var import_jsx_runtime13 = require("react/jsx-runtime");
function ModelUsage({ usage, title = "\u6A21\u578B\u7528\u91CF" }) {
  const { t, locale } = useI18n();
  if (!usage) return null;
  const partial = usage.modelCalls !== void 0 && usage.reportedCalls !== void 0 && usage.reportedCalls < usage.modelCalls;
  const noReports = usage.reportedCalls === 0;
  const number2 = (value) => value !== void 0 && Number.isSafeInteger(value) && value >= 0 ? value.toLocaleString(locale === "en" ? "en-US" : "zh-CN") : t("\u672A\u62A5\u544A");
  const rows = [
    ["inputTokens", "\u672A\u547D\u4E2D\u8F93\u5165", usage.inputTokens],
    ["cacheReadTokens", "\u7F13\u5B58\u8BFB\u53D6", usage.cacheReadTokens],
    ["cacheWriteTokens", "\u7F13\u5B58\u5199\u5165", usage.cacheWriteTokens],
    ["outputTokens", "\u6A21\u578B\u8F93\u51FA", usage.outputTokens],
    ["totalTokens", "\u603B\u91CF\uFF08\u670D\u52A1\u5546\u62A5\u544A\uFF09", partial ? void 0 : usage.totalTokens]
  ];
  return /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("details", { className: "wf-model-usage", children: [
    /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("summary", { children: t(title) }),
    /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("p", { children: [
      t("\u6A21\u578B\u8C03\u7528\uFF1A{count}", { count: number2(usage.modelCalls) }),
      " \xB7 ",
      t("\u5DF2\u62A5\u544A\u8C03\u7528\uFF1A{count}", { count: number2(usage.reportedCalls) })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("dl", { style: { display: "grid", gridTemplateColumns: "minmax(0, 1fr) auto", gap: "4px 12px", margin: "8px 0" }, children: rows.map(([field, label, value]) => /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("div", { style: { display: "contents" }, children: [
      /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("dt", { children: t(label) }),
      /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("dd", { style: { margin: 0, textAlign: "right" }, "data-usage-field": field, children: number2(noReports ? void 0 : value) })
    ] }, field)) }),
    partial && /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("p", { role: "status", children: t("\u4EC5\u90E8\u5206\u8C03\u7528\u62A5\u544A\u7528\u91CF\uFF0C\u5DF2\u77E5\u6570\u503C\u662F\u4E0B\u9650\u3002") }),
    /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("p", { children: t("\u5355\u4F4D\u4E3A tokens\uFF1B\u6A21\u578B\u8F93\u51FA\u5DF2\u5305\u542B\u63A8\u7406\u7528\u91CF\u3002") })
  ] });
}

// src/ui/KnowledgeLibrary.tsx
var import_jsx_runtime14 = require("react/jsx-runtime");
var STATUS_LABELS = { disabled: "\u8D44\u6599\u5E93\u5DF2\u505C\u7528", empty: "\u7B49\u5F85\u6295\u5582\u8D44\u6599", pending: "\u7B49\u5F85\u6574\u7406", compiling: "\u6B63\u5728\u6574\u7406", ready: "\u5DF2\u6574\u7406", stale: "\u8D44\u6599\u5DF2\u66F4\u65B0 \xB7 \u5F85\u6574\u7406", failed: "\u6574\u7406\u5931\u8D25" };
var targetKey = (target) => target ? JSON.stringify([target.scope, target.projectId, target.employeeId, target.library, target.teamId]) : "";
function professionalKnowledgeSources(view) {
  return view.sources.filter((source) => (source.category ?? "reference") === "reference");
}
function KnowledgeLibrary({ client, target, onSourceRemoved, employeeVersion }) {
  const { t, errorMessage } = useI18n();
  const feedback = (value) => value && typeof value === "object" && "key" in value ? t(String(value.key), "values" in value ? value.values : void 0) : errorMessage(value);
  const [loaded, setLoaded] = (0, import_react13.useState)();
  const [error, setError] = (0, import_react13.useState)("");
  const [revision, setRevision] = (0, import_react13.useState)(0);
  const [entryId, setEntryId] = (0, import_react13.useState)("");
  const [pane, setPane] = (0, import_react13.useState)("graph");
  const [sourceSelection, setSourceSelection] = (0, import_react13.useState)();
  const [materialsOpen, setMaterialsOpen] = (0, import_react13.useState)(false);
  const [materialSource, setMaterialSource] = (0, import_react13.useState)();
  const [busy, setBusy] = (0, import_react13.useState)(false);
  const [pendingArchive, setPendingArchive] = (0, import_react13.useState)();
  const [notice, setNotice] = (0, import_react13.useState)();
  const materialDialog = (0, import_react13.useRef)(null);
  const materialOpener = (0, import_react13.useRef)(null);
  const fileInput = (0, import_react13.useRef)(null);
  const key = targetKey(target);
  const context = (0, import_react13.useMemo)(() => ({}), [client, key]);
  const currentContext = (0, import_react13.useRef)(void 0);
  currentContext.current = context;
  const view = loaded?.context === context ? loaded.view : void 0;
  const setView = (next) => setLoaded({ context, view: next });
  const latestRead = (0, import_react13.useRef)(0);
  const operation = (0, import_react13.useRef)(void 0);
  (0, import_react13.useEffect)(() => {
    currentContext.current = context;
    operation.current = void 0;
    setError("");
    setSourceSelection(void 0);
    setEntryId("");
    setPane("graph");
    setMaterialsOpen(false);
    setMaterialSource(void 0);
    setNotice(void 0);
    setBusy(false);
    setPendingArchive(void 0);
    return () => {
      if (currentContext.current === context) currentContext.current = void 0;
    };
  }, [context]);
  (0, import_react13.useEffect)(() => {
    let active = true;
    const requestId = ++latestRead.current;
    if (target && client.knowledgeLibrary && operation.current !== context) void client.knowledgeLibrary(target).then((next) => {
      if (active && currentContext.current === context && latestRead.current === requestId) {
        setView(next);
        setError("");
      }
    }).catch((reason) => {
      if (active && currentContext.current === context && latestRead.current === requestId) setError(reason);
    });
    return () => {
      active = false;
    };
  }, [client, key, revision]);
  (0, import_react13.useEffect)(() => {
    if (busy || view?.status.state !== "compiling") return;
    const timer = window.setTimeout(() => setRevision((value) => value + 1), 3e3);
    return () => window.clearTimeout(timer);
  }, [view, busy]);
  (0, import_react13.useEffect)(() => {
    if (!materialsOpen) return;
    const element = materialDialog.current;
    element?.showModal();
    element?.querySelector("button")?.focus();
    return () => {
      element?.close();
    };
  }, [materialsOpen]);
  const entries = view?.snapshot?.entries ?? [];
  const entry = entries.find((item) => item.id === entryId) ?? entries[0];
  const selectedSource = sourceSelection && view?.sources.find((source) => source.id === sourceSelection.source.id && source.version === sourceSelection.source.version);
  const selectedMaterial = materialSource && view?.sources.find((source) => source.id === materialSource.id && source.version === materialSource.version);
  const closeMaterials = () => {
    if (materialDialog.current?.open) materialDialog.current.close();
    setMaterialsOpen(false);
    setMaterialSource(void 0);
    materialOpener.current?.focus();
  };
  const openEntry = (id) => {
    setEntryId(id);
    setPane("article");
    setSourceSelection(void 0);
  };
  const openSource = (source, citation, returnTo = "graph") => setSourceSelection({ source, citation, returnTo });
  const backToGraph = () => {
    setPane("graph");
    setSourceSelection(void 0);
  };
  async function uploadFiles(files) {
    if (!target || !view || !client.uploadKnowledge || !view.enabled || !files.length || operation.current === context) return;
    let invalidFeedback;
    const invalid = validateKnowledgeFiles(files, view, (key2, values) => {
      invalidFeedback = { key: key2, values };
      return key2;
    });
    if (invalid) {
      setError(invalidFeedback ?? invalid);
      if (fileInput.current) fileInput.current.value = "";
      return;
    }
    latestRead.current++;
    operation.current = context;
    setBusy(true);
    setError("");
    setNotice(void 0);
    try {
      const uploads = await Promise.all(files.map(async (file) => ({ name: file.name, category: "reference", base64: await new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve(String(reader.result).split(",")[1]);
        reader.onerror = () => reject({ key: "\u65E0\u6CD5\u8BFB\u53D6 {name}", values: { name: file.name } });
        reader.readAsDataURL(file);
      }) })));
      if (currentContext.current !== context) return;
      const result = await client.uploadKnowledge({ target: view.target, files: uploads });
      if (currentContext.current === context) {
        setView(result.library);
        setNotice({ key: "\u5DF2\u589E\u52A0 {count} \u4EFD\u8D44\u6599\u3002", values: { count: result.uploaded.length } });
      }
    } catch (reason) {
      if (currentContext.current === context) setError(reason);
    } finally {
      if (currentContext.current === context) {
        operation.current = void 0;
        setBusy(false);
        if (fileInput.current) fileInput.current.value = "";
      }
    }
  }
  async function retryCompilation() {
    if (!target || !view || !client.uploadKnowledge || !view.enabled || operation.current === context) return;
    latestRead.current++;
    operation.current = context;
    setBusy(true);
    setError("");
    setNotice(void 0);
    try {
      const result = await client.uploadKnowledge({ target: view.target, files: [], retry: true });
      if (currentContext.current === context) {
        setView(result.library);
        setNotice({ key: "\u5DF2\u8BF7\u6C42\u91CD\u65B0\u6574\u7406\u3002" });
      }
    } catch (reason) {
      if (currentContext.current === context) setError(reason);
    } finally {
      if (currentContext.current === context) {
        operation.current = void 0;
        setBusy(false);
      }
    }
  }
  async function removeSource(source) {
    if (!view || !client.removeKnowledge || !view.enabled || operation.current === context) return;
    latestRead.current++;
    operation.current = context;
    setBusy(true);
    setError("");
    setNotice(void 0);
    try {
      const result = await client.removeKnowledge({ target: view.target, sourceId: source.id, version: source.version, employeeVersion });
      onSourceRemoved?.(result);
      if (currentContext.current === context) {
        setView(result.library);
        setMaterialSource(void 0);
        setSourceSelection(void 0);
        setNotice({ key: "\u5DF2\u79FB\u9664\u3002" });
      }
    } catch (reason) {
      if (currentContext.current === context) setError(reason);
    } finally {
      if (currentContext.current === context) {
        operation.current = void 0;
        setBusy(false);
      }
    }
  }
  async function updateArchivePolicy(category) {
    if (!view || !client.updateKnowledgeArchivePolicy || !view.enabled || operation.current === context) return;
    const enabled = !(view.archivePolicy?.categories[category] ?? true);
    latestRead.current++;
    operation.current = context;
    setBusy(true);
    setPendingArchive(category);
    setError("");
    try {
      const next = await client.updateKnowledgeArchivePolicy({ target: view.target, category, enabled, expectedVersion: view.archivePolicy?.version ?? 1 });
      if (currentContext.current !== context) return;
      if (targetKey(next.target) !== targetKey(view.target) || next.archivePolicy?.categories[category] !== enabled) throw new Error("\u5F52\u6863\u8BBE\u7F6E\u672A\u4FDD\u5B58\uFF0C\u8BF7\u5237\u65B0\u540E\u91CD\u8BD5\u3002");
      setView(next);
    } catch (reason) {
      if (currentContext.current === context) setError(reason);
    } finally {
      if (currentContext.current === context) {
        operation.current = void 0;
        setBusy(false);
        setPendingArchive(void 0);
      }
    }
  }
  return /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)("section", { className: "wf-knowledge-library", "aria-label": t("\u8BA4\u77E5\u8BB0\u5FC6"), children: [
    Boolean(error) && !materialsOpen && /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)("div", { className: "wf-banner wf-banner-error", role: "alert", children: [
      feedback(error),
      /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("button", { type: "button", className: "wf-button", onClick: () => setRevision((value) => value + 1), children: t("\u91CD\u8BD5") })
    ] }),
    view && /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("div", { className: "wf-knowledge-categories", role: "group", "aria-label": t("\u8BA4\u77E5\u5206\u7C7B"), children: KNOWLEDGE_SOURCE_CATEGORIES.map((item) => /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)("div", { className: "wf-knowledge-category", "aria-label": t(item.label), children: [
      /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("strong", { title: t(item.label), children: t(item.label) }),
      item.id === "reference" ? /* @__PURE__ */ (0, import_jsx_runtime14.jsx)(
        "button",
        {
          type: "button",
          className: "wf-button wf-knowledge-upload",
          ref: materialOpener,
          "aria-haspopup": "dialog",
          onClick: () => {
            setMaterialSource(void 0);
            setNotice(void 0);
            setMaterialsOpen(true);
          },
          children: t("\u4E0A\u4F20\u8D44\u6599")
        }
      ) : /* @__PURE__ */ (0, import_jsx_runtime14.jsx)(
        KnowledgeArchiveSwitch,
        {
          label: item.label,
          enabled: view.archivePolicy?.categories[item.id] ?? true,
          pending: pendingArchive === item.id,
          disabled: busy || !view.enabled || !client.updateKnowledgeArchivePolicy,
          unavailable: !client.updateKnowledgeArchivePolicy ? "\u5F53\u524D\u8FDE\u63A5\u5C1A\u4E0D\u652F\u6301\u4FDD\u5B58\u81EA\u52A8\u5F52\u6863\u8BBE\u7F6E" : !view.enabled ? "\u8D44\u6599\u5E93\u5DF2\u505C\u7528" : void 0,
          onChange: () => void updateArchivePolicy(item.id)
        }
      )
    ] }, item.id)) }),
    /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("div", { className: "wf-knowledge-browser", children: !target ? /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)("div", { className: "wf-knowledge-empty", children: [
      /* @__PURE__ */ (0, import_jsx_runtime14.jsx)(Icon, { name: "memory", size: 26 }),
      /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("strong", { children: t("\u5148\u4FDD\u5B58\u5458\u5DE5\uFF0C\u518D\u5EFA\u7ACB\u4E13\u5C5E\u77E5\u8BC6\u5E93") })
    ] }) : !client.knowledgeLibrary ? /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("div", { className: "wf-knowledge-empty", children: /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("strong", { children: t("\u5F53\u524D\u8FDE\u63A5\u5C1A\u672A\u63D0\u4F9B\u8D44\u6599\u6D4F\u89C8") }) }) : !view ? /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("div", { className: "wf-knowledge-empty", "aria-busy": !error, children: t(error ? "\u8BA4\u77E5\u8BB0\u5FC6\u6682\u65F6\u65E0\u6CD5\u8BFB\u53D6\u3002" : "\u6B63\u5728\u8BFB\u53D6\u8BA4\u77E5\u8BB0\u5FC6\u2026") }) : client.knowledgeWiki ? /* @__PURE__ */ (0, import_jsx_runtime14.jsx)(
      SharedWikiGraph,
      {
        client,
        target: view.target,
        library: view,
        onRebuild: client.uploadKnowledge && view.enabled ? () => void retryCompilation() : void 0,
        rebuilding: busy || view.status.state === "compiling"
      },
      key
    ) : /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)(import_jsx_runtime14.Fragment, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("div", { className: "wf-knowledge-map-view", hidden: !!selectedSource || pane === "article" && !!entry, children: /* @__PURE__ */ (0, import_jsx_runtime14.jsx)(KnowledgeGraph, { view, entries, onEntry: openEntry, onSource: (source, citation) => openSource(source, citation), onRebuild: client.uploadKnowledge && view.enabled ? () => void retryCompilation() : void 0, rebuilding: busy || view.status.state === "compiling" }) }),
      selectedSource ? /* @__PURE__ */ (0, import_jsx_runtime14.jsx)(KnowledgeSourceReader, { source: selectedSource, citation: sourceSelection?.citation, onBack: () => {
        setSourceSelection(void 0);
        setPane(sourceSelection?.returnTo ?? "graph");
      }, backLabel: t(sourceSelection?.returnTo === "article" ? "\u8FD4\u56DE\u6587\u7AE0" : "\u8FD4\u56DE\u56FE\u8C31") }) : pane === "article" && entry ? /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)("article", { className: "wf-knowledge-reader", "aria-label": t("\u4E3B\u9898\u77E5\u8BC6\u9605\u8BFB"), children: [
        /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("div", { className: "wf-knowledge-reader-heading", children: /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("button", { type: "button", className: "wf-button", onClick: backToGraph, children: t("\u8FD4\u56DE\u56FE\u8C31") }) }),
        /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("h3", { children: entry.title }),
        /* @__PURE__ */ (0, import_jsx_runtime14.jsx)(KnowledgeMarkdown, { content: entry.content }),
        /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)("div", { className: "wf-knowledge-citations", children: [
          /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("strong", { children: t("\u8D44\u6599\u4F9D\u636E") }),
          entry.citations.map((citation, index) => {
            const source = view.sources.find((value) => value.id === citation.sourceId && value.version === citation.sourceVersion);
            return source ? /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)("button", { type: "button", onClick: () => openSource(source, citation, "article"), children: [
              /* @__PURE__ */ (0, import_jsx_runtime14.jsx)(Icon, { name: "folder", size: 13 }),
              /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("span", { children: source.title }),
              /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("small", { children: t("v{version} \xB7 {start}\u2013{end} \u884C", { version: citation.sourceVersion, start: citation.startLine, end: citation.endLine }) }),
              /* @__PURE__ */ (0, import_jsx_runtime14.jsx)(Icon, { name: "chevron", size: 12 })
            ] }, `${citation.sourceId}-${index}`) : null;
          })
        ] })
      ] }) : null
    ] }) }),
    /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("p", { className: "wf-knowledge-flow", title: t("\u5F71\u5B50\u5458\u5DE5\u8D44\u6599\u7BA1\u7406\uFF1AA \u539F\u59CB\u8D44\u6599 > B \u77E5\u8BC6\u91CD\u7EC4 > C \u6982\u5FF5\u7EFC\u8FF0"), children: t("\u5F71\u5B50\u5458\u5DE5\u8D44\u6599\u7BA1\u7406\uFF1AA \u539F\u59CB\u8D44\u6599 > B \u77E5\u8BC6\u91CD\u7EC4 > C \u6982\u5FF5\u7EFC\u8FF0") }),
    view && /* @__PURE__ */ (0, import_jsx_runtime14.jsx)(KnowledgeCompilationUsage, { view }),
    materialsOpen && view && /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)("dialog", { ref: materialDialog, className: "wf-materials-dialog", "aria-label": t("\u4E13\u4E1A\u8D44\u6599"), onKeyDown: (event) => {
      if (event.key === "Escape" || event.key === "Tab") event.stopPropagation();
    }, onCancel: (event) => {
      event.preventDefault();
      closeMaterials();
    }, onClose: () => {
      setMaterialsOpen(false);
      setMaterialSource(void 0);
      materialOpener.current?.focus();
    }, children: [
      /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)("div", { className: "wf-materials-heading", children: [
        /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("h3", { children: t("\u4E13\u4E1A\u8D44\u6599") }),
        /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("button", { type: "button", className: "wf-icon-button", "aria-label": t("\u5173\u95ED\u4E13\u4E1A\u8D44\u6599"), onClick: closeMaterials, children: /* @__PURE__ */ (0, import_jsx_runtime14.jsx)(Icon, { name: "close", size: 16 }) })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)("div", { className: "wf-materials-actions", children: [
        /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("span", { className: "wf-hint", role: "status", children: t(busy ? "\u6B63\u5728\u5904\u7406\u2026" : STATUS_LABELS[view.status.state]) }),
        /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("button", { type: "button", className: "wf-button", "aria-label": t("\u5237\u65B0\u4E13\u4E1A\u8D44\u6599"), disabled: busy, onClick: () => setRevision((value) => value + 1), children: t("\u5237\u65B0") }),
        ["failed", "stale", "pending"].includes(view.status.state) && /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("button", { type: "button", className: "wf-button", disabled: !view.enabled || busy || !client.uploadKnowledge, onClick: () => void retryCompilation(), children: t("\u91CD\u65B0\u6574\u7406") }),
        /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("button", { type: "button", className: "wf-button wf-materials-add", "aria-label": t("\u589E\u52A0\u4E13\u4E1A\u8D44\u6599"), title: t("\u4E0A\u4F20\u65B0\u7684\u539F\u59CB\u8D44\u6599"), disabled: !view.enabled || busy || !client.uploadKnowledge, onClick: () => fileInput.current?.click(), children: "\uFF0B" }),
        /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("input", { ref: fileInput, className: "wf-materials-file", type: "file", "aria-label": t("\u4E0A\u4F20\u4E13\u4E1A\u8D44\u6599"), multiple: true, accept: view.supportedExtensions.join(","), disabled: !view.enabled || busy || !client.uploadKnowledge, onChange: (event) => {
          void uploadFiles(Array.from(event.target.files ?? []));
        } })
      ] }),
      Boolean(error || view.status.error) && /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("p", { className: "wf-banner wf-banner-error", role: "alert", children: feedback(error || view.status.error) }),
      notice && /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("p", { className: "wf-hint", role: "status", children: t(notice.key, notice.values) }),
      selectedMaterial ? /* @__PURE__ */ (0, import_jsx_runtime14.jsx)(KnowledgeSourceReader, { source: selectedMaterial, onBack: () => setMaterialSource(void 0), backLabel: t("\u8FD4\u56DE\u8D44\u6599\u5217\u8868") }) : /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)("ul", { className: "wf-materials-list", children: [
        professionalKnowledgeSources(view).map((source) => /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)("li", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("span", { title: source.title, children: source.title }),
          /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("button", { type: "button", className: "wf-button", "aria-label": t("\u67E5\u770B {name}", { name: source.title }), onClick: () => setMaterialSource(source), children: t("\u67E5\u770B") }),
          /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("button", { type: "button", className: "wf-materials-remove wf-danger-text", "aria-label": t("\u5220\u9664 {name}", { name: source.title }), title: t("\u4ECE\u5F53\u524D\u8D44\u6599\u5E93\u79FB\u9664\uFF0C\u5386\u53F2\u5F15\u7528\u4FDD\u7559"), disabled: !view.enabled || busy || !client.removeKnowledge, onClick: () => void removeSource(source), children: "\u2212" })
        ] }, source.id)),
        professionalKnowledgeSources(view).length === 0 && /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("li", { className: "wf-hint", children: t("\u6682\u65E0\u4E13\u4E1A\u8D44\u6599") })
      ] })
    ] })
  ] });
}
var compilationOutcome = { published: "\u77E5\u8BC6\u7248\u672C\u5DF2\u53D1\u5E03", failed: "\u77E5\u8BC6\u6574\u7406\u5931\u8D25", cancelled: "\u77E5\u8BC6\u6574\u7406\u5DF2\u53D6\u6D88", superseded: "\u77E5\u8BC6\u6574\u7406\u5DF2\u88AB\u66F4\u65B0\u66FF\u4EE3" };
var compilationUsage = (trace) => trace ? { ...trace.usage, modelCalls: trace.modelCalls } : void 0;
function KnowledgeCompilationUsage({ view }) {
  const { t, locale } = useI18n();
  if (!view.enabled) return null;
  const attempts = (view.compilationAttempts ?? []).slice(0, 50);
  const previousTrace = view.snapshot?.compilationTrace && !attempts.some((attempt) => attempt.outcome === "published" && attempt.version === view.snapshot?.version) ? view.snapshot.compilationTrace : void 0;
  const date3 = (at) => {
    const parsed = new Date(at);
    return Number.isNaN(parsed.getTime()) ? t("\u65F6\u95F4\u672A\u62A5\u544A") : parsed.toLocaleString(locale === "en" ? "en-US" : "zh-CN");
  };
  return /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)("details", { className: "wf-knowledge-compilation-usage", style: { flexShrink: 0, maxHeight: "min(40vh, 320px)", overflow: "auto" }, children: [
    /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("summary", { children: t("\u77E5\u8BC6\u6574\u7406\u8C03\u7528\u8BB0\u5F55") }),
    /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("p", { children: t("\u77E5\u8BC6\u6574\u7406\u53E6\u884C\u4F7F\u7528\u6A21\u578B\uFF0C\u6B64\u5904\u4E0E\u4E1A\u52A1\u5BF9\u8BDD\u5206\u522B\u5C55\u793A\u3002") }),
    /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("p", { children: t("\u8BB0\u5F55\u53EF\u80FD\u4E0D\u5B8C\u6574\uFF0C\u672A\u62A5\u544A\u7528\u91CF\u4E0D\u4EE3\u8868\u96F6\u6D88\u8017\u3002") }),
    previousTrace && /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)("section", { "aria-label": t("\u5F53\u524D\u77E5\u8BC6\u7248\u672C v{version} \u7684\u5DF2\u6709\u8BB0\u5F55", { version: view.snapshot.version }), children: [
      /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("p", { children: t("\u5F53\u524D\u77E5\u8BC6\u7248\u672C v{version} \u7684\u5DF2\u6709\u8BB0\u5F55", { version: view.snapshot.version }) }),
      /* @__PURE__ */ (0, import_jsx_runtime14.jsx)(ModelUsage, { usage: compilationUsage(previousTrace) })
    ] }),
    attempts.length ? /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)(import_jsx_runtime14.Fragment, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("p", { children: t("\u663E\u793A\u6700\u8FD1 {count} \u6B21\u6574\u7406\u8BB0\u5F55", { count: attempts.length }) }),
      /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("ol", { children: attempts.map((attempt) => /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("li", { "data-compilation-id": attempt.id, children: /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)("details", { children: [
        /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)("summary", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("time", { dateTime: attempt.finishedAt, children: date3(attempt.finishedAt) }),
          " \xB7 ",
          t(compilationOutcome[attempt.outcome]),
          attempt.version !== void 0 ? ` \xB7 v${attempt.version}` : ""
        ] }),
        attempt.trace ? /* @__PURE__ */ (0, import_jsx_runtime14.jsx)(ModelUsage, { usage: compilationUsage(attempt.trace) }) : /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("p", { children: t("\u6A21\u578B\u8C03\u7528\u4E0E\u7528\u91CF\u672A\u62A5\u544A") })
      ] }) }, attempt.id)) })
    ] }) : /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("p", { children: t("\u5C1A\u65E0\u5DF2\u4FDD\u7559\u7684\u6574\u7406\u8C03\u7528\u8BB0\u5F55\u3002") })
  ] });
}
function KnowledgeArchiveSwitch({ label, enabled, pending, disabled, unavailable, onChange }) {
  const { t } = useI18n();
  return /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)(
    "button",
    {
      type: "button",
      className: "wf-knowledge-archive",
      role: "switch",
      "aria-label": t("{label}\u81EA\u52A8\u5F52\u6863", { label: t(label) }),
      "aria-checked": enabled,
      "aria-busy": pending || void 0,
      disabled,
      title: unavailable ? t(unavailable) : pending ? t("\u6B63\u5728\u4FDD\u5B58\u2026") : void 0,
      onClick: onChange,
      children: [
        /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("span", { className: "wf-knowledge-switch-track", "aria-hidden": "true", children: /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("span", {}) }),
        /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("span", { children: t("\u81EA\u52A8\u5F52\u6863") })
      ]
    }
  );
}
function KnowledgeSourceReader({ source, citation, onBack, backLabel }) {
  const { t } = useI18n();
  return /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)("article", { className: "wf-knowledge-reader", "aria-label": t("\u539F\u59CB\u8D44\u6599\u9605\u8BFB"), children: [
    /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)("div", { className: "wf-knowledge-reader-heading", children: [
      /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("button", { type: "button", className: "wf-button", onClick: onBack, children: backLabel }),
      /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("span", { className: "wf-tag", children: t("\u539F\u59CB\u8D44\u6599 \xB7 v{version}", { version: source.version }) })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("h3", { children: source.title }),
    citation && /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)("blockquote", { className: "wf-knowledge-excerpt", children: [
      /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("small", { children: t("\u5F15\u7528\u539F\u6587 \xB7 \u7B2C {start}\u2013{end} \u884C", { start: citation.startLine, end: citation.endLine }) }),
      /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("div", { children: source.text.split("\n").slice(citation.startLine - 1, citation.endLine).join("\n") })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("pre", { className: "wf-knowledge-source-text", children: source.text })
  ] });
}
function KnowledgeMarkdown({ content }) {
  const lines = content.replace(/\r\n?/g, "\n").split("\n");
  const blocks = [];
  const inline = (text) => text.split(/(`[^`]+`|\*\*[^*]+\*\*|\[[^\]]+\]\(https?:\/\/[^)]+\))/g).map((part, i) => {
    if (part.startsWith("`") && part.endsWith("`")) return /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("code", { children: part.slice(1, -1) }, i);
    if (part.startsWith("**") && part.endsWith("**")) return /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("strong", { children: part.slice(2, -2) }, i);
    const link = /^\[([^\]]+)\]\((https?:\/\/[^)]+)\)$/.exec(part);
    return link ? /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("a", { href: link[2], target: "_blank", rel: "noreferrer noopener", children: link[1] }, i) : part;
  });
  for (let index = 0; index < lines.length; ) {
    const line = lines[index];
    if (!line.trim()) {
      index++;
      continue;
    }
    if (/^\s*```/.test(line)) {
      const code = [];
      index++;
      while (index < lines.length && !/^\s*```/.test(lines[index])) code.push(lines[index++]);
      index++;
      blocks.push(/* @__PURE__ */ (0, import_jsx_runtime14.jsx)("pre", { children: /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("code", { children: code.join("\n") }) }, index));
      continue;
    }
    const heading = /^\s{0,3}(#{1,6})\s+(.+?)\s*#*$/.exec(line);
    if (heading) {
      const Heading = heading[1].length <= 2 ? "h4" : "h5";
      blocks.push(/* @__PURE__ */ (0, import_jsx_runtime14.jsx)(Heading, { children: inline(heading[2]) }, index));
      index++;
      continue;
    }
    const list3 = /^\s*(?:[-*+]\s+|\d+\.\s+)/.exec(line);
    if (list3) {
      const ordered = /^\s*\d+\./.test(line);
      const items = [];
      const pattern = ordered ? /^\s*\d+\.\s+(.+)/ : /^\s*[-*+]\s+(.+)/;
      while (index < lines.length) {
        const item = pattern.exec(lines[index]);
        if (!item) break;
        items.push(/* @__PURE__ */ (0, import_jsx_runtime14.jsx)("li", { children: inline(item[1]) }, index));
        index++;
      }
      blocks.push(ordered ? /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("ol", { children: items }, index) : /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("ul", { children: items }, index));
      continue;
    }
    if (/^\s*>\s?/.test(line)) {
      const quote = [];
      while (index < lines.length && /^\s*>/.test(lines[index])) quote.push(lines[index++].replace(/^\s*>\s?/, ""));
      blocks.push(/* @__PURE__ */ (0, import_jsx_runtime14.jsx)("blockquote", { children: inline(quote.join("\n")) }, index));
      continue;
    }
    const paragraph = [line];
    index++;
    while (index < lines.length && lines[index].trim() && !/^\s*(?:#{1,6}\s|```|>|[-*+]\s|\d+\.\s)/.test(lines[index])) paragraph.push(lines[index++]);
    blocks.push(/* @__PURE__ */ (0, import_jsx_runtime14.jsx)("p", { children: inline(paragraph.join("\n")) }, index));
  }
  return /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("div", { className: "wf-knowledge-prose", children: blocks });
}
function validateKnowledgeFiles(files, view, t = (key, values) => key.replace(/\{(\w+)\}/g, (match, name) => String(values?.[name] ?? match))) {
  if (!files.length) return t("\u8BF7\u9009\u62E9\u81F3\u5C11\u4E00\u4EFD\u539F\u59CB\u6587\u6863\u3002");
  for (const file of files) {
    if (!view.supportedExtensions.some((extension) => file.name.toLocaleLowerCase().endsWith(extension.toLocaleLowerCase()))) return t("{name} \u7684\u683C\u5F0F\u6682\u4E0D\u652F\u6301\u3002\u8BF7\u4E0A\u4F20 {extensions}\u3002", { name: file.name, extensions: view.supportedExtensions.join("\u3001") });
    if (file.size > view.maxFileBytes) return t("{name} \u8D85\u8FC7\u5355\u4EFD\u6587\u4EF6 {limit} \u7684\u9650\u5236\u3002", { name: file.name, limit: formatBytes(view.maxFileBytes) });
    if (!file.size) return t("{name} \u662F\u7A7A\u6587\u4EF6\u3002", { name: file.name });
  }
  if (files.reduce((total, file) => total + file.size, 0) > view.maxUploadBytes) return t("\u672C\u6B21\u4E0A\u4F20\u603B\u5927\u5C0F\u8D85\u8FC7 {limit}\u3002", { limit: formatBytes(view.maxUploadBytes) });
}
var formatBytes = (bytes) => bytes < 1024 * 1024 ? `${Math.ceil(bytes / 1024)} KB` : `${Math.round(bytes / 1024 / 1024 * 10) / 10} MB`;

// src/ui/ModuleEditor.tsx
var import_jsx_runtime15 = require("react/jsx-runtime");
var MODULES = [
  { key: "model", label: "\u6A21\u578B\u914D\u7F6E", description: "\u8DDF\u968F DSH \u9ED8\u8BA4\u6A21\u578B\uFF0C\u6216\u9009\u62E9\u5C97\u4F4D\u6A21\u578B\u3002", icon: "model" },
  { key: "responsibilities", label: "\u5C97\u4F4D\u5B9A\u4E49", description: "\u5B9A\u4E49\u5C97\u4F4D\u89D2\u8272\u3001\u5DE5\u4F5C\u804C\u8D23\u4E0E\u901A\u7528\u5DE5\u4F5C\u89C4\u8303\u3002", icon: "briefcase" },
  { key: "capabilities", label: "\u80FD\u529B\u7EC4\u5408", description: "\u914D\u7F6E\u5FC5\u5907 Skill\u3001\u4F18\u5148 Skill\u3001\u4F18\u5148\u63D2\u4EF6\u4E0E\u4F18\u5148 MCP\u3002", icon: "layers" },
  { key: "knowledge", label: "\u8BA4\u77E5\u8BB0\u5FC6", description: "\u6D4F\u89C8\u4E3B\u9898\u77E5\u8BC6\u56FE\u8C31\u3001\u9605\u8BFB\u77E5\u8BC6\u4E0E\u7BA1\u7406\u4E13\u4E1A\u8D44\u6599\u3002", icon: "memory" }
];
function ModuleEditor({ activeModule, modules: modules2, onChange, client, projectId, knowledgeTarget, employeeVersion, onSourceRemoved, responsibilitiesAction }) {
  const { t } = useI18n();
  function update(key, next) {
    onChange({ ...modules2, [key]: { ...modules2[key], ...next } });
  }
  if (activeModule === "responsibilities") return /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)("div", { className: "wf-module-form wf-role-definition", children: [
    /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(TextField, { label: t("\u5C97\u4F4D\u89D2\u8272"), labelAction: responsibilitiesAction, value: modules2.responsibilities.mission, onChange: (mission) => update("responsibilities", { mission }), multiline: true, rows: 3, placeholder: t("\u63CF\u8FF0\u5458\u5DE5\u7684\u89D2\u8272\u3001\u4E13\u4E1A\u5B9A\u4F4D\u4E0E\u5C97\u4F4D\u76EE\u6807") }),
    /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(TextField, { label: t("\u5DE5\u4F5C\u804C\u8D23"), value: modules2.responsibilities.duties.join("\n"), onChange: (value) => update("responsibilities", { duties: value === "" ? [] : [value] }), multiline: true, rows: 4, placeholder: t("\u63CF\u8FF0\u5458\u5DE5\u9700\u8981\u627F\u62C5\u7684\u5DE5\u4F5C\u548C\u8D23\u4EFB") }),
    /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(TextField, { label: t("\u5DE5\u4F5C\u89C4\u8303\u4E0E\u8FB9\u754C"), value: modules2.responsibilities.boundaries.join("\n"), onChange: (value) => update("responsibilities", { boundaries: value === "" ? [] : [value] }), multiline: true, rows: 3, placeholder: t("\u63CF\u8FF0\u901A\u7528\u8D28\u91CF\u89C4\u8303\u3001\u804C\u8D23\u8FB9\u754C\u4E0E\u9700\u8981\u4E0A\u62A5\u7684\u60C5\u51B5\uFF1B\u5177\u4F53\u4EA4\u4ED8\u7269\u548C\u9A8C\u6536\u6761\u4EF6\u5728\u4EFB\u52A1\u4E2D\u8BBE\u7F6E") })
  ] });
  if (activeModule === "capabilities") return /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(CapabilitySelector, { client, projectId, modules: modules2, onChange });
  if (activeModule === "knowledge") return /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(KnowledgeLibrary, { client, target: knowledgeTarget, modules: modules2, onChange, employeeVersion, onSourceRemoved });
  return /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("div", { className: "wf-module-form", children: /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(ModelSelector, { client, value: modules2.model, onChange: (model) => onChange({ ...modules2, model }) }) });
}
function moduleReady(key, modules2) {
  switch (key) {
    case "responsibilities":
      return !!modules2.responsibilities.mission.trim() && modules2.responsibilities.duties.some((d) => d.trim());
    case "capabilities":
      return true;
    case "model":
      return modules2.model.mode === "inherit" || !!modules2.model.provider && !!modules2.model.model;
    case "knowledge":
      return true;
  }
}

// src/ui/knowledge-draft.ts
function mergeKnowledgeSourceRemoval(draft, previous, saved) {
  const remaining = new Set(saved.knowledge.sources.map((source) => source.id));
  const removed = new Set(previous.knowledge.sources.filter((source) => !remaining.has(source.id)).map((source) => source.id));
  return { ...draft, knowledge: { ...draft.knowledge, sources: draft.knowledge.sources.filter((source) => !removed.has(source.id)) } };
}

// src/ui/EmployeeEditor.tsx
var import_jsx_runtime16 = require("react/jsx-runtime");
function roleDraftFingerprint(draft) {
  return JSON.stringify([draft.name, draft.modules.model, draft.modules.responsibilities]);
}
function EmployeeEditor({ client, record, isProject, templates, employees, teams, settingsState, teamId, memberId, standalone = false, draftKey, busy, unavailable = false, onDirty, onSave, onArchive }) {
  const { t, errorMessage } = useI18n();
  const newTemplateId = (0, import_react14.useRef)(`employee-${crypto.randomUUID()}`);
  const newMemberId = (0, import_react14.useRef)(`member-${crypto.randomUUID()}`);
  const settingsTimestamp = (0, import_react14.useRef)((/* @__PURE__ */ new Date()).toISOString());
  const persistedRecord = (0, import_react14.useRef)(record);
  if (record && (record.id !== persistedRecord.current?.id || record.version > persistedRecord.current.version)) persistedRecord.current = record;
  const draftFrom2 = (value = persistedRecord.current) => {
    const team = teams.find((team2) => team2.id === teamId);
    const member = team?.members.find((member2) => member2.memberId === memberId);
    return {
      templateId: value?.id ?? newTemplateId.current,
      name: value?.name ?? "",
      description: value && "description" in value ? value.description : "",
      modules: structuredClone(value?.modules ?? createBlankModules()),
      ready: value?.status === "ready",
      active: value?.status === "active",
      managerId: value && "managerId" in value ? value.managerId ?? "" : "",
      teamLevel: team ? member ? getTeamMemberLevel(team.members, member.memberId) : 1 : 0,
      baseVersion: value?.version ?? 0,
      ...!isProject && !standalone ? { membership: {
        ...memberId && teamId ? { source: { teamId, memberId, teamVersion: team?.version ?? 0 } } : {},
        ...teamId ? { target: { teamId, memberId: memberId ?? newMemberId.current, teamVersion: team?.version ?? 0, ...member?.reportsTo ? { reportsTo: member.reportsTo } : {} } } : {}
      } } : {}
    };
  };
  const cacheKey = `employee-draft:${isProject ? "project" : "template"}:${record?.id ?? draftKey ?? "new"}:${teamId ?? ""}:${memberId ?? ""}:${standalone}`;
  const restored = (0, import_react14.useRef)(readUiDraft(cacheKey));
  const [draft, setDraft] = (0, import_react14.useState)(() => restored.current ?? draftFrom2());
  const [dirty, setDirty] = (0, import_react14.useState)(!!restored.current);
  const [tab, setTab] = (0, import_react14.useState)("model");
  const [settingsBusy, setSettingsBusy] = (0, import_react14.useState)(false);
  const [settingsError, setSettingsError] = (0, import_react14.useState)();
  const editorBusy = busy || settingsBusy;
  const [roleGenerating, setRoleGenerating] = (0, import_react14.useState)(false);
  const [roleError, setRoleError] = (0, import_react14.useState)();
  const roleRequest = (0, import_react14.useRef)(void 0);
  const roleContext = (0, import_react14.useRef)({ draft, cacheKey, client, busy: editorBusy, hostBusy: busy, unavailable });
  roleContext.current = { draft, cacheKey, client, busy: editorBusy, hostBusy: busy, unavailable };
  const roleFingerprint = roleDraftFingerprint(draft);
  const mounted = (0, import_react14.useRef)(true);
  (0, import_react14.useEffect)(() => {
    mounted.current = true;
    return () => {
      mounted.current = false;
      roleRequest.current?.controller.abort();
      roleRequest.current = void 0;
    };
  }, []);
  const cancelRoleGeneration = () => {
    roleRequest.current?.controller.abort();
    roleRequest.current = void 0;
    setRoleGenerating(false);
  };
  (0, import_react14.useEffect)(() => {
    cancelRoleGeneration();
    setRoleError(void 0);
  }, [cacheKey, roleFingerprint, client, editorBusy, unavailable]);
  (0, import_react14.useEffect)(() => {
    onDirty(dirty);
  }, [dirty, onDirty]);
  (0, import_react14.useEffect)(() => {
    activateUiDraft(cacheKey);
    if (dirty) writeUiDraft(cacheKey, draft);
    else removeUiDraft(cacheKey);
  }, [cacheKey, dirty, draft]);
  (0, import_react14.useEffect)(() => {
    if (!dirty && !unavailable) setDraft(draftFrom2());
  }, [record, teams, teamId, memberId, dirty, unavailable]);
  const change = (values) => {
    if (!mounted.current || roleContext.current.hostBusy || roleContext.current.unavailable) return;
    const current2 = roleContext.current.draft;
    const next = { ...current2, ...values };
    if (roleDraftFingerprint(current2) !== roleDraftFingerprint(next)) {
      cancelRoleGeneration();
      setRoleError(void 0);
    }
    roleContext.current.draft = next;
    setDraft(next);
    setDirty(true);
    setSettingsError(void 0);
  };
  const removalBaseline = persistedRecord.current;
  const sourceRemoved = (result) => {
    const previous = removalBaseline;
    const employee = result.employee;
    if (!previous || !employee || employee.id !== previous.id) return;
    if (!mounted.current) {
      const cached = readUiDraft(cacheKey);
      if (cached) writeUiDraft(cacheKey, { ...cached, baseVersion: employee.version, modules: mergeKnowledgeSourceRemoval(cached.modules, previous.modules, employee.modules) });
      return;
    }
    persistedRecord.current = structuredClone(employee);
    setDraft((value) => ({ ...value, baseVersion: employee.version, modules: mergeKnowledgeSourceRemoval(value.modules, previous.modules, employee.modules) }));
  };
  const projectRecord = record && "projectId" in record ? record : void 0;
  const target = draft.membership?.target;
  const targetTeam = teams.find((team) => team.id === target?.teamId);
  const targetMissing = !!target && !targetTeam;
  const level = draft.teamLevel;
  const managers = targetTeam && target ? getEligibleTeamManagers(targetTeam.members, target.memberId, level) : [];
  const levels = targetTeam && target ? [.../* @__PURE__ */ new Set([...getSelectableTeamLevels(targetTeam.members, target.memberId), level])].filter((value) => value > 0).sort((a, b) => a - b) : [];
  const invalidOrganization = !!target && (level < 1 || (level === 1 ? !!target.reportsTo : !managers.some((member) => member.memberId === target.reportsTo)));
  const missingModelSelection = draft.modules.model.mode === "override" && (!draft.modules.model.provider || !draft.modules.model.model);
  const modulesForSave = { ...draft.modules, responsibilities: {
    ...draft.modules.responsibilities,
    duties: draft.modules.responsibilities.duties.filter((value) => value.trim()),
    boundaries: draft.modules.responsibilities.boundaries.filter((value) => value.trim())
  } };
  let settingsReady = false;
  try {
    validateModules(modulesForSave, true);
    settingsReady = true;
  } catch {
  }
  const settingsRoot = {
    id: draft.templateId,
    name: draft.name.trim(),
    description: draft.description,
    modules: modulesForSave,
    status: settingsReady ? "ready" : "draft",
    version: draft.baseVersion || 1,
    createdAt: record?.createdAt ?? settingsTimestamp.current,
    updatedAt: record?.updatedAt ?? settingsTimestamp.current
  };
  const importSettings = (bundle) => {
    const imported = bundle.data.templates.find((template) => template.id === bundle.root.id);
    if (!imported) throw new Error("\u914D\u7F6E\u6587\u4EF6\u7F3A\u5C11\u81EA\u7531\u804C\u4E1A\u4EBA\u8BBE\u7F6E\u3002");
    change({ name: imported.name, description: imported.description, modules: structuredClone(imported.modules), settingsBundle: bundle });
  };
  const roleGenerationUnavailable = !draft.name.trim() ? t("\u8BF7\u5148\u586B\u5199\u5458\u5DE5\u540D\u79F0") : missingModelSelection ? t("\u8BF7\u5148\u5728\u6A21\u578B\u914D\u7F6E\u4E2D\u9009\u62E9\u5C97\u4F4D\u6A21\u578B") : !client.generateEmployeeRole ? t("\u5F53\u524D\u73AF\u5883\u6682\u4E0D\u652F\u6301 AI \u667A\u586B") : "";
  const generateRole = async () => {
    const initial = roleContext.current;
    const model = initial.draft.modules.model;
    if (initial.busy || initial.unavailable || roleRequest.current) return;
    if (!initial.draft.name.trim() || model.mode === "override" && (!model.provider || !model.model) || !initial.client.generateEmployeeRole) return;
    const request2 = { controller: new AbortController(), cacheKey: initial.cacheKey, fingerprint: roleDraftFingerprint(initial.draft) };
    roleRequest.current = request2;
    setRoleGenerating(true);
    setRoleError(void 0);
    const isCurrent = () => {
      const current2 = roleContext.current;
      return mounted.current && roleRequest.current === request2 && !request2.controller.signal.aborted && current2.cacheKey === request2.cacheKey && current2.client === initial.client && !current2.busy && !current2.unavailable && roleDraftFingerprint(current2.draft) === request2.fingerprint;
    };
    try {
      const result = await initial.client.generateEmployeeRole({ name: initial.draft.name.trim(), model: structuredClone(model) }, request2.controller.signal);
      if (!isCurrent()) return;
      const current2 = roleContext.current.draft;
      const next = { ...current2, modules: { ...current2.modules, responsibilities: structuredClone(result.responsibilities) } };
      roleContext.current.draft = next;
      setDraft(next);
      setDirty(true);
    } catch (error) {
      if (isCurrent()) setRoleError(error instanceof Error ? error.message : "AI \u667A\u586B\u5931\u8D25\uFF0C\u8BF7\u91CD\u8BD5\u3002");
    } finally {
      if (roleRequest.current === request2) {
        roleRequest.current = void 0;
        if (mounted.current) setRoleGenerating(false);
      }
    }
  };
  const setLevel = (nextLevel) => {
    if (!targetTeam || !target) return;
    const keepManager = getEligibleTeamManagers(targetTeam.members, target.memberId, nextLevel).some((member) => member.memberId === target.reportsTo);
    change({ teamLevel: nextLevel, membership: { ...draft.membership, target: { ...target, reportsTo: keepManager ? target.reportsTo : void 0 } } });
  };
  const setTeam = (nextTeamId) => {
    const team = teams.find((team2) => team2.id === nextTeamId);
    const source = draft.membership?.source;
    const original = team?.members.find((member) => member.memberId === source?.memberId && team.id === source?.teamId);
    change({ teamLevel: team ? original ? getTeamMemberLevel(team.members, original.memberId) : 1 : 0, membership: {
      ...source ? { source } : {},
      ...team ? { target: { teamId: team.id, memberId: original?.memberId ?? newMemberId.current, teamVersion: team.version, ...original?.reportsTo ? { reportsTo: original.reportsTo } : {} } } : {}
    } });
  };
  const save = async () => {
    if (editorBusy || unavailable) return;
    cancelRoleGeneration();
    setSettingsError(void 0);
    try {
      if (draft.settingsBundle && !settingsState) throw new Error("\u914D\u7F6E\u4F9D\u8D56\u5C1A\u672A\u8F7D\u5165\uFF0C\u8BF7\u7A0D\u540E\u91CD\u8BD5\u3002");
      const settingsBundle = draft.settingsBundle && settingsState ? settingsBundleForSave(settingsState, "employee", settingsRoot, draft.settingsBundle) : void 0;
      if (await onSave({ ...draft, name: draft.name.trim(), modules: modulesForSave, ...settingsBundle ? { settingsBundle } : {} })) {
        removeUiDraft(cacheKey);
        setDirty(false);
      }
    } catch (error) {
      setSettingsError(error instanceof Error ? error.message : "\u4FDD\u5B58\u914D\u7F6E\u5931\u8D25\uFF0C\u8BF7\u91CD\u8BD5\u3002");
    }
  };
  return /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)("main", { className: "wf-editor wf-employee-editor", children: [
    unavailable && /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("div", { className: "wf-banner wf-banner-error", role: "alert", children: t("\u5458\u5DE5\u6216\u56E2\u961F\u5173\u7CFB\u5DF2\u88AB\u79FB\u9664\uFF0C\u5F53\u524D\u8349\u7A3F\u5DF2\u4FDD\u7559\u3002\u8BF7\u91CD\u65B0\u9009\u62E9\u5458\u5DE5\u3002") }),
    settingsError && /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("div", { className: "wf-error-box wf-employee-settings-error", role: "alert", children: errorMessage(settingsError) }),
    /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)("fieldset", { className: "wf-employee-fields", disabled: editorBusy || unavailable, children: [
      /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)("div", { className: "wf-editor-hero", children: [
        /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)("div", { className: "wf-title-row wf-employee-title-row", children: [
          /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("div", { className: "wf-employee-identity", children: /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("h2", { "aria-label": draft.name || t("\u6DFB\u52A0\u5458\u5DE5"), children: /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("input", { className: "wf-employee-name", "aria-label": t("\u5458\u5DE5\u540D\u79F0"), value: draft.name, onChange: (event) => change({ name: event.target.value }), placeholder: t("\u8F93\u5165\u5458\u5DE5\u540D\u79F0") }) }) }),
          isProject && /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("button", { type: "button", className: `wf-pill ${draft.active ? "wf-pill-green" : ""}`, "aria-label": t("\u542F\u7528\u9879\u76EE\u5458\u5DE5"), "aria-pressed": draft.active, onClick: () => change({ active: !draft.active }), children: draft.active ? t("\u5DF2\u542F\u7528") : t("\u5DF2\u505C\u7528") }),
          /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)("div", { className: "wf-employee-actions", children: [
            /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("span", { className: "wf-employee-save-state", "aria-live": "polite", children: missingModelSelection ? t("\u8BF7\u9009\u62E9\u5C97\u4F4D\u6A21\u578B") : dirty ? restored.current ? t("\u5DF2\u6062\u590D\u8349\u7A3F \xB7 \u672A\u4FDD\u5B58") : t("\u672A\u4FDD\u5B58") : "" }),
            (onArchive || !isProject && standalone) && /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)("button", { type: "button", className: "wf-button wf-danger-text", "aria-label": t("\u79FB\u9664\u81EA\u7531\u804C\u4E1A\u4EBA"), disabled: editorBusy || unavailable || !onArchive, title: t("\u4ECE\u81EA\u7531\u804C\u4E1A\u4EBA\u5E93\u79FB\u9664\uFF0C\u4FDD\u7559\u914D\u7F6E\u8BB0\u5F55\u548C\u5DF2\u6709\u9879\u76EE\u5B9E\u4F8B"), onClick: () => {
              if (onArchive) void onArchive().then((archived) => {
                if (archived) removeUiDraft(cacheKey);
              });
            }, children: [
              /* @__PURE__ */ (0, import_jsx_runtime16.jsx)(Icon, { name: "trash", size: 14 }),
              t("\u79FB\u9664")
            ] }),
            !isProject && standalone && settingsState && /* @__PURE__ */ (0, import_jsx_runtime16.jsx)(ObjectSettingsTransfer, { state: settingsState, kind: "employee", root: settingsRoot, stagedBundle: draft.settingsBundle, disabled: busy || unavailable, onImport: importSettings, onBusyChange: setSettingsBusy }),
            /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)("button", { type: "button", className: "wf-button wf-primary", "aria-label": t("\u4FDD\u5B58\u914D\u7F6E"), disabled: editorBusy || unavailable || targetMissing || invalidOrganization || missingModelSelection || !draft.name.trim() || !dirty && !!record, onClick: () => void save(), children: [
              /* @__PURE__ */ (0, import_jsx_runtime16.jsx)(Icon, { name: "check", size: 16 }),
              busy ? t("\u4FDD\u5B58\u4E2D\u2026") : t("\u4FDD\u5B58")
            ] })
          ] })
        ] }),
        !standalone && /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("div", { className: `wf-basic-fields${isProject ? " wf-employee-reporting" : " wf-employee-summary"}`, children: isProject ? /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)(SelectField, { label: t("\u6C47\u62A5\u5BF9\u8C61"), value: draft.managerId, onChange: (managerId) => change({ managerId }), children: [
          /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("option", { value: "", children: t("\u771F\u4EBA\u9879\u76EE\u8D1F\u8D23\u4EBA") }),
          employees.filter((employee) => employee.id !== record?.id).map((employee) => /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("option", { value: employee.id, children: employee.name }, employee.id))
        ] }) : !standalone && /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)(import_jsx_runtime16.Fragment, { children: [
          /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)(SelectField, { label: t("\u6240\u5C5E\u56E2\u961F"), value: target?.teamId ?? "", onChange: setTeam, children: [
            /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("option", { value: "", children: t("\u672A\u5206\u56E2") }),
            targetMissing && /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("option", { value: target.teamId, disabled: true, children: t("\u56E2\u961F\u5DF2\u5220\u9664") }),
            teams.map((team) => /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("option", { value: team.id, children: team.name }, team.id))
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime16.jsx)(Field, { label: t("\u6240\u5C5E\u5C42\u7EA7"), children: /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)("select", { disabled: !targetTeam, value: level || "", onChange: (event) => setLevel(Number(event.target.value)), children: [
            !targetTeam && /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("option", { value: "", children: t("\u672A\u5206\u56E2") }),
            levels.map((value) => /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("option", { value, children: t("\u7B2C {level} \u7EA7", { level: value }) }, value))
          ] }) }),
          /* @__PURE__ */ (0, import_jsx_runtime16.jsx)(Field, { label: t("\u6240\u5C5E\u4E0A\u7EA7"), children: /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)("select", { disabled: !targetTeam || level === 1 || !managers.length, value: managers.some((member) => member.memberId === target?.reportsTo) ? target.reportsTo : "", onChange: (event) => {
            if (target) change({ membership: { ...draft.membership, target: { ...target, reportsTo: event.target.value || void 0 } } });
          }, children: [
            /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("option", { value: "", disabled: level > 1, children: !targetTeam ? t("\u672A\u5206\u56E2") : level === 1 ? t("\u65E0\uFF08\u9876\u5C42\u5458\u5DE5\uFF09") : managers.length ? t("\u8BF7\u9009\u62E9\u7B2C {level} \u7EA7\u5458\u5DE5", { level: level - 1 }) : t("\u6682\u65E0\u7B2C {level} \u7EA7\u5458\u5DE5", { level: level - 1 }) }),
            managers.map((member) => /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("option", { value: member.memberId, children: member.name || templates.find((template) => template.id === member.templateId)?.name || t("\u672A\u914D\u7F6E\u5458\u5DE5") }, member.memberId))
          ] }) })
        ] }) })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("div", { className: "wf-module-tabs", role: "tablist", "aria-label": t("\u5458\u5DE5\u914D\u7F6E\u6A21\u5757"), children: MODULES.map((module2, index) => /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)("button", { id: `wf-tab-${module2.key}`, role: "tab", "aria-selected": tab === module2.key, "aria-controls": "wf-module-content", tabIndex: tab === module2.key ? 0 : -1, className: tab === module2.key ? "is-active" : "", onClick: () => setTab(module2.key), onKeyDown: (event) => {
        if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
          event.preventDefault();
          const next = MODULES[(index + (event.key === "ArrowRight" ? 1 : MODULES.length - 1)) % MODULES.length];
          setTab(next.key);
          document.getElementById(`wf-tab-${next.key}`)?.focus();
        }
      }, children: [
        /* @__PURE__ */ (0, import_jsx_runtime16.jsx)(Icon, { name: module2.icon, size: 15 }),
        /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("span", { children: t(module2.label) }),
        /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("span", { className: `wf-tab-dot ${moduleReady(module2.key, draft.modules) ? "is-done" : ""}` })
      ] }, module2.key)) }),
      /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("div", { className: "wf-module-content", "data-module": tab, id: "wf-module-content", role: "tabpanel", "aria-labelledby": `wf-tab-${tab}`, children: /* @__PURE__ */ (0, import_jsx_runtime16.jsx)(ModuleEditor, { projectId: projectRecord?.projectId, client, activeModule: tab, modules: draft.modules, onChange: (modules2) => change({ modules: modules2 }), employeeVersion: draft.baseVersion, onSourceRemoved: sourceRemoved, responsibilitiesAction: /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)("div", { className: "wf-role-autofill-actions", children: [
        roleError && /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("span", { className: "wf-role-autofill-error", role: "alert", title: errorMessage(roleError), children: errorMessage(roleError) }),
        /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("button", { type: "button", className: "wf-button wf-role-autofill", "aria-label": t("AI\u667A\u586B"), "aria-busy": roleGenerating || void 0, disabled: editorBusy || unavailable || roleGenerating || !!roleGenerationUnavailable, title: roleGenerationUnavailable || t("\u6839\u636E\u5458\u5DE5\u540D\u79F0\uFF0C\u4F7F\u7528\u5F53\u524D\u6A21\u578B\u586B\u5199\u5C97\u4F4D\u5185\u5BB9"), onClick: () => void generateRole(), children: roleGenerating ? t("\u586B\u5145\u4E2D\u2026") : t("AI\u667A\u586B") })
      ] }), knowledgeTarget: record ? { scope: isProject ? "project" : "template", employeeId: record.id, ...projectRecord ? { projectId: projectRecord.projectId, ...projectRecord.teamInstanceId ? { teamId: projectRecord.teamInstanceId } : {} } : teamId ? { teamId } : {}, library: "employee" } : void 0 }) })
    ] })
  ] });
}

// src/ui/WorkforcePanel.tsx
var import_jsx_runtime17 = require("react/jsx-runtime");
var import_react16 = require("react");
function WorkforcePanel({ client, initialSnapshot, showHeader = true, templateSection, onDirtyChange, onStateChange }) {
  const { t, errorMessage } = useI18n();
  const navigationKey = `panel-selection:library:${templateSection}:main`;
  const [state, setState] = (0, import_react15.useState)(initialSnapshot ?? null);
  const [selection, setSelection] = (0, import_react15.useState)(() => {
    const saved = readUiDraft(navigationKey);
    if (templateSection === "teams" && saved?.kind === "template") return saved.teamId ? { kind: "team", id: saved.teamId } : null;
    return saved && ["team", "template", "new-template", "new-team"].includes(saved.kind) ? saved : null;
  });
  const [error, setError] = (0, import_react15.useState)("");
  const [notice, setNotice] = (0, import_react15.useState)("");
  const [busy, setBusy] = (0, import_react15.useState)(false);
  const [loading, setLoading] = (0, import_react15.useState)(!initialSnapshot);
  const [query, setQuery] = (0, import_react15.useState)("");
  const [hasUnsaved, setHasUnsaved] = (0, import_react15.useState)(false);
  const mounted = (0, import_react15.useRef)(true);
  (0, import_react15.useEffect)(() => {
    onDirtyChange?.(hasUnsaved);
  }, [hasUnsaved, onDirtyChange]);
  (0, import_react15.useEffect)(() => {
    if (state) onStateChange?.(state);
  }, [state, onStateChange]);
  (0, import_react15.useEffect)(() => {
    if (selection) writeUiDraft(navigationKey, selection);
  }, [navigationKey, selection]);
  const reload = (0, import_react15.useCallback)(async () => {
    const next = await client.snapshot();
    if (mounted.current) setState((current2) => current2 && current2.revision > next.revision ? current2 : next);
    return next;
  }, [client]);
  const sharedFirstRead = (0, import_react15.useRef)(initialSnapshot ? client : void 0);
  (0, import_react15.useEffect)(() => {
    mounted.current = true;
    if (sharedFirstRead.current !== client) {
      setLoading(true);
      void reload().catch((e) => {
        if (mounted.current) setError(e instanceof Error ? e.message : String(e));
      }).finally(() => {
        if (mounted.current) setLoading(false);
      });
    }
    return () => {
      mounted.current = false;
    };
  }, [client, reload]);
  (0, import_react15.useEffect)(() => {
    if (!state || selection) return;
    setSelection(templateSection === "teams" && state.teams[0] ? { kind: "team", id: state.teams[0].id } : templateSection === "horses" && state.templates.find((t2) => t2.status !== "archived") ? { kind: "template", id: state.templates.find((t2) => t2.status !== "archived").id } : templateSection === "teams" ? { kind: "new-team" } : { kind: "new-template" });
  }, [state, selection, templateSection]);
  (0, import_react15.useEffect)(() => {
    if (!notice) return;
    const timer = window.setTimeout(() => setNotice(""), 5e3);
    return () => window.clearTimeout(timer);
  }, [notice]);
  const navigate = (next) => {
    if (busy) return false;
    if (next.kind === "template" && selection?.kind === "template" && next.id === selection.id && next.teamId === selection.teamId && next.memberId === selection.memberId) return true;
    if (next.kind === "team" && selection?.kind === next.kind && next.id === selection.id) return true;
    if (next.kind === "new-team" && selection?.kind === "new-team") return true;
    if (hasUnsaved && !window.confirm(t("\u5F53\u524D\u914D\u7F6E\u5C1A\u672A\u4FDD\u5B58\uFF0C\u786E\u5B9A\u653E\u5F03\u4FEE\u6539\uFF1F"))) return false;
    if (hasUnsaved) discardActiveUiDraft();
    setHasUnsaved(false);
    setError("");
    setSelection(next);
    return true;
  };
  const perform = async (operation, message2) => {
    if (busy) return false;
    setBusy(true);
    setError("");
    try {
      let result;
      try {
        result = await operation();
      } catch (e) {
        setError(e instanceof Error ? e.message : String(e));
        try {
          await reload();
        } catch {
        }
        return false;
      }
      const committedState = result && typeof result === "object" && "state" in result ? result.state : void 0;
      if (committedState?.schemaVersion === 1 && Array.isArray(committedState.employees)) setState((current2) => current2 && current2.revision > committedState.revision ? current2 : committedState);
      else {
        try {
          await reload();
        } catch (e) {
          setError({ completed: true, cause: e });
        }
      }
      setNotice(message2);
      return true;
    } finally {
      setBusy(false);
    }
  };
  const templates = state?.templates.filter((t2) => t2.status !== "archived") ?? [];
  const filtered = templates.filter((t2) => `${t2.name} ${t2.description}`.toLowerCase().includes(query.toLowerCase()));
  const employeeOrder = useLibraryReorder(filtered.map((row) => row.id), busy, async (ids) => {
    if (!state) return false;
    return perform(() => client.reorderLibrary({ kind: "employee", orderedIds: mergeVisibleOrder(templates.map((row) => row.id), ids) }, { expectedRevision: state.revision }), "\u4EBA\u5458\u987A\u5E8F\u5DF2\u4FDD\u5B58");
  });
  const activeTemplate = selection?.kind === "template" ? state?.templates.find((t2) => t2.id === selection.id) : void 0;
  const selectedTeamId = selection?.kind === "team" ? selection.id : selection?.kind === "template" || selection?.kind === "new-template" ? selection.teamId : void 0;
  const activeTeam = state?.teams.find((team) => team.id === selectedTeamId);
  const activeMember = selection?.kind === "template" && selection.memberId ? activeTeam?.members.find((member) => member.memberId === selection.memberId && member.templateId === selection.id) : void 0;
  const editorUnavailable = selection?.kind === "template" && (!activeTemplate || !!selection.memberId && !activeMember);
  const selectTeamEntry = (teamId) => navigate({ kind: "team", id: teamId });
  const addEmployee = (teamId) => navigate({ kind: "new-template", teamId, draftId: crypto.randomUUID() });
  const showEditor = selection?.kind === "template" || selection?.kind === "new-template";
  const archiveSelectedTemplate = async () => {
    if (busy || templateSection !== "horses" || !activeTemplate || activeTemplate.status === "archived") return false;
    if (!window.confirm(t("\u79FB\u9664\u540E\u5C06\u4ECE\u81EA\u7531\u804C\u4E1A\u4EBA\u5E93\u9690\u85CF\uFF0C\u914D\u7F6E\u8BB0\u5F55\u548C\u5DF2\u521B\u5EFA\u7684\u9879\u76EE\u5B9E\u4F8B\u4F1A\u4FDD\u7559\u3002\u786E\u5B9A\u79FB\u9664\uFF1F") + (hasUnsaved ? t("\n\u5F53\u524D\u672A\u4FDD\u5B58\u4FEE\u6539\u4E0D\u4F1A\u4FDD\u5B58\u3002") : ""))) return false;
    const archived = await perform(() => client.archiveTemplate(activeTemplate.id, { expectedVersion: activeTemplate.version }), "\u5DF2\u4ECE\u81EA\u7531\u804C\u4E1A\u4EBA\u5E93\u79FB\u9664");
    if (archived) {
      setHasUnsaved(false);
      setSelection(null);
    }
    return archived;
  };
  return /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("div", { className: "wf-root", children: /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("div", { className: "wf-panel", role: "region", "aria-label": t("\u5458\u5DE5\u4E0E\u56E2\u961F\u6A21\u677F"), children: [
    showHeader && /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("header", { className: "wf-header", children: [
      /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("div", { className: "wf-header-title", children: /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("h1", { children: templateSection === "teams" ? t("\u56E2\u961F") : t("\u81EA\u7531\u804C\u4E1A\u4EBA\u5E93") }) }),
      /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("div", { className: "wf-header-actions", children: /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("button", { className: "wf-icon-button", title: t("\u5237\u65B0"), "aria-label": t("\u5237\u65B0\u6570\u636E"), disabled: busy || loading, onClick: () => void reload().catch((e) => setError(e instanceof Error ? e.message : String(e))), children: /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(Icon, { name: "refresh", size: 17 }) }) })
    ] }),
    error && /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("div", { className: "wf-banner wf-banner-error", role: "alert", children: [
      /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("span", { children: typeof error === "string" ? errorMessage(error) : t("\u64CD\u4F5C\u5DF2\u5B8C\u6210\uFF0C\u4F46\u5237\u65B0\u5931\u8D25\u3002\u8BF7\u5237\u65B0\u6570\u636E\u67E5\u770B\u7ED3\u679C\uFF1A{error}", { error: errorMessage(error.cause) }) }),
      /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("button", { className: "wf-icon-button", "aria-label": t("\u5173\u95ED\u9519\u8BEF\u63D0\u793A"), onClick: () => setError(""), children: /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(Icon, { name: "close", size: 15 }) })
    ] }),
    notice && /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("div", { className: "wf-toast", role: "status", children: [
      /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(Icon, { name: "check", size: 16 }),
      t(notice)
    ] }),
    loading ? /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("div", { className: "wf-loading", children: [
      /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("span", { className: "wf-spinner" }),
      t("\u52A0\u8F7D\u6570\u5B57\u5458\u5DE5\u914D\u7F6E\u2026")
    ] }) : !state ? /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("div", { className: "wf-loading", children: [
      /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("p", { children: t("\u65E0\u6CD5\u8BFB\u53D6\u5458\u5DE5\u914D\u7F6E\u3002") }),
      /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("button", { className: "wf-button", onClick: () => {
        setLoading(true);
        void reload().catch((e) => setError(e instanceof Error ? e.message : String(e))).finally(() => setLoading(false));
      }, children: t("\u91CD\u65B0\u52A0\u8F7D") })
    ] }) : /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("div", { className: "wf-body", children: [
      /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("aside", { "aria-busy": busy || void 0, className: "wf-sidebar", children: [
        /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("span", { className: "wf-library-order-status", role: "status", children: employeeOrder.announcement }),
        /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("div", { className: "wf-search", children: [
          /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(Icon, { name: "search", size: 15 }),
          /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("input", { "aria-label": t("\u641C\u7D22\u5458\u5DE5"), value: query, onChange: (e) => setQuery(e.target.value), placeholder: t("\u641C\u7D22\u6A21\u677F") })
        ] }),
        templateSection === "horses" ? /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)(import_jsx_runtime17.Fragment, { children: [
          /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("div", { className: "wf-sidebar-heading", children: [
            /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("span", { children: t("\u81EA\u7531\u804C\u4E1A\u4EBA\u5E93") }),
            /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("span", { children: templates.length })
          ] }),
          filtered.map((template) => /* @__PURE__ */ (0, import_react16.createElement)("button", { ...employeeOrder.rowProps(template.id), className: `wf-team-nav-member wf-employee-nav-item ${activeTemplate?.id === template.id ? "is-active" : ""}${employeeOrder.rowProps(template.id).className}`, title: template.name, key: template.id, onClick: () => navigate({ kind: "template", id: template.id }) }, /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(Icon, { name: "person", size: 14 }), /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("span", { children: template.name }))),
          !filtered.length && /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("p", { className: "wf-sidebar-empty", children: query ? t("\u6CA1\u6709\u5339\u914D\u7684\u81EA\u7531\u804C\u4E1A\u4EBA") : t("\u5C1A\u65E0\u81EA\u7531\u804C\u4E1A\u4EBA\uFF0C\u521B\u5EFA\u7B2C\u4E00\u4E2A\u5C97\u4F4D\u3002") }),
          /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("button", { className: "wf-sidebar-add", disabled: busy, onClick: () => addEmployee(), children: [
            /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(Icon, { name: "plus", size: 15 }),
            t("\u65B0\u5EFA\u81EA\u7531\u804C\u4E1A\u4EBA")
          ] })
        ] }) : /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)(import_jsx_runtime17.Fragment, { children: [
          /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("div", { className: "wf-sidebar-heading", children: [
            /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("span", { children: t("\u56E2\u961F\u6A21\u677F") }),
            /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("button", { className: "wf-icon-button", "aria-label": t("\u65B0\u5EFA\u7A7A\u767D\u56E2\u961F\u6A21\u677F"), onClick: () => navigate({ kind: "new-team" }), children: /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(Icon, { name: "plus", size: 14 }) })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(TeamSidebar, { reorderDisabled: busy, onReorder: (ids) => perform(() => client.reorderLibrary({ kind: "team", orderedIds: ids }, { expectedRevision: state.revision }), "\u56E2\u961F\u987A\u5E8F\u5DF2\u4FDD\u5B58"), teams: state.teams, templates: state.templates, query, activeTeamId: activeTeam?.id, onSelect: selectTeamEntry })
        ] })
      ] }),
      showEditor && /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(
        EmployeeEditor,
        {
          client,
          record: activeTemplate,
          isProject: false,
          standalone: templateSection === "horses",
          templates,
          employees: [],
          teams: state.teams,
          draftKey: selection?.kind === "new-template" ? selection.draftId : void 0,
          teamId: selection?.kind === "template" || selection?.kind === "new-template" ? selection.teamId : void 0,
          memberId: selection?.kind === "template" ? selection.memberId : void 0,
          settingsState: state,
          busy,
          unavailable: editorUnavailable,
          onDirty: setHasUnsaved,
          onArchive: templateSection === "horses" && activeTemplate && activeTemplate.status !== "archived" ? archiveSelectedTemplate : void 0,
          onSave: async (input) => {
            if (editorUnavailable) {
              setError("\u5458\u5DE5\u6216\u56E2\u961F\u5173\u7CFB\u5DF2\u88AB\u79FB\u9664\uFF0C\u8BF7\u91CD\u65B0\u9009\u62E9\u3002");
              return false;
            }
            let status = "draft";
            try {
              validateModules(input.modules, true);
              status = "ready";
            } catch {
            }
            const ok = await perform(() => input.settingsBundle ? client.saveSettingsBundle(input.settingsBundle, activeTemplate ? { expectedVersion: input.baseVersion } : void 0) : client.saveEmployeeConfiguration({
              template: { id: input.templateId, name: input.name, description: input.description, modules: input.modules, status },
              membership: input.membership
            }, activeTemplate ? { expectedVersion: input.baseVersion } : void 0), "\u5458\u5DE5\u914D\u7F6E\u5DF2\u4FDD\u5B58");
            if (ok) {
              setHasUnsaved(false);
              const target = input.membership?.target;
              setSelection(templateSection === "teams" && target ? { kind: "team", id: target.teamId } : { kind: "template", id: input.templateId, ...target ? { teamId: target.teamId, memberId: target.memberId } : {} });
            }
            return ok;
          }
        },
        selection?.kind === "new-template" ? `new:${selection.draftId ?? selection.teamId ?? ""}` : selection?.kind === "template" ? `${selection.id}:${selection.teamId ?? ""}:${selection.memberId ?? ""}` : void 0
      ),
      (selection?.kind === "team" || selection?.kind === "new-team") && /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(TeamEditor, { team: activeTeam, unavailable: selection.kind === "team" && !activeTeam, templates: state.templates, settingsState: state, busy, onDirty: setHasUnsaved, onSelectMember: () => {
      }, onAddEmployee: () => addEmployee(activeTeam?.id), onSave: async (name, description, members, baseVersion, workflows2, knowledgeEnabled, settingsBundle) => {
        if (selection.kind === "team" && !activeTeam) {
          setError("\u6B64\u56E2\u961F\u5DF2\u88AB\u79FB\u9664\uFF0C\u8BF7\u9009\u62E9\u5176\u4ED6\u56E2\u961F\u3002");
          return false;
        }
        const id = activeTeam?.id ?? settingsBundle?.root.id ?? `team-${crypto.randomUUID()}`;
        const ok = await perform(() => settingsBundle ? client.saveSettingsBundle(settingsBundle, activeTeam ? { expectedVersion: baseVersion } : void 0) : client.saveTeam({ id, name, description, members, workflows: workflows2, knowledgeEnabled }, activeTeam ? { expectedVersion: baseVersion } : void 0), "\u56E2\u961F\u6A21\u677F\u5DF2\u4FDD\u5B58");
        if (ok) {
          setHasUnsaved(false);
          setSelection({ kind: "team", id });
        }
        return ok;
      }, onDelete: activeTeam ? async () => {
        const ok = await perform(() => client.deleteTeam(activeTeam.id, { expectedVersion: activeTeam.version }), "\u56E2\u961F\u6A21\u677F\u5DF2\u79FB\u9664");
        if (ok) {
          removeUiDraft(`team-draft:${activeTeam.id}`);
          setHasUnsaved(false);
          setSelection(null);
        }
      } : void 0 }, selection.kind === "team" ? selection.id : "new-team")
    ] })
  ] }) });
}

// src/ui/WorkforceWorkspace.tsx
var import_react22 = require("react");

// src/ui/GettingStarted.tsx
var import_react17 = require("react");
var import_jsx_runtime18 = require("react/jsx-runtime");
function showOnFirstVisit(state) {
  return state.employees.length === 0 && state.runs.length === 0;
}
function GettingStarted({ state, initiallyOpen }) {
  const { t, locale } = useI18n();
  const id = (0, import_react17.useId)();
  const trigger = (0, import_react17.useRef)(null);
  const [open, setOpen] = (0, import_react17.useState)(initiallyOpen);
  const [project, setProject] = (0, import_react17.useState)(false);
  const person = state.templates.find((row) => row.status === "ready");
  const workflow = state.workflowTemplates?.find((row) => row.steps.length > 0);
  const title = project ? workflow?.name : person?.name;
  const instruction = project ? workflow ? t("\u5728\u9879\u76EE\u5BF9\u8BDD\u7684\u8F93\u5165\u6846\u65C1\u6253\u5F00\u5DE5\u4F5C\u6D41\uFF0C\u9009\u62E9\u201C{name}\u201D\uFF0C\u518D\u53D1\u9001\u4EFB\u52A1\u3002", { name: workflow.name }) : t("\u5728\u4E0B\u65B9\u7684\u5DE5\u4F5C\u6D41\u5E93\u4E2D\u521B\u5EFA\u4E00\u6761\u5DE5\u4F5C\u6D41\uFF0C\u518D\u5230\u9879\u76EE\u5BF9\u8BDD\u91CC\u9009\u62E9\u5B83\u3002") : person ? t("\u6253\u5F00 Chat \u5BF9\u8BDD\uFF0C\u8F93\u5165 @ \u5E76\u4ECE\u5217\u8868\u9009\u62E9\u201C{name}\u201D\uFF0C\u518D\u8F93\u5165\u95EE\u9898\u3002", { name: person.name }) : t("\u5728\u4E0B\u65B9\u7684\u81EA\u7531\u804C\u4E1A\u4EBA\u5E93\u4E2D\u521B\u5EFA\u5E76\u542F\u7528\u4E00\u4E2A\u5C97\u4F4D\uFF0C\u518D\u56DE\u5230 Chat \u8F93\u5165 @ \u9009\u62E9\u5B83\u3002");
  const example = project ? t("\u8BF7\u4E3A\u4E00\u4E2A\u5F85\u529E\u6E05\u5355\u5E94\u7528\u5217\u51FA\u4E09\u6761\u53EF\u9A8C\u6536\u7684\u9700\u6C42\uFF0C\u5148\u4E0D\u4FEE\u6539\u6587\u4EF6\u3002") : t("\u5E2E\u6211\u628A\u4E00\u6B21\u4EA7\u54C1\u53D1\u5E03\u62C6\u6210\u4E09\u4E2A\u6B65\u9AA4\uFF0C\u6BCF\u6B65\u7ED9\u51FA\u4E00\u4E2A\u68C0\u67E5\u70B9\u3002");
  const close = () => {
    setOpen(false);
    trigger.current?.focus();
  };
  return /* @__PURE__ */ (0, import_jsx_runtime18.jsxs)("div", { className: "wf-intro", onKeyDown: (event) => {
    if (open && event.key === "Escape") {
      event.preventDefault();
      event.stopPropagation();
      close();
    }
  }, children: [
    /* @__PURE__ */ (0, import_jsx_runtime18.jsxs)("header", { className: "wf-graph-header", children: [
      /* @__PURE__ */ (0, import_jsx_runtime18.jsx)("div", { className: "wf-graph-brand", children: /* @__PURE__ */ (0, import_jsx_runtime18.jsx)("h1", { children: "graph_horses" }) }),
      /* @__PURE__ */ (0, import_jsx_runtime18.jsxs)(
        "button",
        {
          type: "button",
          className: "wf-intro-trigger",
          ref: trigger,
          "aria-expanded": open,
          "aria-controls": id,
          onClick: () => setOpen((value) => !value),
          children: [
            t("\u5FEB\u901F\u4E0A\u624B"),
            /* @__PURE__ */ (0, import_jsx_runtime18.jsx)(Icon, { name: "chevron", size: 14 })
          ]
        }
      )
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime18.jsxs)("section", { id, className: "wf-intro-guide", "aria-label": t("\u5FEB\u901F\u4E0A\u624B"), hidden: !open, children: [
      /* @__PURE__ */ (0, import_jsx_runtime18.jsxs)("div", { role: "group", "aria-label": t("\u9009\u62E9\u4F7F\u7528\u65B9\u5F0F"), className: "wf-intro-modes", children: [
        /* @__PURE__ */ (0, import_jsx_runtime18.jsxs)("button", { type: "button", "aria-pressed": !project, onClick: () => setProject(false), children: [
          /* @__PURE__ */ (0, import_jsx_runtime18.jsx)(Icon, { name: "person", size: 15 }),
          t("\u5728 Chat \u8C03\u7528\u5458\u5DE5")
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime18.jsxs)("button", { type: "button", "aria-pressed": project, onClick: () => setProject(true), children: [
          /* @__PURE__ */ (0, import_jsx_runtime18.jsx)(Icon, { name: "network", size: 15 }),
          t("\u5728\u9879\u76EE\u4E2D\u7528\u5DE5\u4F5C\u6D41")
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime18.jsx)("p", { children: instruction }),
      title && open && /* @__PURE__ */ (0, import_jsx_runtime18.jsx)(Example, { text: example }, locale + example)
    ] })
  ] });
}
function Example({ text }) {
  const { t } = useI18n();
  const [status, setStatus] = (0, import_react17.useState)("idle");
  const content = (0, import_react17.useRef)(null);
  const copy = async () => {
    setStatus("copying");
    try {
      await navigator.clipboard.writeText(text);
      setStatus("copied");
    } catch {
      setStatus("manual");
      if (content.current) window.getSelection()?.selectAllChildren(content.current);
    }
  };
  return /* @__PURE__ */ (0, import_jsx_runtime18.jsxs)("div", { className: "wf-intro-sample", children: [
    /* @__PURE__ */ (0, import_jsx_runtime18.jsx)("span", { ref: content, children: text }),
    /* @__PURE__ */ (0, import_jsx_runtime18.jsx)("button", { type: "button", "aria-live": "polite", disabled: status === "copying", onClick: () => void copy(), children: status === "copied" ? /* @__PURE__ */ (0, import_jsx_runtime18.jsxs)(import_jsx_runtime18.Fragment, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime18.jsx)(Icon, { name: "check", size: 15 }),
      t("\u5DF2\u590D\u5236")
    ] }) : status === "manual" ? t("\u8BF7\u624B\u52A8\u590D\u5236\u793A\u4F8B") : t("\u590D\u5236\u793A\u4F8B") })
  ] });
}

// src/ui/WorkflowTemplateLibrary.tsx
var import_react20 = require("react");

// src/ui/WorkflowTeamPickerDialog.tsx
var import_react18 = require("react");
var import_jsx_runtime19 = require("react/jsx-runtime");
function WorkflowTeamPickerDialog({ state, adopted, onClose, onSelect }) {
  const { t } = useI18n();
  const dialog = (0, import_react18.useRef)(null);
  const [teamId, setTeamId] = (0, import_react18.useState)(adopted?.sourceTeamId ?? "");
  const team = state.teams.find((item) => item.id === teamId);
  const valid = !!team?.members.length && team.members.length <= 50 && team.members.every((member) => state.templates.some((template) => template.id === member.templateId && template.status !== "archived"));
  (0, import_react18.useEffect)(() => {
    const previous = document.activeElement instanceof HTMLElement ? document.activeElement : void 0;
    const element = dialog.current;
    element?.showModal();
    element?.querySelector("select")?.focus();
    return () => {
      element?.close();
      if (previous?.isConnected) previous.focus();
    };
  }, []);
  const flatten = (nodes) => nodes.flatMap((node) => [
    { id: node.member.memberId, name: node.member.name || state.templates.find((template) => template.id === node.member.templateId)?.name || t("\u672A\u547D\u540D\u6210\u5458"), parent: node.member.reportsTo, level: node.level },
    ...flatten(node.children)
  ]);
  const members = team ? flatten(buildTeamHierarchy(team.members)) : [];
  return /* @__PURE__ */ (0, import_jsx_runtime19.jsxs)("dialog", { ref: dialog, className: "wf-workflow-binding-dialog", "aria-label": t("\u5F15\u5165\u56E2\u961F"), onCancel: (event) => {
    event.preventDefault();
    onClose();
  }, children: [
    /* @__PURE__ */ (0, import_jsx_runtime19.jsxs)("header", { className: "wf-workflow-binding-heading", children: [
      /* @__PURE__ */ (0, import_jsx_runtime19.jsx)("h2", { children: t("\u5F15\u5165\u56E2\u961F") }),
      /* @__PURE__ */ (0, import_jsx_runtime19.jsx)("button", { type: "button", className: "wf-icon-button", "aria-label": t("\u5173\u95ED\u5F15\u5165\u56E2\u961F"), onClick: onClose, children: /* @__PURE__ */ (0, import_jsx_runtime19.jsx)(Icon, { name: "close", size: 18 }) })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime19.jsxs)("form", { onSubmit: (event) => {
      event.preventDefault();
      if (valid && team) onSelect(team);
    }, children: [
      /* @__PURE__ */ (0, import_jsx_runtime19.jsxs)(SelectField, { label: t("\u9009\u62E9\u56E2\u961F"), value: state.teams.some((item) => item.id === teamId) ? teamId : "", onChange: setTeamId, children: [
        /* @__PURE__ */ (0, import_jsx_runtime19.jsx)("option", { value: "", children: t("\u9009\u62E9\u56E2\u961F") }),
        state.teams.map((item) => /* @__PURE__ */ (0, import_jsx_runtime19.jsx)("option", { value: item.id, children: item.name }, item.id))
      ] }),
      team && /* @__PURE__ */ (0, import_jsx_runtime19.jsx)("ul", { className: "wf-workflow-team-roster", "aria-label": t("\u56E2\u961F\u7EC4\u7EC7\u7ED3\u6784"), children: members.map((member) => /* @__PURE__ */ (0, import_jsx_runtime19.jsxs)("li", { style: { paddingLeft: (member.level - 1) * 16 }, children: [
        /* @__PURE__ */ (0, import_jsx_runtime19.jsx)("span", { children: member.name }),
        /* @__PURE__ */ (0, import_jsx_runtime19.jsx)("small", { children: member.parent ? t("\u4E0A\u4E00\u7EA7\uFF1A{name}", { name: members.find((item) => item.id === member.parent)?.name ?? t("\u672A\u914D\u7F6E") }) : t("\u56E2\u961F\u8D1F\u8D23\u4EBA") })
      ] }, member.id)) }),
      team && !valid && /* @__PURE__ */ (0, import_jsx_runtime19.jsx)("p", { className: "wf-error-box", role: "alert", children: t("\u8BF7\u9009\u62E9\u5305\u542B 1\u201350 \u4F4D\u6709\u6548\u6210\u5458\u7684\u56E2\u961F\u3002") }),
      /* @__PURE__ */ (0, import_jsx_runtime19.jsxs)("footer", { className: "wf-workflow-binding-actions", children: [
        /* @__PURE__ */ (0, import_jsx_runtime19.jsx)("button", { type: "button", className: "wf-button", onClick: onClose, children: t("\u53D6\u6D88") }),
        /* @__PURE__ */ (0, import_jsx_runtime19.jsx)("button", { type: "submit", className: "wf-button wf-primary", disabled: !valid, children: t("\u786E\u8BA4\u5F15\u5165") })
      ] })
    ] })
  ] });
}

// src/ui/WorkflowDiagram.tsx
var import_react19 = require("react");

// src/ui/workflow-diagram-layout.ts
function workflowDiagramLayout(steps, availableWidth) {
  const width = Math.max(180, Math.floor(Number.isFinite(availableWidth) ? availableWidth : 720));
  const padding = 16, gap = 44, nodeHeight = 106, trackHeight = 24;
  const returns = steps.flatMap((step, source) => {
    const target = steps.findIndex((candidate) => candidate.id === step.onRejectStepId);
    return target >= 0 && target < source ? [{ source, target }] : [];
  });
  const columns = Math.max(1, Math.min(3, steps.length || 1, Math.floor((width - 104 + gap) / (192 + gap))));
  const rowCount = Math.ceil(steps.length / columns);
  const crossRow = returns.filter((edge) => Math.floor(edge.source / columns) !== Math.floor(edge.target / columns));
  const exteriorBudget = Math.max(24, width - padding * 2 - columns * 120 - (columns - 1) * gap);
  const laneSpacing = crossRow.length ? Math.min(12, (exteriorBudget - 24) / crossRow.length) : 0;
  const exterior = crossRow.length ? 24 + crossRow.length * laneSpacing : 0;
  const nodeWidth = Math.max(80, (width - padding * 2 - exterior - (columns - 1) * gap) / columns);
  const tracks = Array.from({ length: rowCount }, () => []);
  returns.forEach((edge, index) => {
    const sourceRow = Math.floor(edge.source / columns), targetRow = Math.floor(edge.target / columns);
    tracks[sourceRow].push(index);
    if (sourceRow !== targetRow) tracks[targetRow].push(index);
  });
  const rows = [];
  let height = padding;
  for (let row = 0; row < rowCount; row++) {
    rows.push(height);
    height += nodeHeight + 32 + tracks[row].length * trackHeight;
  }
  height += padding;
  const nodes = steps.map((_, index) => {
    const row = Math.floor(index / columns);
    const column = row % 2 ? columns - 1 - index % columns : index % columns;
    return { index, row, x: padding + column * (nodeWidth + gap), y: rows[row], width: nodeWidth, height: nodeHeight };
  });
  const forwardEdges = nodes.slice(1).map((node, index) => {
    const previous = nodes[index];
    return previous.row !== node.row ? `M ${previous.x + nodeWidth / 2} ${previous.y + nodeHeight} V ${node.y}` : previous.x < node.x ? `M ${previous.x + nodeWidth} ${previous.y + nodeHeight / 2} H ${node.x}` : `M ${previous.x} ${previous.y + nodeHeight / 2} H ${node.x + nodeWidth}`;
  });
  const trackY = (row, edge) => rows[row] + nodeHeight + 20 + tracks[row].indexOf(edge) * trackHeight;
  const returnEdges = returns.map((edge, index) => {
    const source = nodes[edge.source], target = nodes[edge.target];
    const start = source.x + nodeWidth * 0.72, end = target.x + nodeWidth * 0.28;
    const departure = trackY(source.row, index), arrival = trackY(target.row, index);
    const lane = width - padding - 8 - crossRow.findIndex((candidate) => candidate === edge) * laneSpacing;
    const path = source.row === target.row ? `M ${start} ${source.y + nodeHeight} V ${departure} H ${end} V ${target.y + nodeHeight}` : `M ${start} ${source.y + nodeHeight} V ${departure} H ${lane} V ${arrival} H ${end} V ${target.y + nodeHeight}`;
    return { ...edge, path, label: { x: source.x + nodeWidth * 0.61, y: departure - 4 } };
  });
  return { width, height: Math.max(80, height), columns, nodeWidth, nodes, forwardEdges, returnEdges };
}

// src/ui/WorkflowDiagram.tsx
var import_jsx_runtime20 = require("react/jsx-runtime");
function WorkflowDiagram({ steps, roles, onSelect }) {
  const { t } = useI18n();
  const region = (0, import_react19.useRef)(null);
  const [width, setWidth] = (0, import_react19.useState)(720);
  const marker = (0, import_react19.useId)().replace(/:/g, "");
  (0, import_react19.useEffect)(() => {
    const element = region.current;
    if (!element) return;
    const observer = new ResizeObserver((entries) => setWidth(entries[0]?.contentRect.width ?? element.clientWidth));
    observer.observe(element);
    return () => observer.disconnect();
  }, []);
  const layout = workflowDiagramLayout(steps, width);
  return /* @__PURE__ */ (0, import_jsx_runtime20.jsxs)("section", { className: "wf-workflow-diagram wf-workflow-map", "aria-label": t("\u5DE5\u4F5C\u6D41\u7A0B\u56FE"), children: [
    /* @__PURE__ */ (0, import_jsx_runtime20.jsx)("h3", { children: t("\u6D41\u7A0B\u56FE") }),
    /* @__PURE__ */ (0, import_jsx_runtime20.jsx)("p", { className: "wf-workflow-map-legend", children: t("\u5B9E\u7EBF\u8868\u793A\u6B65\u9AA4\u987A\u5E8F\uFF0C\u865A\u7EBF\u8868\u793A\u9A8C\u6536\u4E0D\u5408\u683C\u65F6\u9000\u56DE\u3002") }),
    /* @__PURE__ */ (0, import_jsx_runtime20.jsx)("div", { ref: region, className: "wf-workflow-map-viewport", role: "region", "aria-label": t("\u6D41\u7A0B\u56FE\u753B\u5E03"), tabIndex: 0, children: steps.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime20.jsx)("p", { className: "wf-workflow-map-empty", children: t("\u65B0\u5EFA\u5DE5\u4F5C\u6D41\uFF0C\u6309\u987A\u5E8F\u6DFB\u52A0\u6B65\u9AA4\u3002") }) : /* @__PURE__ */ (0, import_jsx_runtime20.jsxs)("div", { className: "wf-workflow-map-canvas", style: { width: layout.width, height: layout.height }, children: [
      /* @__PURE__ */ (0, import_jsx_runtime20.jsxs)("svg", { width: layout.width, height: layout.height, "aria-hidden": "true", children: [
        /* @__PURE__ */ (0, import_jsx_runtime20.jsxs)("defs", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime20.jsx)("marker", { id: marker, viewBox: "0 0 8 8", refX: "7", refY: "4", markerWidth: "7", markerHeight: "7", orient: "auto", children: /* @__PURE__ */ (0, import_jsx_runtime20.jsx)("path", { d: "M 0 0 L 8 4 L 0 8 z" }) }),
          /* @__PURE__ */ (0, import_jsx_runtime20.jsx)("marker", { id: `${marker}-return`, viewBox: "0 0 8 8", refX: "7", refY: "4", markerWidth: "7", markerHeight: "7", orient: "auto", children: /* @__PURE__ */ (0, import_jsx_runtime20.jsx)("path", { d: "M 0 0 L 8 4 L 0 8 z", className: "wf-workflow-map-return-marker" }) })
        ] }),
        layout.forwardEdges.map((path, index) => /* @__PURE__ */ (0, import_jsx_runtime20.jsx)("path", { className: "wf-workflow-map-edge", d: path, markerEnd: `url(#${marker})` }, steps[index + 1].id)),
        layout.returnEdges.map((edge) => /* @__PURE__ */ (0, import_jsx_runtime20.jsxs)("g", { "data-workflow-return": `${edge.source + 1}-${edge.target + 1}`, children: [
          /* @__PURE__ */ (0, import_jsx_runtime20.jsx)("path", { className: "wf-workflow-diagram-return wf-workflow-map-return", d: edge.path, markerEnd: `url(#${marker}-return)` }),
          /* @__PURE__ */ (0, import_jsx_runtime20.jsxs)("text", { className: "wf-workflow-map-return-label", x: edge.label.x, y: edge.label.y, textAnchor: "middle", children: [
            edge.source + 1,
            " \u2192 ",
            edge.target + 1
          ] })
        ] }, `return-${steps[edge.source].id}`))
      ] }),
      layout.nodes.map((node) => {
        const step = steps[node.index], owner = roles.find((role) => role.id === step.roleId)?.name ?? t("\u5F85\u9009\u62E9\u8D1F\u8D23\u4EBA");
        const target = steps.findIndex((candidate) => candidate.id === step.onRejectStepId);
        const rejection = target >= 0 && target < node.index ? t("\u9000\u56DE\u7B2C {number} \u6B65\u8FD4\u5DE5", { number: target + 1 }) : void 0;
        return /* @__PURE__ */ (0, import_jsx_runtime20.jsxs)("button", { type: "button", className: "wf-workflow-diagram-node wf-workflow-map-node", style: { left: node.x, top: node.y, width: node.width, height: node.height }, title: `${node.index + 1}. ${step.name || t("\u672A\u547D\u540D\u6B65\u9AA4")} \xB7 ${owner}${rejection ? ` \xB7 ${rejection}` : ""}`, onClick: () => onSelect(node.index), children: [
          /* @__PURE__ */ (0, import_jsx_runtime20.jsxs)("strong", { children: [
            node.index + 1,
            ". ",
            step.name || t("\u672A\u547D\u540D\u6B65\u9AA4")
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime20.jsx)("span", { children: owner }),
          rejection && /* @__PURE__ */ (0, import_jsx_runtime20.jsx)("small", { children: rejection })
        ] }, step.id);
      })
    ] }) })
  ] });
}

// src/ui/EmptyState.tsx
var import_jsx_runtime21 = require("react/jsx-runtime");
function EmptyState({ title, description, icon = "people" }) {
  const { t } = useI18n();
  return /* @__PURE__ */ (0, import_jsx_runtime21.jsxs)("div", { className: "wf-empty", children: [
    /* @__PURE__ */ (0, import_jsx_runtime21.jsx)("span", { className: "wf-empty-icon", children: /* @__PURE__ */ (0, import_jsx_runtime21.jsx)(Icon, { name: icon, size: 26 }) }),
    /* @__PURE__ */ (0, import_jsx_runtime21.jsx)("h3", { children: t(title) }),
    description && /* @__PURE__ */ (0, import_jsx_runtime21.jsx)("p", { children: t(description) })
  ] });
}

// src/ui/WorkflowTemplateLibrary.tsx
var import_jsx_runtime22 = require("react/jsx-runtime");
var import_react21 = require("react");
function WorkflowTemplateLibrary({ client, state, onReload, onDirtyChange }) {
  const { t, errorMessage } = useI18n();
  const workflows2 = state.workflowTemplates ?? [];
  const previousSelection = readUiDraft("workflow-library-navigation");
  const [selectedId, setSelectedId] = (0, import_react20.useState)(previousSelection?.selectedId ?? workflows2[0]?.id);
  const [creating, setCreating] = (0, import_react20.useState)(previousSelection?.creating ?? false);
  const [dirty, setDirty] = (0, import_react20.useState)(false);
  const [busy, setBusy] = (0, import_react20.useState)(false);
  const [error, setError] = (0, import_react20.useState)();
  const [editorTransferBusy, setEditorTransferBusy] = (0, import_react20.useState)(false);
  const [ordering, setOrdering] = (0, import_react20.useState)(false);
  const orderingNow = (0, import_react20.useRef)(false);
  const workflowOrder = useLibraryReorder(workflows2.map((row) => row.id), busy || ordering || editorTransferBusy, async (ids) => {
    if (orderingNow.current || busy || editorTransferBusy) return false;
    orderingNow.current = true;
    setOrdering(true);
    setError(void 0);
    try {
      await client.reorderLibrary({ kind: "workflow", orderedIds: ids }, { expectedRevision: state.revision });
      await onReload();
      return true;
    } catch (cause) {
      setError({ cause, kind: "order" });
      try {
        await onReload();
      } catch {
      }
      return false;
    } finally {
      orderingNow.current = false;
      setOrdering(false);
    }
  });
  const selected = workflows2.find((workflow) => workflow.id === selectedId);
  (0, import_react20.useEffect)(() => {
    writeUiDraft("workflow-library-navigation", { selectedId, creating });
  }, [selectedId, creating]);
  function navigate(id) {
    if (busy || ordering || editorTransferBusy || dirty && !window.confirm(t("\u5DE5\u4F5C\u6D41\u5C1A\u672A\u4FDD\u5B58\uFF0C\u786E\u5B9A\u653E\u5F03\u4FEE\u6539\uFF1F"))) return;
    if (dirty) discardActiveUiDraft();
    setSelectedId(id);
    setCreating(!id);
    setDirty(false);
    setError(void 0);
  }
  const changeDirty = (value) => {
    setDirty(value);
    onDirtyChange(value);
  };
  async function perform(operation) {
    if (busy || ordering) return false;
    setBusy(true);
    setError(void 0);
    try {
      await operation();
      changeDirty(false);
      try {
        await onReload();
      } catch (cause) {
        setError({ cause, kind: "refresh" });
      }
      return true;
    } catch (cause) {
      setError({ cause });
      return false;
    } finally {
      setBusy(false);
    }
  }
  return /* @__PURE__ */ (0, import_jsx_runtime22.jsxs)("div", { className: "wf-library-body", children: [
    /* @__PURE__ */ (0, import_jsx_runtime22.jsxs)("aside", { className: "wf-sidebar", "aria-busy": ordering || void 0, children: [
      /* @__PURE__ */ (0, import_jsx_runtime22.jsx)("span", { className: "wf-library-order-status", role: "status", children: workflowOrder.announcement }),
      /* @__PURE__ */ (0, import_jsx_runtime22.jsxs)("div", { className: "wf-sidebar-heading", children: [
        /* @__PURE__ */ (0, import_jsx_runtime22.jsx)("span", { children: t("\u901A\u7528\u5DE5\u4F5C\u6D41") }),
        /* @__PURE__ */ (0, import_jsx_runtime22.jsx)("span", { children: workflows2.length })
      ] }),
      workflows2.map((workflow) => /* @__PURE__ */ (0, import_react21.createElement)("button", { ...workflowOrder.rowProps(workflow.id), key: workflow.id, className: `wf-team-nav-member wf-workflow-nav-item ${selectedId === workflow.id && !creating ? "is-active" : ""}${workflowOrder.rowProps(workflow.id).className}`, title: workflow.name, onClick: () => navigate(workflow.id) }, /* @__PURE__ */ (0, import_jsx_runtime22.jsx)(Icon, { name: "network", size: 14 }), /* @__PURE__ */ (0, import_jsx_runtime22.jsx)("span", { children: workflow.name }))),
      /* @__PURE__ */ (0, import_jsx_runtime22.jsxs)("button", { className: "wf-sidebar-add", disabled: busy || ordering || editorTransferBusy, onClick: () => navigate(), children: [
        /* @__PURE__ */ (0, import_jsx_runtime22.jsx)(Icon, { name: "plus", size: 15 }),
        t("\u65B0\u5EFA\u5DE5\u4F5C\u6D41")
      ] })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime22.jsxs)("div", { className: "wf-library-main", children: [
      error && /* @__PURE__ */ (0, import_jsx_runtime22.jsx)("p", { className: "wf-banner wf-banner-error", role: "alert", children: error.kind === "order" ? t("\u6392\u5E8F\u672A\u786E\u8BA4\uFF0C\u8BF7\u5237\u65B0\u540E\u91CD\u8BD5\uFF1A{error}", { error: errorMessage(error.cause) }) : error.kind === "refresh" ? t("\u4FDD\u5B58\u5DF2\u5B8C\u6210\uFF0C\u5237\u65B0\u5931\u8D25\u3002\u8BF7\u5237\u65B0\u6570\u636E\u67E5\u770B\u7ED3\u679C\uFF1A{error}", { error: errorMessage(error.cause) }) : errorMessage(error.cause) }),
      creating || selected ? /* @__PURE__ */ (0, import_jsx_runtime22.jsx)(WorkflowTemplateEditor, { workflow: creating ? void 0 : selected, state, busy: busy || ordering, onTransferBusy: setEditorTransferBusy, onDirty: changeDirty, onSave: async (input, version, settingsBundle) => {
        const id = input.id ?? `workflow-${crypto.randomUUID()}`;
        const ok = await perform(() => settingsBundle ? client.saveSettingsBundle(settingsBundle, version ? { expectedVersion: version } : void 0) : client.saveWorkflowTemplate({ ...input, id }, version ? { expectedVersion: version } : void 0));
        if (ok) {
          setSelectedId(id);
          setCreating(false);
        }
        return ok;
      }, onDelete: selected && !creating ? async () => {
        if (window.confirm(t("\u786E\u5B9A\u79FB\u9664\u8FD9\u4E2A\u901A\u7528\u5DE5\u4F5C\u6D41\uFF1F\u56E2\u961F\u5DF2\u5F15\u5165\u7684\u526F\u672C\u4F1A\u4FDD\u7559\u3002")) && await perform(() => client.deleteWorkflowTemplate(selected.id, { expectedVersion: selected.version }))) {
          removeUiDraft(`workflow-template-draft:${selected.id}`);
          setSelectedId(void 0);
          setCreating(false);
        }
      } : void 0 }, creating ? "new" : selectedId) : /* @__PURE__ */ (0, import_jsx_runtime22.jsx)(EmptyState, { title: t("\u5C1A\u65E0\u901A\u7528\u5DE5\u4F5C\u6D41"), description: t("\u65B0\u5EFA\u5DE5\u4F5C\u6D41\uFF0C\u6309\u987A\u5E8F\u6DFB\u52A0\u6B65\u9AA4\u3002") })
    ] })
  ] });
}
function WorkflowTemplateEditor({ workflow, state, busy, onTransferBusy, onDirty, onSave, onDelete }) {
  const { t, errorMessage } = useI18n();
  const cacheKey = `workflow-template-draft:${workflow?.id ?? "new"}`;
  const defaultStepId = (0, import_react20.useRef)(`step-${crypto.randomUUID()}`);
  const fieldsId = (0, import_react20.useId)();
  const editor = (0, import_react20.useRef)(null);
  const initialTeam = workflow ? inferWorkflowTeam(workflow, state.teams, state.templates) : void 0;
  const from = (id) => ({ id, baseVersion: workflow?.version ?? 0, settingsBundle: void 0, acceptanceText: {}, outputsText: {}, name: workflow?.name ?? "", description: workflow?.description ?? "", maxAttempts: workflow?.maxAttempts, team: structuredClone(initialTeam?.team), roles: structuredClone(initialTeam?.roles ?? workflow?.roles ?? []), steps: structuredClone(initialTeam?.steps ?? workflow?.steps ?? [{ id: defaultStepId.current, name: "", roleId: "", instruction: "" }]) });
  const restored = readUiDraft(cacheKey);
  const rootId = (0, import_react20.useRef)(workflow?.id ?? restored?.settingsBundle?.root.id ?? restored?.id ?? "");
  if (!rootId.current) rootId.current = `workflow-${crypto.randomUUID()}`;
  const createdAt = (0, import_react20.useRef)(workflow?.createdAt ?? (/* @__PURE__ */ new Date()).toISOString());
  const [draft, setDraft] = (0, import_react20.useState)(() => ({ ...from(rootId.current), ...restored, id: rootId.current, baseVersion: restored?.baseVersion ?? workflow?.version ?? 0 }));
  const [dirty, setDirty] = (0, import_react20.useState)(!!restored);
  const [transferBusy, setTransferBusy] = (0, import_react20.useState)(false);
  const [transferError, setTransferError] = (0, import_react20.useState)("");
  const [teamOpen, setTeamOpen] = (0, import_react20.useState)(false);
  const blocked = busy || transferBusy;
  (0, import_react20.useEffect)(() => {
    onTransferBusy(transferBusy);
    return () => onTransferBusy(false);
  }, [transferBusy, onTransferBusy]);
  (0, import_react20.useEffect)(() => {
    onDirty(dirty);
  }, [dirty]);
  (0, import_react20.useEffect)(() => {
    activateUiDraft(cacheKey);
    if (dirty) writeUiDraft(cacheKey, draft);
    else removeUiDraft(cacheKey);
  }, [cacheKey, dirty, draft]);
  (0, import_react20.useEffect)(() => {
    if (!dirty) setDraft(from(rootId.current));
  }, [workflow, dirty]);
  const change = (patch) => {
    if (!busy) {
      setDraft((current2) => ({ ...current2, ...patch }));
      setTransferError("");
      setDirty(true);
    }
  };
  const stepsForSave = draft.steps.map((step) => ({
    ...step,
    ...Object.hasOwn(draft.acceptanceText, step.id) ? { acceptanceCriteria: draft.acceptanceText[step.id].split(/\r?\n/).filter((line) => line.trim().length > 0) } : {},
    ...Object.hasOwn(draft.outputsText, step.id) ? { outputs: draft.outputsText[step.id].split(/\r?\n/).filter((line) => line.trim().length > 0) } : {}
  }));
  const form = { id: draft.id ?? "draft-workflow", name: draft.name, maxAttempts: draft.maxAttempts, steps: stepsForSave.map(({ roleId, ...step }) => ({ ...step, memberId: roleId })) };
  let valid = !!draft.name.trim() && !!draft.team && draft.roles.length > 0 && draft.roles.every((role) => !!role.name.trim()) && draft.steps.every((step) => draft.roles.some((role) => role.id === step.roleId && draft.team?.members.some((member) => member.memberId === role.memberId)));
  try {
    validateWorkflows([form], "memberId", new Set(draft.roles.map((role) => role.id)));
  } catch {
    valid = false;
  }
  function assignOwner(stepId, roleId) {
    if (!blocked && roleId.startsWith("member:")) {
      const member = draft.team?.members.find((item) => item.memberId === roleId.slice(7));
      if (!member) return;
      if (draft.roles.length >= 50) {
        setTransferError("\u5DE5\u4F5C\u6D41\u6700\u591A\u652F\u6301 50 \u4F4D\u8D1F\u8D23\u4EBA\uFF0C\u8BF7\u91CD\u65B0\u5F15\u5165\u56E2\u961F\u6574\u7406\u8D1F\u8D23\u4EBA\u3002");
        return;
      }
      const role = { id: `role-${crypto.randomUUID()}`, name: member.name || "\u672A\u547D\u540D\u6210\u5458", memberId: member.memberId };
      change({ roles: [...draft.roles, role], steps: draft.steps.map((step) => step.id === stepId ? { ...step, roleId: role.id } : step) });
      return;
    }
    if (!blocked && draft.team && draft.roles.some((role) => role.id === roleId && draft.team?.members.some((member) => member.memberId === role.memberId))) change({ steps: draft.steps.map((step) => step.id === stepId ? { ...step, roleId } : step) });
  }
  const root = { id: rootId.current, name: draft.name, description: draft.description, team: draft.team, roles: draft.roles, steps: stepsForSave, maxAttempts: draft.maxAttempts, version: draft.baseVersion || 1, createdAt: workflow?.createdAt ?? createdAt.current, updatedAt: workflow?.updatedAt ?? createdAt.current };
  function adoptTeam(team) {
    if (blocked) return;
    const adopted = adoptWorkflowTeam(root, team, state.templates);
    const losesOwner = root.steps.some((step, index) => step.roleId && !adopted.steps[index]?.roleId);
    if (losesOwner && !window.confirm(t("\u90E8\u5206\u8D1F\u8D23\u4EBA\u4E0D\u5728\u65B0\u56E2\u961F\u4E2D\uFF0C\u9700\u91CD\u65B0\u9009\u62E9\u3002\u786E\u5B9A\u66F4\u6362\u56E2\u961F\uFF1F"))) return;
    change(adopted);
    setTeamOpen(false);
  }
  function moveStep(index, direction) {
    const steps = [...draft.steps];
    [steps[index], steps[index + direction]] = [steps[index + direction], steps[index]];
    if (steps.some((step, position) => step.onRejectStepId && !steps.slice(0, position + 1).some((target) => target.id === step.onRejectStepId))) {
      setTransferError("\u79FB\u52A8\u540E\u9000\u56DE\u76EE\u6807\u5C06\u4F4D\u4E8E\u5224\u65AD\u6B65\u9AA4\u4E4B\u540E\uFF0C\u8BF7\u5148\u8C03\u6574\u201C\u4E0D\u5408\u683C\u9000\u56DE\u5230\u201D\u3002");
      return;
    }
    change({ steps });
  }
  function removeStep(step, index) {
    const referenced = draft.steps.some((item) => item.id !== step.id && item.onRejectStepId === step.id);
    const message2 = t("\u786E\u5B9A\u79FB\u9664\u6B65\u9AA4\u201C{name}\u201D\uFF1F{warning}", { name: step.name.trim() || t("\u6B65\u9AA4 {number}", { number: index + 1 }), warning: referenced ? t("\u5F15\u7528\u6B64\u6B65\u9AA4\u7684\u201C\u4E0D\u5408\u683C\u9000\u56DE\u5230\u201D\u5C06\u6539\u4E3A\u672C\u6B65\u9AA4\u8FD4\u5DE5\u3002") : "" });
    if (!window.confirm(message2)) return;
    const acceptanceText = { ...draft.acceptanceText }, outputsText = { ...draft.outputsText };
    delete acceptanceText[step.id];
    delete outputsText[step.id];
    change({ steps: draft.steps.filter((item) => item.id !== step.id).map((item) => {
      if (item.onRejectStepId !== step.id) return item;
      const { onRejectStepId: _target, ...rest } = item;
      return rest;
    }), acceptanceText, outputsText });
  }
  async function saveDraft() {
    if (blocked) return;
    setTransferError("");
    try {
      const bundle = draft.settingsBundle ? settingsBundleForSave(state, "workflow", { ...root, name: draft.name.trim() }, draft.settingsBundle) : void 0;
      const ok = await onSave({ id: root.id, name: draft.name.trim(), description: draft.description, team: draft.team, maxAttempts: draft.maxAttempts, roles: draft.roles, steps: stepsForSave }, draft.baseVersion, bundle);
      if (ok) {
        removeUiDraft(cacheKey);
        setDirty(false);
      }
    } catch (error) {
      setTransferError(error instanceof Error ? error.message : String(error));
    }
  }
  return /* @__PURE__ */ (0, import_jsx_runtime22.jsxs)("main", { ref: editor, className: "wf-team-editor wf-team-editor-compact wf-workflow-template-editor", children: [
    /* @__PURE__ */ (0, import_jsx_runtime22.jsxs)("header", { className: "wf-team-toolbar", children: [
      /* @__PURE__ */ (0, import_jsx_runtime22.jsxs)("div", { className: "wf-team-identity wf-workflow-identity", children: [
        /* @__PURE__ */ (0, import_jsx_runtime22.jsx)("h2", { "aria-label": draft.name || t("\u65B0\u5EFA\u901A\u7528\u5DE5\u4F5C\u6D41"), children: /* @__PURE__ */ (0, import_jsx_runtime22.jsx)("input", { className: "wf-team-name", "aria-label": t("\u5DE5\u4F5C\u6D41\u540D\u79F0"), value: draft.name, disabled: blocked, onChange: (event) => change({ name: event.target.value }), placeholder: t("\u8F93\u5165\u5DE5\u4F5C\u6D41\u540D\u79F0") }) }),
        /* @__PURE__ */ (0, import_jsx_runtime22.jsxs)("button", { type: "button", className: "wf-button wf-workflow-team-button", "aria-label": t("\u5F15\u5165\u56E2\u961F"), disabled: blocked, title: draft.team ? t("{name} \xB7 {count} \u4F4D\u6210\u5458 \xB7 \u56E2\u961F v{version}", { name: draft.team.name, count: draft.team.members.length, version: draft.team.sourceTeamVersion }) : t("\u9009\u62E9\u5DE5\u4F5C\u6D41\u56E2\u961F"), onClick: () => setTeamOpen(true), children: [
          /* @__PURE__ */ (0, import_jsx_runtime22.jsx)(Icon, { name: "people", size: 15 }),
          /* @__PURE__ */ (0, import_jsx_runtime22.jsxs)("span", { children: [
            t("\u5F15\u5165\u56E2\u961F"),
            draft.team ? ` \xB7 ${draft.team.name}` : ""
          ] })
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime22.jsxs)("div", { className: "wf-object-header-actions", children: [
        dirty && /* @__PURE__ */ (0, import_jsx_runtime22.jsx)("span", { className: "wf-workflow-save-state", "aria-live": "polite", children: t("\u672A\u4FDD\u5B58") }),
        /* @__PURE__ */ (0, import_jsx_runtime22.jsxs)("button", { type: "button", className: "wf-button wf-danger-text", disabled: blocked || !onDelete, "aria-label": t("\u79FB\u9664\u5DE5\u4F5C\u6D41"), onClick: () => void onDelete?.(), children: [
          /* @__PURE__ */ (0, import_jsx_runtime22.jsx)(Icon, { name: "trash", size: 15 }),
          t("\u79FB\u9664")
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime22.jsx)(ObjectSettingsTransfer, { state, kind: "workflow", root, stagedBundle: draft.settingsBundle, disabled: busy, onBusyChange: setTransferBusy, onImport: (bundle) => {
          const imported = bundle.data.workflowTemplates.find((item) => item.id === bundle.root.id);
          if (!imported) throw new Error("\u5BFC\u5165\u6587\u4EF6\u7F3A\u5C11\u5DE5\u4F5C\u6D41\u914D\u7F6E\u3002");
          change({ name: imported.name, description: imported.description, team: structuredClone(imported.team), maxAttempts: imported.maxAttempts, roles: structuredClone(imported.roles), steps: structuredClone(imported.steps), acceptanceText: {}, outputsText: {}, settingsBundle: structuredClone(bundle) });
        } }),
        /* @__PURE__ */ (0, import_jsx_runtime22.jsxs)("button", { type: "button", className: "wf-button wf-primary", "aria-label": t("\u4FDD\u5B58\u5DE5\u4F5C\u6D41"), disabled: blocked || !valid || !!workflow && !dirty, onClick: () => void saveDraft(), children: [
          /* @__PURE__ */ (0, import_jsx_runtime22.jsx)(Icon, { name: "check", size: 15 }),
          t(busy ? "\u4FDD\u5B58\u4E2D\u2026" : "\u4FDD\u5B58")
        ] })
      ] })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime22.jsxs)("div", { className: "wf-team-content", children: [
      transferError && /* @__PURE__ */ (0, import_jsx_runtime22.jsx)("p", { className: "wf-error-box", role: "alert", children: errorMessage(transferError) }),
      /* @__PURE__ */ (0, import_jsx_runtime22.jsxs)("fieldset", { className: "wf-team-workflow-fields wf-workflow-step-list", disabled: blocked, children: [
        draft.steps.map((step, index) => /* @__PURE__ */ (0, import_jsx_runtime22.jsxs)("section", { className: "wf-workflow-step-card", "aria-label": t("\u6B65\u9AA4 {number}", { number: index + 1 }), children: [
          /* @__PURE__ */ (0, import_jsx_runtime22.jsxs)("div", { className: "wf-field wf-workflow-step-name", children: [
            /* @__PURE__ */ (0, import_jsx_runtime22.jsx)("label", { className: "wf-field-label", htmlFor: `${fieldsId}-${index}-name`, children: t("\u6B65\u9AA4\u540D\u79F0") }),
            /* @__PURE__ */ (0, import_jsx_runtime22.jsxs)("div", { className: "wf-workflow-step-name-control", children: [
              /* @__PURE__ */ (0, import_jsx_runtime22.jsxs)("span", { "aria-hidden": "true", children: [
                index + 1,
                "."
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime22.jsx)("input", { id: `${fieldsId}-${index}-name`, value: step.name, onChange: (event) => change({ steps: draft.steps.map((item) => item.id === step.id ? { ...item, name: event.target.value } : item) }), placeholder: t("\u8F93\u5165\u6B65\u9AA4\u540D\u79F0") })
            ] })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime22.jsx)("div", { className: "wf-workflow-step-assignee", children: /* @__PURE__ */ (0, import_jsx_runtime22.jsxs)(SelectField, { label: t("\u8D1F\u8D23\u4EBA"), disabled: !draft.team, value: draft.team && draft.roles.some((role) => role.id === step.roleId) ? step.roleId : "", onChange: (roleId) => assignOwner(step.id, roleId), children: [
            /* @__PURE__ */ (0, import_jsx_runtime22.jsx)("option", { value: "", disabled: true, children: t(draft.team ? "\u9009\u62E9\u8D1F\u8D23\u4EBA" : "\u8BF7\u5148\u5F15\u5165\u56E2\u961F") }),
            draft.team?.members.map((member) => {
              const role = draft.roles.find((item) => item.id === step.roleId && item.memberId === member.memberId) ?? draft.roles.find((item) => item.memberId === member.memberId);
              const parent = draft.team?.members.find((item) => item.memberId === member.reportsTo);
              return /* @__PURE__ */ (0, import_jsx_runtime22.jsxs)("option", { value: role?.id ?? `member:${member.memberId}`, children: [
                member.name || role?.name || t("\u672A\u547D\u540D\u6210\u5458"),
                parent ? t("\uFF08\u4E0A\u4E00\u7EA7\uFF1A{name}\uFF09", { name: parent.name ?? t("\u672A\u547D\u540D\u6210\u5458") }) : t("\uFF08\u56E2\u961F\u8D1F\u8D23\u4EBA\uFF09")
              ] }, member.memberId);
            })
          ] }) }),
          /* @__PURE__ */ (0, import_jsx_runtime22.jsxs)("div", { className: "wf-workflow-step-actions", children: [
            /* @__PURE__ */ (0, import_jsx_runtime22.jsx)("button", { type: "button", className: "wf-icon-button", "aria-label": t("\u4E0A\u79FB\u6B65\u9AA4 {number}", { number: index + 1 }), title: t("\u4E0A\u79FB"), disabled: index === 0, onClick: () => moveStep(index, -1), children: /* @__PURE__ */ (0, import_jsx_runtime22.jsx)(Icon, { name: "chevron", size: 15, className: "wf-step-move-up" }) }),
            /* @__PURE__ */ (0, import_jsx_runtime22.jsx)("button", { type: "button", className: "wf-icon-button", "aria-label": t("\u4E0B\u79FB\u6B65\u9AA4 {number}", { number: index + 1 }), title: t("\u4E0B\u79FB"), disabled: index === draft.steps.length - 1, onClick: () => moveStep(index, 1), children: /* @__PURE__ */ (0, import_jsx_runtime22.jsx)(Icon, { name: "chevron", size: 15, className: "wf-step-move-down" }) }),
            /* @__PURE__ */ (0, import_jsx_runtime22.jsx)("button", { type: "button", className: "wf-icon-button wf-danger-text", "aria-label": t("\u79FB\u9664\u6B65\u9AA4 {number}", { number: index + 1 }), title: t("\u79FB\u9664"), disabled: draft.steps.length <= 1, onClick: () => removeStep(step, index), children: /* @__PURE__ */ (0, import_jsx_runtime22.jsx)(Icon, { name: "trash", size: 15 }) })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime22.jsxs)("div", { className: "wf-workflow-step-sections", children: [
            /* @__PURE__ */ (0, import_jsx_runtime22.jsx)(TextField, { label: t("\u6B65\u9AA4\u8BF4\u660E"), value: step.instruction, onChange: (instruction) => change({ steps: draft.steps.map((item) => item.id === step.id ? { ...item, instruction } : item) }), multiline: true, rows: 6 }),
            /* @__PURE__ */ (0, import_jsx_runtime22.jsx)(TextField, { label: t("\u4EA4\u4ED8\u5185\u5BB9"), value: Object.hasOwn(draft.outputsText, step.id) ? draft.outputsText[step.id] : (step.outputs ?? []).join("\n"), onChange: (value) => change({ outputsText: { ...draft.outputsText, [step.id]: value } }), multiline: true, rows: 6 }),
            /* @__PURE__ */ (0, import_jsx_runtime22.jsx)(TextField, { label: t("\u9A8C\u6536\u6807\u51C6"), value: Object.hasOwn(draft.acceptanceText, step.id) ? draft.acceptanceText[step.id] : (step.acceptanceCriteria ?? []).join("\n"), onChange: (value) => change({ acceptanceText: { ...draft.acceptanceText, [step.id]: value } }), multiline: true, rows: 6 })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime22.jsxs)("div", { className: "wf-workflow-step-outcome", children: [
            /* @__PURE__ */ (0, import_jsx_runtime22.jsx)("span", { children: t("\u5408\u683C\u540E\uFF1A{action}", { action: t(index === draft.steps.length - 1 ? "\u5B8C\u6210\u6D41\u7A0B" : "\u8FDB\u5165\u4E0B\u4E00\u6B65") }) }),
            /* @__PURE__ */ (0, import_jsx_runtime22.jsxs)(SelectField, { label: t("\u4E0D\u5408\u683C\u9000\u56DE\u5230"), value: step.onRejectStepId === step.id ? "" : step.onRejectStepId ?? "", onChange: (target) => change({ steps: draft.steps.map((item) => {
              if (item.id !== step.id) return item;
              const { onRejectStepId: _previous, ...rest } = item;
              return { ...rest, ...target ? { onRejectStepId: target } : {} };
            }) }), children: [
              /* @__PURE__ */ (0, import_jsx_runtime22.jsx)("option", { value: "", children: t("\u672C\u6B65\u9AA4\u8FD4\u5DE5") }),
              draft.steps.slice(0, index).map((target, targetIndex) => /* @__PURE__ */ (0, import_jsx_runtime22.jsx)("option", { value: target.id, children: t("\u7B2C {number} \u6B65 \xB7 {name}", { number: targetIndex + 1, name: target.name || t("\u672A\u547D\u540D\u6B65\u9AA4") }) }, target.id))
            ] })
          ] })
        ] }, step.id)),
        /* @__PURE__ */ (0, import_jsx_runtime22.jsxs)("button", { type: "button", className: "wf-button wf-workflow-add-step", disabled: draft.steps.length >= 50, onClick: () => change({ steps: [...draft.steps, { id: `step-${crypto.randomUUID()}`, name: "", roleId: "", instruction: "" }] }), children: [
          /* @__PURE__ */ (0, import_jsx_runtime22.jsx)(Icon, { name: "plus", size: 15 }),
          t("\u6DFB\u52A0\u6B65\u9AA4")
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime22.jsx)(WorkflowDiagram, { steps: stepsForSave, roles: draft.team ? draft.roles.map((role) => ({ ...role, name: draft.team?.members.find((member) => member.memberId === role.memberId)?.name ?? role.name })) : [], onSelect: (index) => {
        const section = editor.current?.querySelectorAll(".wf-workflow-step-card")[index];
        section?.scrollIntoView({ block: "start" });
        section?.querySelector("input")?.focus({ preventScroll: true });
      } })
    ] }),
    teamOpen && !blocked && /* @__PURE__ */ (0, import_jsx_runtime22.jsx)(WorkflowTeamPickerDialog, { state, adopted: draft.team, onClose: () => setTeamOpen(false), onSelect: adoptTeam })
  ] });
}

// src/ui/WorkforceWorkspace.tsx
var import_jsx_runtime23 = require("react/jsx-runtime");
var SECTIONS = [{ id: "horses", label: "\u81EA\u7531\u804C\u4E1A\u4EBA\u5E93", icon: "person" }, { id: "teams", label: "\u56E2\u961F", icon: "people" }, { id: "workflows", label: "\u5DE5\u4F5C\u6D41", icon: "network" }];
function WorkforceWorkspace({ client }) {
  const { t, errorMessage } = useI18n();
  const previousNavigation = readUiDraft("workspace-navigation");
  const [firstVisit] = (0, import_react22.useState)(() => previousNavigation === void 0);
  const [firstSection, setFirstSection] = (0, import_react22.useState)(true);
  const [state, setState] = (0, import_react22.useState)();
  const [section, setSection] = (0, import_react22.useState)(previousNavigation?.section ?? "horses");
  const [error, setError] = (0, import_react22.useState)("");
  const [loading, setLoading] = (0, import_react22.useState)(true);
  const dirty = (0, import_react22.useRef)(false);
  const generation = (0, import_react22.useRef)(0);
  const onDirtyChange = (0, import_react22.useCallback)((value) => {
    dirty.current = value;
  }, []);
  const onStateChange = (0, import_react22.useCallback)((value) => setState((current2) => current2 && current2.revision > value.revision ? current2 : value), []);
  const reload = (0, import_react22.useCallback)(async () => {
    const requested = ++generation.current;
    const next = await client.snapshot();
    if (generation.current === requested) {
      onStateChange(next);
      setError("");
    }
    return next;
  }, [client, onStateChange]);
  const loadPage = (0, import_react22.useCallback)(() => {
    setLoading(true);
    setError("");
    const pending = reload();
    const requested = generation.current;
    void pending.catch((cause) => {
      if (generation.current === requested) setError(cause instanceof Error ? cause.message : String(cause));
    }).finally(() => {
      if (generation.current === requested) setLoading(false);
    });
  }, [reload]);
  (0, import_react22.useEffect)(() => {
    loadPage();
    return () => {
      ++generation.current;
    };
  }, [loadPage]);
  (0, import_react22.useEffect)(() => {
    writeUiDraft("workspace-navigation", { section });
  }, [section]);
  (0, import_react22.useEffect)(() => {
    const beforeUnload = (event) => {
      if (dirty.current) {
        event.preventDefault();
        event.returnValue = "";
      }
    };
    window.addEventListener("beforeunload", beforeUnload);
    return () => window.removeEventListener("beforeunload", beforeUnload);
  }, []);
  const allowLeave = () => !dirty.current || window.confirm(t("\u5F53\u524D\u914D\u7F6E\u5C1A\u672A\u4FDD\u5B58\uFF0C\u786E\u5B9A\u653E\u5F03\u4FEE\u6539\uFF1F"));
  function navigate(action) {
    if (!allowLeave()) return;
    if (dirty.current) discardActiveUiDraft();
    dirty.current = false;
    action();
  }
  return /* @__PURE__ */ (0, import_jsx_runtime23.jsxs)("div", { className: "wf-root wf-graph-workspace", "data-testid": "graph-horses-workspace", children: [
    state && /* @__PURE__ */ (0, import_jsx_runtime23.jsx)(GettingStarted, { state, initiallyOpen: firstVisit && showOnFirstVisit(state) }),
    /* @__PURE__ */ (0, import_jsx_runtime23.jsx)("nav", { className: "wf-graph-sections", "aria-label": t("\u8D44\u6E90\u5E93"), children: SECTIONS.map((item) => /* @__PURE__ */ (0, import_jsx_runtime23.jsxs)("button", { className: section === item.id ? "is-active" : "", "aria-current": section === item.id ? "page" : void 0, onClick: () => {
      if (section !== item.id) navigate(() => {
        setFirstSection(false);
        setSection(item.id);
      });
    }, children: [
      /* @__PURE__ */ (0, import_jsx_runtime23.jsx)(Icon, { name: item.icon, size: 16 }),
      t(item.label),
      /* @__PURE__ */ (0, import_jsx_runtime23.jsx)("span", { children: state ? item.id === "horses" ? state.templates.filter((item2) => item2.status !== "archived").length : item.id === "teams" ? state.teams.length : state.workflowTemplates?.length ?? 0 : "\u2014" })
    ] }, item.id)) }),
    /* @__PURE__ */ (0, import_jsx_runtime23.jsx)("div", { className: "wf-graph-content", children: loading ? /* @__PURE__ */ (0, import_jsx_runtime23.jsx)("div", { className: "wf-loading", role: "status", children: t("\u52A0\u8F7D graph_horses\u2026") }) : !state ? /* @__PURE__ */ (0, import_jsx_runtime23.jsxs)("div", { className: "wf-loading", role: "alert", children: [
      /* @__PURE__ */ (0, import_jsx_runtime23.jsx)("p", { children: t("\u914D\u7F6E\u8BFB\u53D6\u5931\u8D25\u3002") }),
      error && /* @__PURE__ */ (0, import_jsx_runtime23.jsx)("p", { children: errorMessage(error) }),
      /* @__PURE__ */ (0, import_jsx_runtime23.jsx)("button", { type: "button", className: "wf-button", onClick: loadPage, children: t("\u91CD\u65B0\u52A0\u8F7D") })
    ] }) : section === "workflows" ? /* @__PURE__ */ (0, import_jsx_runtime23.jsx)(WorkflowTemplateLibrary, { client, state, onReload: reload, onDirtyChange }) : /* @__PURE__ */ (0, import_jsx_runtime23.jsx)(
      WorkforcePanel,
      {
        client,
        initialSnapshot: firstSection ? state : void 0,
        showHeader: false,
        templateSection: section,
        onDirtyChange,
        onStateChange
      },
      section
    ) })
  ] });
}

// src/ui/ProjectExecutionReview.tsx
var import_react23 = require("react");

// src/workflow/rework.ts
function workflowRetryPlan(flow, task) {
  const currentIndex = flow.steps.findIndex((step) => step.status !== "accepted");
  invariant(currentIndex >= 0, "\u5DE5\u4F5C\u6D41\u5DF2\u7ED3\u675F");
  const targetId = task?.acceptance?.decision === "rejected" ? flow.definition.steps[currentIndex].onRejectStepId : void 0;
  const targetIndex = targetId === void 0 ? currentIndex : flow.definition.steps.findIndex((step) => step.id === targetId);
  invariant(targetIndex >= 0 && targetIndex <= currentIndex, "\u9000\u56DE\u76EE\u6807\u65E0\u6548\uFF0C\u8BF7\u68C0\u67E5\u5DE5\u4F5C\u6D41\u5B9A\u4E49");
  const exhaustedIndex = flow.steps.findIndex((step, index) => index >= targetIndex && index <= currentIndex && step.attempts.length >= (flow.definition.maxAttempts ?? 3));
  return { currentIndex, targetIndex, exhaustedIndex };
}

// src/ui/execution-review.ts
function executionReviewContext(state, run) {
  const task = run.workTaskId ? state.workState?.tasks.find((item) => item.id === run.workTaskId && item.projectId === run.projectId) : void 0;
  const flow = run.workflow ? state.workflowRuns?.find((item) => item.id === run.workflow.workflowRunId && item.projectId === run.projectId) : void 0;
  const step = flow?.steps.find((item) => item.status !== "accepted");
  const current2 = run.workTaskId ? !!task && task.attemptRunIds.at(-1) === run.id : run.workflow ? !!step && step.attempts.at(-1)?.runId === run.id && !["succeeded", "cancelled"].includes(flow.status) : true;
  const reviewable = !run.conversationWorkflow && current2 && (run.workTaskId ? !!task && ["awaiting-review", "needs-revalidation"].includes(task.status) : run.workflow ? step?.status === "awaiting-review" && run.status === "awaiting-review" : run.status === "awaiting-review");
  return { task, flow, step, current: current2, reviewable };
}
async function reviewExecution(client, state, run, decision, note, requestId) {
  if (run.conversationWorkflow) throw new Error("\u8BF7\u8FD4\u56DE\u8D1F\u8D23\u4EBA\u5BF9\u8BDD\u7684\u5DE5\u4F5C\u6D41\u8BE6\u60C5\u9A8C\u6536\u3002");
  const context = executionReviewContext(state, run);
  if (!context.reviewable) throw new Error("\u8FD9\u6B21\u6267\u884C\u5DF2\u4E0D\u662F\u5F53\u524D\u5F85\u9A8C\u6536\u7248\u672C\uFF0C\u8BF7\u5237\u65B0\u540E\u67E5\u770B\u3002");
  if (decision === "rejected" && !note.trim()) throw new Error("\u8BF7\u586B\u5199\u9000\u56DE\u610F\u89C1\u3002");
  if (run.workTaskId) return client.workCommand("work.reviewTask", { projectId: run.projectId, id: context.task.id, runId: run.id, decision, note: note.trim() }, { expectedVersion: context.task.version, requestId });
  if (run.workflow) return client.controlWorkflow({ projectId: run.projectId, id: context.flow.id, commandId: requestId, expectedVersion: context.flow.version, action: "review", runId: run.id, decision, note: note.trim() });
  return client.reviewRun(run.id, { decision, reviewer: "\u9879\u76EE\u8D1F\u8D23\u4EBA", note: note.trim() }, { expectedVersion: run.version });
}

// src/ui/ProjectExecutionReview.tsx
var import_jsx_runtime24 = require("react/jsx-runtime");
var STATUS = { queued: "\u6392\u961F\u4E2D", running: "\u6267\u884C\u4E2D", blocked: "\u7B49\u5F85\u5904\u7406", "awaiting-review": "\u5F85\u9A8C\u6536", succeeded: "\u5DF2\u5B8C\u6210", failed: "\u5931\u8D25", cancelled: "\u5DF2\u53D6\u6D88" };
var timeLabel = (iso, locale) => new Date(iso).toLocaleString(locale === "en" ? "en-US" : "zh-CN", { month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit" });
function ProjectExecutionReview({ client, projectId, initialRunId, onClose, onOpenSession }) {
  const { t, locale, errorMessage } = useI18n();
  const [state, setState] = (0, import_react23.useState)();
  const [error, setError] = (0, import_react23.useState)();
  const [busy, setBusy] = (0, import_react23.useState)(false);
  const [note, setNote] = (0, import_react23.useState)("");
  const mounted = (0, import_react23.useRef)(true);
  const reload = (0, import_react23.useCallback)(async () => {
    const next = await client.snapshot();
    if (mounted.current) setState((current2) => current2 && current2.revision > next.revision ? current2 : next);
  }, [client]);
  (0, import_react23.useEffect)(() => {
    mounted.current = true;
    void reload().catch((cause) => setError({ cause }));
    return () => {
      mounted.current = false;
    };
  }, [reload]);
  (0, import_react23.useEffect)(() => {
    setNote("");
  }, [initialRunId]);
  (0, import_react23.useEffect)(() => {
    const timer = window.setInterval(() => {
      void reload().catch((cause) => setError({ cause }));
    }, 3500);
    return () => window.clearInterval(timer);
  }, [reload]);
  const run = state?.runs.find((item) => item.id === initialRunId && item.projectId === projectId);
  const context = state && run ? executionReviewContext(state, run) : void 0;
  const perform = async (operation) => {
    if (busy) return;
    setBusy(true);
    setError(void 0);
    try {
      await operation();
      setNote("");
      try {
        await reload();
      } catch (cause) {
        setError({ cause, completed: true });
      }
    } catch (cause) {
      setError({ cause });
      try {
        await reload();
      } catch {
      }
    } finally {
      if (mounted.current) setBusy(false);
    }
  };
  const task = context?.task;
  const flow = context?.flow;
  let ownerRun = run;
  const ownerChain = /* @__PURE__ */ new Set();
  while (ownerRun?.parentRunId && !ownerChain.has(ownerRun.id)) {
    ownerChain.add(ownerRun.id);
    const parent = state?.runs.find((item) => item.id === ownerRun.parentRunId && item.projectId === projectId);
    if (!parent) break;
    ownerRun = parent;
  }
  const deliverables = task ? state?.workState?.deliverables.filter((item) => item.projectId === projectId && item.taskId === task.id) ?? [] : [];
  const retry = flow && context?.step ? workflowRetryPlan(flow, state?.runs.find((item) => item.id === context.step.attempts.at(-1)?.runId)) : void 0;
  const controlFlow = (action) => client.controlWorkflow({ projectId, id: flow.id, commandId: crypto.randomUUID(), expectedVersion: flow.version, action, runId: run.id, note: note.trim() });
  const controlTask = (action) => client.workCommand(action, { projectId, id: task.id, note: note.trim() }, { expectedVersion: task.version, requestId: crypto.randomUUID() });
  return /* @__PURE__ */ (0, import_jsx_runtime24.jsxs)("main", { className: "wf-root wf-execution-review", "aria-label": t("\u4EA4\u4ED8\u9A8C\u6536"), children: [
    /* @__PURE__ */ (0, import_jsx_runtime24.jsxs)("header", { children: [
      /* @__PURE__ */ (0, import_jsx_runtime24.jsxs)("div", { children: [
        /* @__PURE__ */ (0, import_jsx_runtime24.jsx)("h2", { children: t("\u4EA4\u4ED8\u9A8C\u6536") }),
        run && /* @__PURE__ */ (0, import_jsx_runtime24.jsxs)("p", { children: [
          run.employeeSnapshot.name,
          " \xB7 ",
          t(STATUS[run.status]),
          " \xB7 ",
          timeLabel(run.createdAt, locale)
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime24.jsx)("button", { className: "wf-button", onClick: onClose, children: t("\u8FD4\u56DE") })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime24.jsxs)("div", { className: "wf-execution-content", children: [
      error && /* @__PURE__ */ (0, import_jsx_runtime24.jsx)("div", { className: "wf-error-box", role: "alert", children: error.completed ? t("\u64CD\u4F5C\u5DF2\u5B8C\u6210\uFF0C\u8BF7\u5237\u65B0\u67E5\u770B\uFF1A{error}", { error: errorMessage(error.cause) }) : errorMessage(error.cause) }),
      !state ? /* @__PURE__ */ (0, import_jsx_runtime24.jsx)("p", { role: "status", children: t("\u6B63\u5728\u8BFB\u53D6\u4EA4\u4ED8\u2026") }) : !run ? /* @__PURE__ */ (0, import_jsx_runtime24.jsx)("p", { role: "status", children: t("\u8FD9\u6761\u6267\u884C\u8BB0\u5F55\u4E0D\u5B58\u5728\u6216\u4E0D\u5C5E\u4E8E\u5F53\u524D\u9879\u76EE\u3002") }) : /* @__PURE__ */ (0, import_jsx_runtime24.jsxs)(import_jsx_runtime24.Fragment, { children: [
        /* @__PURE__ */ (0, import_jsx_runtime24.jsxs)("section", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime24.jsx)("h3", { children: t("\u4EFB\u52A1") }),
          /* @__PURE__ */ (0, import_jsx_runtime24.jsx)("p", { children: run.request }),
          task && /* @__PURE__ */ (0, import_jsx_runtime24.jsxs)(import_jsx_runtime24.Fragment, { children: [
            /* @__PURE__ */ (0, import_jsx_runtime24.jsx)("h4", { children: task.title }),
            /* @__PURE__ */ (0, import_jsx_runtime24.jsx)("p", { children: task.goal }),
            /* @__PURE__ */ (0, import_jsx_runtime24.jsx)(Requirement, { title: t("\u9A8C\u6536\u6807\u51C6"), items: task.acceptanceCriteria })
          ] }),
          flow && /* @__PURE__ */ (0, import_jsx_runtime24.jsxs)("p", { className: "wf-hint", children: [
            flow.definition.name,
            " \xB7 ",
            flow.definition.steps.find((item) => item.id === run.workflow?.stepId)?.name
          ] }),
          run.error && /* @__PURE__ */ (0, import_jsx_runtime24.jsx)("p", { className: "wf-error-box", children: errorMessage(run.error) }),
          run.sessionId && onOpenSession && /* @__PURE__ */ (0, import_jsx_runtime24.jsx)("button", { className: "wf-button", onClick: () => onOpenSession(run.sessionId), children: t("\u6253\u5F00\u6267\u884C\u5BF9\u8BDD") })
        ] }),
        run.output && /* @__PURE__ */ (0, import_jsx_runtime24.jsxs)("section", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime24.jsx)("h3", { children: t("\u4EA4\u4ED8\u56DE\u590D") }),
          /* @__PURE__ */ (0, import_jsx_runtime24.jsx)("pre", { children: run.output })
        ] }),
        run.artifacts.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime24.jsxs)("section", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime24.jsx)("h3", { children: t("\u4EA4\u4ED8\u5185\u5BB9") }),
          run.artifacts.map((artifact) => /* @__PURE__ */ (0, import_jsx_runtime24.jsxs)("article", { className: "wf-artifact", children: [
            /* @__PURE__ */ (0, import_jsx_runtime24.jsx)("strong", { children: artifact.title }),
            artifact.path && /* @__PURE__ */ (0, import_jsx_runtime24.jsx)("code", { children: artifact.path }),
            artifact.content && /* @__PURE__ */ (0, import_jsx_runtime24.jsx)("pre", { children: artifact.content })
          ] }, artifact.id))
        ] }),
        deliverables.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime24.jsxs)("section", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime24.jsx)("h3", { children: t("\u4EFB\u52A1\u6210\u679C") }),
          deliverables.map((item) => /* @__PURE__ */ (0, import_jsx_runtime24.jsxs)("article", { className: "wf-artifact", children: [
            /* @__PURE__ */ (0, import_jsx_runtime24.jsx)("strong", { children: item.title }),
            item.revisions.length ? item.revisions.map((revision) => /* @__PURE__ */ (0, import_jsx_runtime24.jsxs)("details", { open: revision === item.revisions.at(-1), children: [
              /* @__PURE__ */ (0, import_jsx_runtime24.jsxs)("summary", { children: [
                "v",
                revision.version,
                " \xB7 ",
                t(revision.invalidatedAt ? "\u9700\u91CD\u65B0\u9A8C\u8BC1" : revision.review ? revision.review.decision === "accepted" ? "\u5DF2\u9A8C\u6536" : "\u5DF2\u9000\u56DE" : "\u5F85\u9A8C\u6536")
              ] }),
              revision.path && /* @__PURE__ */ (0, import_jsx_runtime24.jsx)("code", { children: revision.path }),
              revision.content && /* @__PURE__ */ (0, import_jsx_runtime24.jsx)("pre", { children: revision.content }),
              revision.review && /* @__PURE__ */ (0, import_jsx_runtime24.jsxs)("p", { children: [
                revision.review.reviewer,
                " \xB7 ",
                revision.review.note
              ] }),
              revision.invalidationReason && /* @__PURE__ */ (0, import_jsx_runtime24.jsx)("p", { children: errorMessage(revision.invalidationReason) })
            ] }, revision.version)) : /* @__PURE__ */ (0, import_jsx_runtime24.jsx)("p", { className: "wf-hint", children: t("\u5C1A\u672A\u63D0\u4EA4\u6210\u679C\u3002") })
          ] }, item.id))
        ] }),
        run.acceptance && /* @__PURE__ */ (0, import_jsx_runtime24.jsxs)("p", { className: "wf-callout", children: [
          t(run.acceptance.decision === "accepted" ? "\u9A8C\u6536\u901A\u8FC7" : "\u5DF2\u9000\u56DE"),
          " \xB7 ",
          run.acceptance.reviewer,
          run.acceptance.note && ` \xB7 ${run.acceptance.note}`
        ] }),
        !context?.current && /* @__PURE__ */ (0, import_jsx_runtime24.jsx)("p", { className: "wf-hint", children: t("\u8FD9\u662F\u5386\u53F2\u6267\u884C\uFF0C\u5F53\u524D\u7248\u672C\u5DF2\u53D8\u5316\u3002") }),
        run.conversationWorkflow && /* @__PURE__ */ (0, import_jsx_runtime24.jsxs)("section", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime24.jsx)("p", { className: "wf-hint", children: t("\u8BF7\u8FD4\u56DE\u8D1F\u8D23\u4EBA\u5BF9\u8BDD\u7684\u5DE5\u4F5C\u6D41\u8BE6\u60C5\u9A8C\u6536\u3002") }),
          ownerRun?.sessionId && onOpenSession && /* @__PURE__ */ (0, import_jsx_runtime24.jsx)("button", { className: "wf-button", onClick: () => onOpenSession(ownerRun.sessionId), children: t("\u8FD4\u56DE\u8D1F\u8D23\u4EBA\u5BF9\u8BDD") })
        ] }),
        context?.reviewable && /* @__PURE__ */ (0, import_jsx_runtime24.jsxs)("section", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime24.jsx)(TextField, { label: t("\u9A8C\u6536\u610F\u89C1"), value: note, onChange: setNote, multiline: true, rows: 2 }),
          /* @__PURE__ */ (0, import_jsx_runtime24.jsxs)("div", { className: "wf-form-actions", children: [
            /* @__PURE__ */ (0, import_jsx_runtime24.jsx)("button", { className: "wf-button", disabled: busy || !note.trim(), onClick: () => void perform(() => reviewExecution(client, state, run, "rejected", note, crypto.randomUUID())), children: t("\u9000\u56DE\u4FEE\u6539") }),
            /* @__PURE__ */ (0, import_jsx_runtime24.jsxs)("button", { className: "wf-button wf-primary", disabled: busy, onClick: () => void perform(() => reviewExecution(client, state, run, "accepted", note, crypto.randomUUID())), children: [
              /* @__PURE__ */ (0, import_jsx_runtime24.jsx)(Icon, { name: "check", size: 14 }),
              t("\u9A8C\u6536\u901A\u8FC7")
            ] })
          ] })
        ] }),
        context?.current && !run.conversationWorkflow && /* @__PURE__ */ (0, import_jsx_runtime24.jsxs)("div", { className: "wf-form-actions", children: [
          flow && /* @__PURE__ */ (0, import_jsx_runtime24.jsxs)(import_jsx_runtime24.Fragment, { children: [
            /* @__PURE__ */ (0, import_jsx_runtime24.jsx)("button", { className: "wf-button", disabled: busy, onClick: () => void perform(() => controlFlow(flow.status === "paused" ? "resume" : "pause")), children: t(flow.status === "paused" ? "\u6062\u590D\u6267\u884C" : "\u6682\u505C\u540E\u7EED\u6B65\u9AA4") }),
            context.step?.status === "blocked" && /* @__PURE__ */ (0, import_jsx_runtime24.jsx)("button", { className: "wf-button", disabled: busy || (retry?.exhaustedIndex ?? -1) >= 0, onClick: () => void perform(() => controlFlow("retry")), children: retry && retry.targetIndex < retry.currentIndex ? t("\u9000\u56DE\u7B2C {number} \u6B65\u8FD4\u5DE5", { number: retry.targetIndex + 1 }) : t("\u91CD\u8BD5\u5F53\u524D\u6B65\u9AA4") }),
            /* @__PURE__ */ (0, import_jsx_runtime24.jsx)("button", { className: "wf-button wf-danger-text", disabled: busy, onClick: () => void perform(() => controlFlow("cancel")), children: t("\u53D6\u6D88\u6D41\u7A0B") })
          ] }),
          task && /* @__PURE__ */ (0, import_jsx_runtime24.jsxs)(import_jsx_runtime24.Fragment, { children: [
            ["blocked", "needs-revalidation", "cancelled"].includes(task.status) && /* @__PURE__ */ (0, import_jsx_runtime24.jsx)("button", { className: "wf-button", disabled: busy, onClick: () => void perform(() => controlTask("work.retryTask")), children: t("\u91CD\u65B0\u6267\u884C") }),
            !["accepted", "cancelled"].includes(task.status) && /* @__PURE__ */ (0, import_jsx_runtime24.jsx)("button", { className: "wf-button wf-danger-text", disabled: busy, onClick: () => void perform(() => controlTask("work.cancelTask")), children: t("\u53D6\u6D88\u4EFB\u52A1") })
          ] }),
          !run.workTaskId && !run.workflow && ["queued", "running", "blocked"].includes(run.status) && /* @__PURE__ */ (0, import_jsx_runtime24.jsx)("button", { className: "wf-button wf-danger-text", disabled: busy, onClick: () => void perform(() => client.cancelRun(run.id)), children: t("\u53D6\u6D88\u4EFB\u52A1") })
        ] })
      ] })
    ] })
  ] });
}
function Requirement({ title, items }) {
  return items.length ? /* @__PURE__ */ (0, import_jsx_runtime24.jsxs)(import_jsx_runtime24.Fragment, { children: [
    /* @__PURE__ */ (0, import_jsx_runtime24.jsx)("h4", { children: title }),
    /* @__PURE__ */ (0, import_jsx_runtime24.jsx)("ul", { children: items.map((item, index) => /* @__PURE__ */ (0, import_jsx_runtime24.jsx)("li", { children: item }, index)) })
  ] }) : null;
}

// src/ui/ConversationWorkflow.tsx
var import_react26 = require("react");

// src/ui/ConversationWorkflowDetails.tsx
var import_react25 = require("react");

// src/ui/ConversationWorkflowWiki.tsx
var import_react24 = require("react");
var import_jsx_runtime25 = require("react/jsx-runtime");
var targetIdentity = (target) => JSON.stringify([target.scope, target.projectId, target.employeeId, target.library, target.teamId]);
function ConversationWorkflowWiki({ client, target }) {
  const { t, errorMessage } = useI18n();
  const key = targetIdentity(target);
  const context = (0, import_react24.useMemo)(() => ({}), [client, key]);
  const [loaded, setLoaded] = (0, import_react24.useState)();
  const [revision, setRevision] = (0, import_react24.useState)(0);
  const generation = (0, import_react24.useRef)(0);
  const current2 = loaded?.context === context ? loaded : void 0;
  const library = current2?.view;
  const canRead = !!client.knowledgeLibrary && !!client.knowledgeWiki;
  (0, import_react24.useEffect)(() => {
    let active = true;
    const own = ++generation.current;
    setLoaded(void 0);
    if (canRead) void client.knowledgeLibrary(target).then((view) => {
      if (!active || generation.current !== own) return;
      if (targetIdentity(view.target) !== key) throw new Error("\u9879\u76EE\u77E5\u8BC6\u5E93\u4E0D\u5C5E\u4E8E\u5F53\u524D\u5DE5\u4F5C\u6D41");
      setLoaded({ context, view });
    }).catch((error) => {
      if (active && generation.current === own) setLoaded({ context, error });
    });
    return () => {
      active = false;
      generation.current++;
    };
  }, [client, key, context, revision, canRead]);
  return /* @__PURE__ */ (0, import_jsx_runtime25.jsx)("section", { className: "wf-conversation-wiki", "aria-label": t("\u9879\u76EE\u77E5\u8BC6\u5E93"), "aria-busy": canRead && !current2, children: !canRead ? /* @__PURE__ */ (0, import_jsx_runtime25.jsx)("p", { className: "wf-conversation-wiki-empty", role: "status", children: t("\u5F53\u524D\u8FDE\u63A5\u5C1A\u672A\u63D0\u4F9B\u9879\u76EE\u77E5\u8BC6\u6D4F\u89C8") }) : current2?.error ? /* @__PURE__ */ (0, import_jsx_runtime25.jsxs)("div", { className: "wf-conversation-wiki-empty", role: "alert", children: [
    /* @__PURE__ */ (0, import_jsx_runtime25.jsx)("p", { children: errorMessage(current2.error) }),
    /* @__PURE__ */ (0, import_jsx_runtime25.jsx)("button", { type: "button", onClick: () => setRevision((value) => value + 1), children: t("\u91CD\u8BD5") })
  ] }) : !library ? /* @__PURE__ */ (0, import_jsx_runtime25.jsx)("p", { className: "wf-conversation-wiki-empty", role: "status", children: t("\u6B63\u5728\u8BFB\u53D6\u9879\u76EE\u77E5\u8BC6\u5E93\u2026") }) : /* @__PURE__ */ (0, import_jsx_runtime25.jsxs)(import_jsx_runtime25.Fragment, { children: [
    library.enabled && library.status.error && /* @__PURE__ */ (0, import_jsx_runtime25.jsx)("p", { className: "wf-conversation-details-error", role: "alert", children: errorMessage(library.status.error) }),
    !library.enabled ? /* @__PURE__ */ (0, import_jsx_runtime25.jsx)("p", { className: "wf-conversation-wiki-empty", role: "status", children: t("\u56E2\u961F\u8D44\u6599\u5458\u5DF2\u505C\u7528\uFF0C\u4FDD\u7559\u7684\u77E5\u8BC6\u5F53\u524D\u4E0D\u53EF\u8BFB\u53D6\u3002") }) : !library.snapshot ? /* @__PURE__ */ (0, import_jsx_runtime25.jsx)("p", { className: "wf-conversation-wiki-empty", role: "status", children: t(library.sources.length ? "\u8D44\u6599\u5DF2\u6536\u5F55\uFF0C\u7B49\u5F85\u8D44\u6599\u5458\u6574\u7406\u540E\u663E\u793A Wiki\u3002" : "\u6682\u65E0\u9879\u76EE\u77E5\u8BC6\uFF0C\u8D44\u6599\u5458\u6574\u7406\u540E\u4F1A\u663E\u793A\u5728\u8FD9\u91CC\u3002") }) : /* @__PURE__ */ (0, import_jsx_runtime25.jsx)("div", { className: "wf-conversation-wiki-viewer", children: /* @__PURE__ */ (0, import_jsx_runtime25.jsx)(SharedWikiGraph, { client, target: library.target, library }, `${key}:${revision}`) })
  ] }) });
}

// src/ui/ConversationWorkflowDetails.tsx
var import_jsx_runtime26 = require("react/jsx-runtime");
var statusLabel = { pending: "\u672A\u5B8C\u6210", current: "\u5F53\u524D\u6B65\u9AA4", completed: "\u5DF2\u9A8C\u6536" };
var runLabel = { queued: "\u6392\u961F\u4E2D", running: "\u6267\u884C\u4E2D", blocked: "\u5DF2\u9000\u56DE", "awaiting-review": "\u5F85\u9A8C\u6536", succeeded: "\u5DF2\u9A8C\u6536", failed: "\u6267\u884C\u5931\u8D25", cancelled: "\u5DF2\u53D6\u6D88" };
var taskLabel = { draft: "\u8349\u7A3F", ready: "\u5F85\u5F00\u59CB", running: "\u6267\u884C\u4E2D", "awaiting-review": "\u5F85\u9A8C\u6536", accepted: "\u5DF2\u9A8C\u6536", blocked: "\u7B49\u5F85\u5904\u7406", "needs-revalidation": "\u9700\u91CD\u65B0\u9A8C\u8BC1", cancelled: "\u5DF2\u53D6\u6D88" };
var date2 = (at, locale) => {
  const parsed = new Date(at);
  return Number.isNaN(parsed.getTime()) ? at : parsed.toLocaleString(locale === "en" ? "en-US" : "zh-CN");
};
function ConversationWorkflowDetails(props) {
  const { t, locale, errorMessage } = useI18n();
  const dialog = (0, import_react25.useRef)(null);
  const content = (0, import_react25.useRef)(null);
  const tabs = (0, import_react25.useRef)(null);
  const tabId = (0, import_react25.useId)();
  const [loaded, setLoaded] = (0, import_react25.useState)();
  const details = loaded?.details;
  const [selection, setSelection] = (0, import_react25.useState)(() => props.initialRunId ? { runId: props.initialRunId } : {});
  const [wikiOpen, setWikiOpen] = (0, import_react25.useState)(false);
  const [loading, setLoading] = (0, import_react25.useState)(true);
  const [pending, setPending] = (0, import_react25.useState)(false);
  const [refreshVersion, setRefreshVersion] = (0, import_react25.useState)(0);
  const [error, setError] = (0, import_react25.useState)("");
  const [note, setNote] = (0, import_react25.useState)("");
  const generation = (0, import_react25.useRef)(0);
  (0, import_react25.useEffect)(() => {
    const node = dialog.current;
    const opener = document.activeElement;
    node?.showModal();
    return () => {
      node?.close();
      if (opener instanceof HTMLElement && opener.isConnected) opener.focus({ preventScroll: true });
    };
  }, []);
  (0, import_react25.useEffect)(() => {
    setNote("");
  }, [props.sessionId, loaded?.selection.stepId, loaded?.selection.runId, loaded?.selection.runVersion]);
  (0, import_react25.useEffect)(() => {
    const controller = new AbortController();
    const own = ++generation.current;
    setLoading(true);
    setError("");
    props.client.load(props.sessionId, selection, controller.signal).then((value) => {
      if (!controller.signal.aborted && own === generation.current) setLoaded({ details: value, selection: { ...selection } });
    }).catch((cause) => {
      if (!controller.signal.aborted && own === generation.current) setError(String(cause instanceof Error ? cause.message : cause));
    }).finally(() => {
      if (!controller.signal.aborted && own === generation.current) setLoading(false);
    });
    return () => {
      controller.abort();
      generation.current++;
    };
  }, [props.client, props.sessionId, selection, refreshVersion]);
  const step = details?.selectedStep;
  const rejectTarget = details?.steps.find((item) => item.id === step?.onRejectStepId && item.id !== step?.id);
  const acceptedDelivery = !loaded?.selection.runId && step?.status === "completed" ? step.acceptedDelivery : void 0;
  const delivery = details?.legacyDelivery ?? acceptedDelivery ?? step?.latestDelivery;
  const history = details?.legacyDelivery ? details.history.filter((item) => item.legacy) : step ? step.history ?? details?.history.filter((item) => item.stepId === step.id) ?? [] : [];
  const historyTotal = details?.legacyDelivery ? history.length : step?.historyTotal ?? history.length;
  const confirmedItems = !details?.legacyDelivery && delivery ? step?.confirmedItems?.filter((item) => item.runId === delivery.id && item.runVersion === delivery.version) ?? [] : [];
  (0, import_react25.useEffect)(() => {
    if (content.current) content.current.scrollTop = 0;
  }, [step?.id, delivery?.id]);
  const wikiTarget = details?.projectId && details.projectWiki ? {
    scope: "project",
    library: "team",
    projectId: details.projectId,
    ...details.projectWiki
  } : void 0;
  const canOpenWiki = !!wikiTarget && !!props.client.projectWikiClient;
  (0, import_react25.useEffect)(() => {
    if (details && !canOpenWiki) setWikiOpen(false);
  }, [details, canOpenWiki]);
  async function activate() {
    if (!step || pending || loading) return;
    setPending(true);
    setError("");
    try {
      if (await props.onActivate(step.id)) setSelection({ stepId: step.id });
      else setError("\u6B65\u9AA4\u672A\u5207\u6362\uFF0C\u8BF7\u5237\u65B0\u540E\u91CD\u8BD5");
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : String(cause));
    } finally {
      setPending(false);
    }
  }
  async function review(decision) {
    if (!details?.projectId || !delivery?.reviewable || pending || loading) return;
    if (decision === "rejected" && !note.trim()) {
      setError("\u8BF7\u586B\u5199\u9000\u56DE\u539F\u56E0");
      return;
    }
    setPending(true);
    setError("");
    try {
      const next = await props.client.review({
        projectId: details.projectId,
        sessionId: props.sessionId,
        instanceId: details.instanceId,
        instanceVersion: details.instanceVersion,
        stepId: delivery.stepId,
        runId: delivery.id,
        runVersion: delivery.version,
        decision,
        note: note.trim(),
        expectedRevision: details.revision
      });
      setLoaded({ details: next, selection: {} });
      setSelection({});
      setNote("");
      await props.onChanged();
    } catch (cause) {
      const message2 = cause instanceof Error ? cause.message : String(cause);
      try {
        setLoaded({ details: await props.client.load(props.sessionId, selection), selection: { ...selection } });
      } catch {
      }
      setError(message2);
    } finally {
      setPending(false);
    }
  }
  const inspect = (stepId, runId, runVersion) => setSelection({ stepId, ...runId ? { runId, runVersion } : {} });
  return /* @__PURE__ */ (0, import_jsx_runtime26.jsxs)("dialog", { ref: dialog, className: "wf-conversation-details", "aria-label": t("\u5DE5\u4F5C\u6D41\u8BE6\u60C5"), onCancel: (event) => {
    event.preventDefault();
    props.onClose();
  }, children: [
    /* @__PURE__ */ (0, import_jsx_runtime26.jsxs)("header", { children: [
      /* @__PURE__ */ (0, import_jsx_runtime26.jsx)("div", { children: /* @__PURE__ */ (0, import_jsx_runtime26.jsx)("h2", { children: details?.projectName ?? t("\u9879\u76EE\u8BE6\u60C5") }) }),
      /* @__PURE__ */ (0, import_jsx_runtime26.jsx)("div", { className: "wf-conversation-details-actions", children: /* @__PURE__ */ (0, import_jsx_runtime26.jsx)("button", { type: "button", "aria-label": t("\u5173\u95ED\u8BE6\u60C5"), onClick: props.onClose, children: /* @__PURE__ */ (0, import_jsx_runtime26.jsx)(Icon, { name: "close", size: 18 }) }) })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime26.jsxs)("div", { ref: tabs, className: "wf-conversation-details-tabs", role: "tablist", "aria-label": t("\u9879\u76EE\u8BE6\u60C5\u89C6\u56FE"), onKeyDown: (event) => {
      if (!["ArrowLeft", "ArrowRight", "Home", "End"].includes(event.key)) return;
      if (pending) return;
      event.preventDefault();
      const next = event.key === "Home" ? false : event.key === "End" ? canOpenWiki : canOpenWiki && !wikiOpen;
      setWikiOpen(next);
      tabs.current?.querySelectorAll('[role="tab"]')[next ? 1 : 0]?.focus();
    }, children: [
      /* @__PURE__ */ (0, import_jsx_runtime26.jsx)("button", { id: `${tabId}-workflow`, type: "button", role: "tab", "aria-selected": !wikiOpen, "aria-controls": `${tabId}-workflow-panel`, tabIndex: !wikiOpen ? 0 : -1, className: !wikiOpen ? "is-active" : "", onClick: () => setWikiOpen(false), children: t("\u5DE5\u4F5C\u6D41") }),
      /* @__PURE__ */ (0, import_jsx_runtime26.jsx)("button", { id: `${tabId}-wiki`, type: "button", role: "tab", "aria-selected": wikiOpen, "aria-controls": `${tabId}-wiki-panel`, tabIndex: wikiOpen ? 0 : -1, className: wikiOpen ? "is-active" : "", disabled: !canOpenWiki || pending, onClick: () => setWikiOpen(true), children: t("\u9879\u76EE\u77E5\u8BC6\u5E93") })
    ] }),
    wikiOpen && wikiTarget && props.client.projectWikiClient ? /* @__PURE__ */ (0, import_jsx_runtime26.jsx)("div", { id: `${tabId}-wiki-panel`, role: "tabpanel", "aria-labelledby": `${tabId}-wiki`, children: /* @__PURE__ */ (0, import_jsx_runtime26.jsx)(ConversationWorkflowWiki, { client: props.client.projectWikiClient, target: wikiTarget }) }) : /* @__PURE__ */ (0, import_jsx_runtime26.jsxs)("div", { id: `${tabId}-workflow-panel`, role: "tabpanel", "aria-labelledby": `${tabId}-workflow`, className: "wf-conversation-details-body", "aria-busy": loading || pending, children: [
      error && /* @__PURE__ */ (0, import_jsx_runtime26.jsxs)("p", { className: "wf-conversation-details-error", role: "alert", children: [
        /* @__PURE__ */ (0, import_jsx_runtime26.jsx)("span", { children: errorMessage(error) }),
        !pending && /* @__PURE__ */ (0, import_jsx_runtime26.jsx)("button", { type: "button", onClick: () => {
          if (selection.runId) {
            const stepId = selection.stepId ?? step?.id;
            setSelection(stepId ? { stepId } : {});
          } else setRefreshVersion((value) => value + 1);
        }, children: t("\u91CD\u8BD5") })
      ] }),
      !details && loading ? /* @__PURE__ */ (0, import_jsx_runtime26.jsx)("p", { role: "status", children: t("\u52A0\u8F7D\u8BE6\u60C5\u2026") }) : details && /* @__PURE__ */ (0, import_jsx_runtime26.jsxs)(import_jsx_runtime26.Fragment, { children: [
        details.unavailableReason && /* @__PURE__ */ (0, import_jsx_runtime26.jsx)("p", { role: "status", children: errorMessage(details.unavailableReason) }),
        /* @__PURE__ */ (0, import_jsx_runtime26.jsxs)("div", { className: "wf-conversation-details-layout", children: [
          details.steps.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime26.jsx)(WorkflowSteps, { steps: details.steps, selectedStepId: !details.legacyDelivery ? step?.id : void 0, disabled: pending, workflowName: details.name, onInspect: (id) => inspect(id) }),
          /* @__PURE__ */ (0, import_jsx_runtime26.jsxs)("div", { ref: content, className: "wf-conversation-details-content", children: [
            /* @__PURE__ */ (0, import_jsx_runtime26.jsx)("section", { className: "wf-conversation-details-section", "aria-label": t("\u6B65\u9AA4\u5185\u5BB9"), children: step && !details.legacyDelivery ? /* @__PURE__ */ (0, import_jsx_runtime26.jsxs)(import_jsx_runtime26.Fragment, { children: [
              /* @__PURE__ */ (0, import_jsx_runtime26.jsxs)("div", { className: "wf-conversation-details-step-heading", children: [
                /* @__PURE__ */ (0, import_jsx_runtime26.jsxs)("div", { children: [
                  /* @__PURE__ */ (0, import_jsx_runtime26.jsxs)("h4", { children: [
                    step.name,
                    /* @__PURE__ */ (0, import_jsx_runtime26.jsx)("span", { children: t(statusLabel[step.status]) })
                  ] }),
                  step.owner && /* @__PURE__ */ (0, import_jsx_runtime26.jsxs)("p", { children: [
                    t("\u8D1F\u8D23\u4EBA\uFF1A{name}", { name: step.owner.name }),
                    step.roster.length > 1 && /* @__PURE__ */ (0, import_jsx_runtime26.jsxs)(import_jsx_runtime26.Fragment, { children: [
                      " \xB7 ",
                      t("\u4E0B\u7EA7\uFF1A{names}", { names: step.roster.filter((person) => person.id !== step.owner.id).map((person) => person.name).join(locale === "en" ? ", " : "\u3001") })
                    ] })
                  ] })
                ] }),
                step.status !== "current" && /* @__PURE__ */ (0, import_jsx_runtime26.jsx)("button", { type: "button", disabled: pending || loading || details.busy || !!details.unavailableReason, onClick: () => void activate(), children: t("\u8BBE\u4E3A\u5F53\u524D") })
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime26.jsxs)("details", { className: "wf-conversation-details-instruction", children: [
                /* @__PURE__ */ (0, import_jsx_runtime26.jsx)("summary", { children: /* @__PURE__ */ (0, import_jsx_runtime26.jsx)("h3", { children: t("\u6B65\u9AA4\u5185\u5BB9") }) }),
                /* @__PURE__ */ (0, import_jsx_runtime26.jsx)("dl", { className: "wf-conversation-details-requirements", children: /* @__PURE__ */ (0, import_jsx_runtime26.jsxs)("div", { children: [
                  /* @__PURE__ */ (0, import_jsx_runtime26.jsx)("dt", { children: t("\u6B65\u9AA4\u8BF4\u660E") }),
                  /* @__PURE__ */ (0, import_jsx_runtime26.jsx)("dd", { children: step.instruction || t("\u672A\u8BBE\u7F6E") })
                ] }) })
              ] }, `${props.sessionId}:${details.instanceId}:${step.id}`),
              /* @__PURE__ */ (0, import_jsx_runtime26.jsxs)("div", { className: "wf-conversation-details-requirement-folds", children: [
                /* @__PURE__ */ (0, import_jsx_runtime26.jsxs)("details", { className: "wf-conversation-details-instruction", "data-requirement": "outputs", children: [
                  /* @__PURE__ */ (0, import_jsx_runtime26.jsx)("summary", { children: /* @__PURE__ */ (0, import_jsx_runtime26.jsx)("h3", { children: t("\u4EA4\u4ED8\u5185\u5BB9") }) }),
                  /* @__PURE__ */ (0, import_jsx_runtime26.jsx)(Requirements, { values: step.outputs })
                ] }),
                /* @__PURE__ */ (0, import_jsx_runtime26.jsxs)("details", { className: "wf-conversation-details-instruction", "data-requirement": "acceptance", children: [
                  /* @__PURE__ */ (0, import_jsx_runtime26.jsx)("summary", { children: /* @__PURE__ */ (0, import_jsx_runtime26.jsx)("h3", { children: t("\u9A8C\u6536\u6807\u51C6") }) }),
                  /* @__PURE__ */ (0, import_jsx_runtime26.jsx)(Requirements, { values: step.acceptanceCriteria })
                ] })
              ] }, `${props.sessionId}:${details.instanceId}:${step.id}:requirements`),
              rejectTarget && /* @__PURE__ */ (0, import_jsx_runtime26.jsx)("dl", { className: "wf-conversation-details-requirements", children: /* @__PURE__ */ (0, import_jsx_runtime26.jsxs)("div", { children: [
                /* @__PURE__ */ (0, import_jsx_runtime26.jsx)("dt", { children: t("\u9000\u56DE\u76EE\u6807") }),
                /* @__PURE__ */ (0, import_jsx_runtime26.jsx)("dd", { children: /* @__PURE__ */ (0, import_jsx_runtime26.jsx)("button", { type: "button", className: "wf-conversation-text-button", disabled: pending, onClick: () => inspect(rejectTarget.id), children: rejectTarget.name }) })
              ] }) }),
              !!details.tasksTotal && /* @__PURE__ */ (0, import_jsx_runtime26.jsxs)("details", { className: "wf-conversation-details-tasks", children: [
                /* @__PURE__ */ (0, import_jsx_runtime26.jsx)("summary", { children: t("\u5DF2\u89C4\u5212\u4EFB\u52A1 \xB7 {count}", { count: details.tasksTotal }) }),
                /* @__PURE__ */ (0, import_jsx_runtime26.jsx)("ul", { children: details.tasks.map((task) => /* @__PURE__ */ (0, import_jsx_runtime26.jsxs)("li", { children: [
                  /* @__PURE__ */ (0, import_jsx_runtime26.jsx)("span", { children: task.title }),
                  /* @__PURE__ */ (0, import_jsx_runtime26.jsxs)("small", { children: [
                    task.employeeName,
                    " \xB7 ",
                    t(taskLabel[task.status])
                  ] })
                ] }, task.id)) }),
                details.tasksTotal > details.tasks.length && /* @__PURE__ */ (0, import_jsx_runtime26.jsx)("p", { children: t("\u663E\u793A\u6700\u8FD1 {count} \u9879", { count: details.tasks.length }) })
              ] })
            ] }) : /* @__PURE__ */ (0, import_jsx_runtime26.jsxs)(import_jsx_runtime26.Fragment, { children: [
              /* @__PURE__ */ (0, import_jsx_runtime26.jsx)("h3", { children: t("\u6B65\u9AA4\u5185\u5BB9") }),
              /* @__PURE__ */ (0, import_jsx_runtime26.jsx)("p", { className: "wf-conversation-details-muted", children: t(details.legacyDelivery ? "\u5386\u53F2\u72EC\u7ACB\u4EA4\u4ED8" : "\u6682\u65E0\u53EF\u67E5\u770B\u7684\u6B65\u9AA4") })
            ] }) }),
            /* @__PURE__ */ (0, import_jsx_runtime26.jsxs)("section", { className: "wf-conversation-details-section", "aria-label": t("\u4EA4\u4ED8\u8BB0\u5F55"), children: [
              /* @__PURE__ */ (0, import_jsx_runtime26.jsxs)("h3", { children: [
                t("\u4EA4\u4ED8\u8BB0\u5F55"),
                /* @__PURE__ */ (0, import_jsx_runtime26.jsx)("span", { children: historyTotal })
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime26.jsx)(DeliveryHistory, { values: history, total: historyTotal, selectedRunId: delivery?.id, disabled: pending || loading, onInspect: (item) => item.stepId ? inspect(item.stepId, item.id, item.version) : setSelection({ runId: item.id, runVersion: item.version }) }),
              delivery ? /* @__PURE__ */ (0, import_jsx_runtime26.jsxs)("div", { className: "wf-conversation-delivery", "data-delivery-id": delivery.id, children: [
                /* @__PURE__ */ (0, import_jsx_runtime26.jsx)(DeliveryRecord, { value: delivery, onOpenSession: props.onOpenSession }),
                delivery.status === "awaiting-review" && /* @__PURE__ */ (0, import_jsx_runtime26.jsxs)("div", { className: "wf-conversation-review", children: [
                  /* @__PURE__ */ (0, import_jsx_runtime26.jsx)("textarea", { "aria-label": t("\u9A8C\u6536\u8BF4\u660E"), placeholder: t("\u9A8C\u6536\u8BF4\u660E\uFF08\u9000\u56DE\u65F6\u5FC5\u586B\uFF09"), rows: 2, value: note, disabled: pending, onChange: (event) => setNote(event.target.value) }),
                  /* @__PURE__ */ (0, import_jsx_runtime26.jsxs)("div", { children: [
                    delivery.reviewBlockedReason && /* @__PURE__ */ (0, import_jsx_runtime26.jsx)("span", { children: errorMessage(delivery.reviewBlockedReason) }),
                    /* @__PURE__ */ (0, import_jsx_runtime26.jsx)("button", { type: "button", className: "is-destructive", disabled: !delivery.reviewable || loading || pending, onClick: () => void review("rejected"), children: t("\u9000\u56DE") }),
                    /* @__PURE__ */ (0, import_jsx_runtime26.jsx)("button", { type: "button", disabled: !delivery.reviewable || loading || pending, onClick: () => void review("accepted"), children: t("\u9A8C\u6536\u901A\u8FC7") })
                  ] })
                ] })
              ] }) : /* @__PURE__ */ (0, import_jsx_runtime26.jsx)("p", { className: "wf-conversation-details-empty", role: "status", children: t("\u6B64\u6B65\u9AA4\u5C1A\u65E0\u4EA4\u4ED8\u8BB0\u5F55") })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime26.jsxs)("section", { className: "wf-conversation-details-section", "aria-label": t("\u4EA4\u4ED8\u6210\u679C"), children: [
              /* @__PURE__ */ (0, import_jsx_runtime26.jsx)("h3", { children: t("\u4EA4\u4ED8\u6210\u679C") }),
              /* @__PURE__ */ (0, import_jsx_runtime26.jsxs)("h4", { className: "wf-conversation-results-label", children: [
                t("\u6587\u6863"),
                /* @__PURE__ */ (0, import_jsx_runtime26.jsx)("span", { children: delivery?.artifacts.length ?? 0 })
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime26.jsx)(DeliveryArtifacts, { value: delivery }),
              /* @__PURE__ */ (0, import_jsx_runtime26.jsxs)("h4", { className: "wf-conversation-results-label", children: [
                t("\u786E\u5B9A\u4E8B\u9879"),
                /* @__PURE__ */ (0, import_jsx_runtime26.jsx)("span", { children: confirmedItems.length })
              ] }),
              confirmedItems.length ? /* @__PURE__ */ (0, import_jsx_runtime26.jsxs)(import_jsx_runtime26.Fragment, { children: [
                /* @__PURE__ */ (0, import_jsx_runtime26.jsx)("p", { className: "wf-conversation-results-provenance", children: t("\u6765\u81EA\u5DF2\u9A8C\u6536\u4EA4\u4ED8\u7684\u4E8B\u9879\u58F0\u660E") }),
                /* @__PURE__ */ (0, import_jsx_runtime26.jsx)("div", { className: "wf-conversation-confirmed-items", children: confirmedItems.map((item) => /* @__PURE__ */ (0, import_jsx_runtime26.jsxs)("details", { "data-confirmed-item-id": item.id, "data-source-artifact-id": item.sourceArtifactId, children: [
                  /* @__PURE__ */ (0, import_jsx_runtime26.jsx)("summary", { children: item.title }),
                  /* @__PURE__ */ (0, import_jsx_runtime26.jsx)("pre", { children: item.content }),
                  /* @__PURE__ */ (0, import_jsx_runtime26.jsxs)("p", { children: [
                    t("\u9A8C\u6536\u4EBA\uFF1A{name}", { name: item.reviewer }),
                    " \xB7 ",
                    /* @__PURE__ */ (0, import_jsx_runtime26.jsx)("time", { dateTime: item.acceptedAt, children: date2(item.acceptedAt, locale) })
                  ] }),
                  /* @__PURE__ */ (0, import_jsx_runtime26.jsx)("button", { type: "button", disabled: pending || loading, onClick: () => inspect(step.id, item.runId, item.runVersion), children: t("\u67E5\u770B\u5BF9\u5E94\u4EA4\u4ED8") })
                ] }, `${item.sourceArtifactId}:${item.id}`)) })
              ] }) : /* @__PURE__ */ (0, import_jsx_runtime26.jsx)("p", { className: "wf-conversation-details-empty", children: t("\u6682\u65E0\u5DF2\u9A8C\u6536\u7684\u4E8B\u9879\u58F0\u660E") })
            ] })
          ] })
        ] })
      ] })
    ] })
  ] });
}
function WorkflowSteps({ steps, selectedStepId, disabled, workflowName, onInspect }) {
  const { t, locale } = useI18n();
  const canvas = (0, import_react25.useRef)(null);
  const markerId = (0, import_react25.useId)().replaceAll(":", "");
  const routes = (0, import_react25.useMemo)(() => {
    const indices = new Map(steps.map((step, index) => [step.id, index]));
    const result = [];
    for (const [index, step] of steps.entries()) {
      const target = step.onRejectStepId ? indices.get(step.onRejectStepId) : void 0;
      if (target === void 0 || target === index) continue;
      const start = Math.min(index, target);
      const end = Math.max(index, target);
      let lane = 0;
      while (result.some((route) => route.lane === lane && start <= route.end && end >= route.start)) lane++;
      result.push({ from: step.id, to: steps[target].id, lane, start, end });
    }
    return result;
  }, [steps]);
  const gutter = routes.length ? 14 + (Math.max(...routes.map((route) => route.lane)) + 1) * 8 : 0;
  const [geometry, setGeometry] = (0, import_react25.useState)({ height: 0, nodes: {} });
  (0, import_react25.useLayoutEffect)(() => {
    const element = canvas.current;
    if (!element) return;
    const measure = () => {
      const bounds = element.getBoundingClientRect();
      const nodes = {};
      for (const node of element.querySelectorAll("[data-flow-node]")) {
        const point = node.getBoundingClientRect();
        nodes[node.dataset.flowNode] = { left: point.left - bounds.left, y: point.top - bounds.top + point.height / 2 };
      }
      const next = { height: Math.ceil(bounds.height), nodes };
      setGeometry((previous) => JSON.stringify(previous) === JSON.stringify(next) ? previous : next);
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(element);
    for (const button of element.querySelectorAll("button")) observer.observe(button);
    return () => observer.disconnect();
  }, [steps, locale, gutter]);
  return /* @__PURE__ */ (0, import_jsx_runtime26.jsxs)("nav", { className: "wf-conversation-details-flow", "aria-label": t("\u5DE5\u4F5C\u6D41\u7A0B"), "data-return-count": routes.length, children: [
    workflowName && /* @__PURE__ */ (0, import_jsx_runtime26.jsx)("div", { className: "wf-conversation-details-flow-title", children: workflowName }),
    /* @__PURE__ */ (0, import_jsx_runtime26.jsxs)("div", { ref: canvas, className: "wf-conversation-details-flow-canvas", style: { minWidth: gutter + 160 }, children: [
      geometry.height > 0 && routes.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime26.jsxs)("svg", { className: "wf-conversation-details-return-lines", height: geometry.height, "aria-hidden": "true", children: [
        /* @__PURE__ */ (0, import_jsx_runtime26.jsx)("defs", { children: /* @__PURE__ */ (0, import_jsx_runtime26.jsx)("marker", { id: markerId, markerWidth: "5", markerHeight: "5", refX: "4", refY: "2.5", orient: "auto", markerUnits: "userSpaceOnUse", children: /* @__PURE__ */ (0, import_jsx_runtime26.jsx)("path", { d: "M0 0L5 2.5L0 5Z" }) }) }),
        routes.map((route) => {
          const source = geometry.nodes[route.from];
          const target = geometry.nodes[route.to];
          if (!source || !target) return null;
          const x = gutter - 8 - route.lane * 8;
          return /* @__PURE__ */ (0, import_jsx_runtime26.jsx)("path", { "data-reject-from": route.from, "data-reject-to": route.to, d: `M ${source.left - 2} ${source.y} H ${x} V ${target.y} H ${target.left - 2}`, markerEnd: `url(#${markerId})` }, route.from);
        })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime26.jsx)("ol", { style: { paddingInlineStart: gutter }, children: steps.map((item, index) => {
        const target = steps.find((candidate) => candidate.id === item.onRejectStepId && candidate.id !== item.id);
        return /* @__PURE__ */ (0, import_jsx_runtime26.jsx)("li", { className: `is-${item.status}`, children: /* @__PURE__ */ (0, import_jsx_runtime26.jsxs)("button", { type: "button", "data-step-id": item.id, "aria-label": t("{number}. {name}\uFF0C{status}{owner}", { number: index + 1, name: item.name, status: t(statusLabel[item.status]), owner: item.employeeName ? t("\uFF0C\u8D1F\u8D23\u4EBA {name}", { name: item.employeeName }) : "" }) + (target ? t("\uFF1B\u9A8C\u6536\u4E0D\u5408\u683C\u9000\u56DE\u7B2C{number}\u6B65\uFF1A{name}", { number: steps.indexOf(target) + 1, name: target.name }) : ""), "aria-current": selectedStepId === item.id ? "true" : void 0, disabled, onClick: () => onInspect(item.id), children: [
          /* @__PURE__ */ (0, import_jsx_runtime26.jsx)("span", { className: `wf-conversation-details-node wf-conversation-workflow-dot is-${item.status}`, "data-flow-node": item.id, "aria-hidden": "true", children: /* @__PURE__ */ (0, import_jsx_runtime26.jsx)("span", { className: "wf-conversation-workflow-step-number", children: index + 1 }) }),
          /* @__PURE__ */ (0, import_jsx_runtime26.jsxs)("span", { className: "wf-conversation-details-step-copy", children: [
            /* @__PURE__ */ (0, import_jsx_runtime26.jsx)("span", { children: item.name }),
            /* @__PURE__ */ (0, import_jsx_runtime26.jsxs)("small", { children: [
              t(statusLabel[item.status]),
              item.employeeName && ` \xB7 ${item.employeeName}`
            ] })
          ] })
        ] }) }, item.id);
      }) })
    ] })
  ] });
}
function Requirements({ values }) {
  const { t } = useI18n();
  return values.length ? /* @__PURE__ */ (0, import_jsx_runtime26.jsx)("ul", { children: values.map((value, index) => /* @__PURE__ */ (0, import_jsx_runtime26.jsx)("li", { children: value }, index)) }) : /* @__PURE__ */ (0, import_jsx_runtime26.jsx)("span", { children: t("\u672A\u8BBE\u7F6E") });
}
function DeliveryHistory({ values, total, selectedRunId, disabled, onInspect }) {
  const { t, locale } = useI18n();
  return values.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime26.jsxs)(import_jsx_runtime26.Fragment, { children: [
    /* @__PURE__ */ (0, import_jsx_runtime26.jsx)("div", { className: "wf-conversation-delivery-history", children: values.map((item) => /* @__PURE__ */ (0, import_jsx_runtime26.jsxs)("button", { type: "button", "data-run-id": item.id, "aria-pressed": item.id === selectedRunId, disabled, onClick: () => onInspect(item), children: [
      /* @__PURE__ */ (0, import_jsx_runtime26.jsx)("span", { children: item.title }),
      /* @__PURE__ */ (0, import_jsx_runtime26.jsxs)("small", { children: [
        /* @__PURE__ */ (0, import_jsx_runtime26.jsx)("time", { dateTime: item.updatedAt, children: date2(item.updatedAt, locale) }),
        /* @__PURE__ */ (0, import_jsx_runtime26.jsx)("span", { children: t(runLabel[item.status]) })
      ] })
    ] }, item.id)) }),
    total > values.length && /* @__PURE__ */ (0, import_jsx_runtime26.jsx)("p", { className: "wf-conversation-details-muted", children: t("\u663E\u793A\u6700\u8FD1 {count} \u9879", { count: values.length }) })
  ] });
}
function DeliveryRecord({ value, onOpenSession }) {
  const { t, locale, errorMessage } = useI18n();
  return /* @__PURE__ */ (0, import_jsx_runtime26.jsxs)(import_jsx_runtime26.Fragment, { children: [
    /* @__PURE__ */ (0, import_jsx_runtime26.jsxs)("p", { className: "wf-conversation-delivery-meta", children: [
      /* @__PURE__ */ (0, import_jsx_runtime26.jsxs)("span", { children: [
        value.employeeName,
        " \xB7 ",
        t(runLabel[value.status])
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime26.jsx)("time", { dateTime: value.updatedAt, children: date2(value.updatedAt, locale) })
    ] }),
    value.error && /* @__PURE__ */ (0, import_jsx_runtime26.jsx)("p", { role: "status", children: errorMessage(value.error) }),
    /* @__PURE__ */ (0, import_jsx_runtime26.jsx)(ModelUsage, { usage: value.usage }),
    value.output && /* @__PURE__ */ (0, import_jsx_runtime26.jsxs)("details", { className: "wf-conversation-delivery-response", children: [
      /* @__PURE__ */ (0, import_jsx_runtime26.jsx)("summary", { children: t("\u4EA4\u4ED8\u56DE\u590D") }),
      /* @__PURE__ */ (0, import_jsx_runtime26.jsx)("pre", { children: value.output }),
      value.outputTruncated && /* @__PURE__ */ (0, import_jsx_runtime26.jsx)("p", { children: t("\u5F53\u524D\u663E\u793A\u90E8\u5206\u5185\u5BB9\uFF0C\u539F\u4EA4\u4ED8\u5171 {count} \u5B57\u7B26\u3002", { count: value.outputLength ?? value.output.length }) })
    ] }),
    value.acceptance && /* @__PURE__ */ (0, import_jsx_runtime26.jsxs)("p", { className: "wf-conversation-acceptance", children: [
      t(value.acceptance.decision === "accepted" ? "\u9A8C\u6536\u901A\u8FC7" : "\u5DF2\u9000\u56DE"),
      " \xB7 ",
      value.acceptance.reviewer,
      " \xB7 ",
      /* @__PURE__ */ (0, import_jsx_runtime26.jsx)("time", { dateTime: value.acceptance.at, children: date2(value.acceptance.at, locale) }),
      value.acceptance.note && /* @__PURE__ */ (0, import_jsx_runtime26.jsx)("span", { children: value.acceptance.note })
    ] }),
    value.sessionId && onOpenSession && /* @__PURE__ */ (0, import_jsx_runtime26.jsx)("button", { type: "button", onClick: () => onOpenSession(value.sessionId), children: t("\u6253\u5F00\u539F\u5BF9\u8BDD") })
  ] });
}
function DeliveryArtifacts({ value }) {
  const { t } = useI18n();
  return value?.artifacts.length ? /* @__PURE__ */ (0, import_jsx_runtime26.jsx)("div", { className: "wf-conversation-artifacts", children: value.artifacts.map((item) => /* @__PURE__ */ (0, import_jsx_runtime26.jsxs)("details", { "data-artifact-id": item.id, children: [
    /* @__PURE__ */ (0, import_jsx_runtime26.jsxs)("summary", { children: [
      /* @__PURE__ */ (0, import_jsx_runtime26.jsx)("span", { children: item.title }),
      item.path && /* @__PURE__ */ (0, import_jsx_runtime26.jsx)("code", { children: item.path })
    ] }),
    item.content !== void 0 ? /* @__PURE__ */ (0, import_jsx_runtime26.jsx)("pre", { children: item.content }) : /* @__PURE__ */ (0, import_jsx_runtime26.jsx)("p", { children: t("\u6B64\u6587\u4EF6\u6682\u65E0\u6587\u672C\u9884\u89C8\uFF0C\u8BF7\u5230\u539F\u5BF9\u8BDD\u67E5\u770B\u3002") }),
    item.contentTruncated && /* @__PURE__ */ (0, import_jsx_runtime26.jsx)("p", { children: t("\u5F53\u524D\u663E\u793A\u90E8\u5206\u5185\u5BB9\uFF0C\u539F\u5185\u5BB9\u5171 {count} \u5B57\u7B26\u3002", { count: item.contentLength ?? item.content?.length ?? 0 }) })
  ] }, item.id)) }) : /* @__PURE__ */ (0, import_jsx_runtime26.jsx)("p", { className: "wf-conversation-details-empty", children: t("\u672C\u6B21\u4EA4\u4ED8\u672A\u9644\u9636\u6BB5\u6587\u4EF6\u3002") });
}

// src/ui/conversation-workflow-layout.ts
var RADIUS = 14;
var LANE_SPACING = 5;
var MAX_LANES = 3;
var DRAW_PADDING = 1;
var CONTINUATION_LENGTH = 12;
var finiteSize = (value) => typeof value === "number" && Number.isFinite(value) ? Math.max(0, value) : 0;
var coordinate = (value) => Number(value.toFixed(3));
function selectConversationWorkflowWindow(total, width, currentIndex) {
  if (total <= 0) return { start: 0, count: 0, beforeWidth: 0, afterWidth: 0 };
  const available = finiteSize(width);
  const overflow = total * 88 > available;
  const count = Math.min(total, Math.max(1, Math.floor((available - (overflow ? 48 : 0)) / 88)));
  const current2 = Number.isFinite(currentIndex) ? Math.max(0, Math.min(total - 1, currentIndex)) : 0;
  const start = Math.max(0, Math.min(total - count, current2 - Math.floor((count - 1) / 2)));
  const gutter = overflow && available >= RADIUS * 2 + 48 ? 24 : 0;
  return { start, count, beforeWidth: gutter, afterWidth: gutter };
}
function layoutConversationWorkflow(input) {
  const width = finiteSize(input.width);
  const beforeWidth = Math.min(width, finiteSize(input.beforeWidth));
  const afterWidth = Math.min(width - beforeWidth, finiteSize(input.afterWidth));
  const selected = new Set(input.visibleIds);
  const unique = /* @__PURE__ */ new Map();
  input.steps.forEach((step, index) => {
    if (!unique.has(step.id)) unique.set(step.id, { step, index });
  });
  const visible = [...unique.values()].filter(({ step }) => selected.has(step.id));
  const available = width - beforeWidth - afterWidth;
  const nodeWidth = visible.length ? available / visible.length : 0;
  const nodes = nodeWidth >= RADIUS * 2 ? visible.map(({ step, index }, offset) => ({
    id: step.id,
    index,
    left: beforeWidth + offset * nodeWidth,
    width: nodeWidth,
    x: beforeWidth + (offset + 0.5) * nodeWidth,
    y: 0
  })) : [];
  const byId = new Map(nodes.map((node) => [node.id, node]));
  const height = 30;
  const reserveTop = 0;
  const offsetY = finiteSize(input.offsetY);
  const nodeY = 16 + offsetY;
  const contentHeight = input.showLabels === false ? 30 : 52;
  const aboveSpace = finiteSize(input.aboveSpace);
  const crownY = nodeY - RADIUS;
  const trackYForLane = (lane) => crownY - 6 - lane * LANE_SPACING;
  const laneCapacity = Math.max(0, Math.min(MAX_LANES, Math.floor((trackYForLane(0) + aboveSpace - DRAW_PADDING) / LANE_SPACING) + 1));
  const returns = [];
  for (const { step, index } of unique.values()) {
    const destination = step.onRejectStepId ? unique.get(step.onRejectStepId) : void 0;
    if (!destination || destination.index >= index) continue;
    returns.push({
      sourceId: step.id,
      targetId: destination.step.id,
      sourceIndex: index,
      targetIndex: destination.index,
      sourceName: step.name ?? step.id,
      targetName: destination.step.name ?? destination.step.id,
      visible: byId.has(step.id) && byId.has(destination.step.id),
      drawn: false
    });
  }
  const candidates = returns.filter((item) => item.visible).map((item) => {
    const source = byId.get(item.sourceId), target = byId.get(item.targetId);
    return { item, source, target, left: target.x, right: source.x, lane: -1 };
  }).sort((a, b) => a.left - b.left || a.right - b.right || a.item.sourceIndex - b.item.sourceIndex);
  const laneEnds = [];
  for (const candidate of candidates) {
    let lane = laneEnds.findIndex((end) => candidate.left >= end + 6);
    if (lane < 0 && laneEnds.length < laneCapacity) lane = laneEnds.length;
    if (lane < 0) continue;
    laneEnds[lane] = candidate.right;
    candidate.lane = lane;
    candidate.item.drawn = true;
  }
  nodes.forEach((node) => {
    node.y = nodeY;
  });
  const edges = [];
  for (const source of nodes) {
    const target = byId.get(input.steps[source.index + 1]?.id ?? "");
    if (!target || target.index !== source.index + 1) continue;
    edges.push({
      id: `sequence:${source.index}:${target.index}`,
      kind: "sequence",
      sourceId: source.id,
      targetId: target.id,
      sourceIndex: source.index,
      targetIndex: target.index,
      path: `M ${coordinate(source.x + RADIUS)} ${nodeY} H ${coordinate(target.x - RADIUS)}`
    });
  }
  const first = nodes[0], last = nodes.at(-1);
  const previous = first && input.steps[first.index - 1];
  if (first && previous && !byId.has(previous.id) && first.x - RADIUS > 0) {
    edges.push({
      id: `continuation:${first.index - 1}:${first.index}`,
      kind: "continuation",
      sourceId: previous.id,
      targetId: first.id,
      sourceIndex: first.index - 1,
      targetIndex: first.index,
      path: `M ${coordinate(Math.max(0, first.x - RADIUS - CONTINUATION_LENGTH))} ${nodeY} H ${coordinate(first.x - RADIUS)}`
    });
  }
  const next = last && input.steps[last.index + 1];
  if (last && next && !byId.has(next.id) && last.x + RADIUS < width) {
    edges.push({
      id: `continuation:${last.index}:${last.index + 1}`,
      kind: "continuation",
      sourceId: last.id,
      targetId: next.id,
      sourceIndex: last.index,
      targetIndex: last.index + 1,
      path: `M ${coordinate(last.x + RADIUS)} ${nodeY} H ${coordinate(Math.min(width, last.x + RADIUS + CONTINUATION_LENGTH))}`
    });
  }
  for (const { item, source, target, lane } of candidates) {
    if (lane < 0) continue;
    const trackY = coordinate(trackYForLane(lane));
    const sourceX = coordinate(source.x), targetX = coordinate(target.x), top = coordinate(crownY);
    const path = `M ${sourceX} ${top} V ${trackY + 1} Q ${sourceX} ${trackY} ${coordinate(source.x - 1)} ${trackY} H ${coordinate(target.x + 1)} Q ${targetX} ${trackY} ${targetX} ${trackY + 1} V ${top}`;
    edges.push({
      id: `reject:${item.sourceIndex}:${item.targetIndex}`,
      kind: "reject",
      sourceId: item.sourceId,
      targetId: item.targetId,
      sourceIndex: item.sourceIndex,
      targetIndex: item.targetIndex,
      lane,
      path
    });
  }
  const drawingTop = coordinate(Math.min(0, ...candidates.filter((item) => item.lane >= 0).map((item) => trackYForLane(item.lane) - DRAW_PADDING)));
  return {
    width,
    height,
    drawingTop,
    drawingHeight: coordinate(Math.max(height, contentHeight + offsetY) - drawingTop),
    contentHeight,
    reserveTop,
    offsetY,
    nodeY,
    nodeWidth: nodes.length ? nodeWidth : 0,
    nodes,
    edges,
    returns,
    overflowReturnCount: returns.filter((item) => item.visible && !item.drawn).length
  };
}

// src/ui/ConversationWorkflow.tsx
var import_jsx_runtime27 = require("react/jsx-runtime");
function useWorkflow({ sessionId, controller }) {
  const subscribe = (0, import_react26.useCallback)((listener) => controller.subscribe(sessionId, listener), [controller, sessionId]);
  const read = (0, import_react26.useCallback)(() => controller.read(sessionId), [controller, sessionId]);
  return (0, import_react26.useSyncExternalStore)(subscribe, read, read);
}
function ConversationWorkflowPicker(props) {
  const { t, errorMessage } = useI18n();
  const state = useWorkflow(props);
  const subscribeRecovery = (0, import_react26.useCallback)((listener) => props.recovery?.subscribe(listener) ?? (() => {
  }), [props.recovery]);
  const readRecovery = (0, import_react26.useCallback)(() => props.recovery?.read(props.sessionId), [props.recovery, props.sessionId]);
  const recoveryNotice = (0, import_react26.useSyncExternalStore)(subscribeRecovery, readRecovery, readRecovery);
  const { snapshot, loading, pending } = state;
  const error = state.error || snapshot?.unavailableReason;
  const [open, setOpen] = (0, import_react26.useState)(false);
  const [active, setActive] = (0, import_react26.useState)(0);
  const root = (0, import_react26.useRef)(null);
  const trigger = (0, import_react26.useRef)(null);
  const list3 = (0, import_react26.useRef)(null);
  const menuId = (0, import_react26.useId)();
  const choices = [{ id: "", name: t("\u65E0"), disabled: false, disabledReason: void 0 }, ...snapshot?.choices ?? []];
  const selected = snapshot?.workflowTemplateId ?? "";
  const workflowLabel = t("\u5DE5\u4F5C\u6D41\uFF1A{name}", { name: snapshot?.workflowName ?? t("\u65E0") });
  const busy = loading || pending || snapshot?.busy === true;
  const activityLabel = snapshot?.busy && snapshot.activity?.label ? t(snapshot.activity.label) : void 0;
  const close = (restore = false) => {
    setOpen(false);
    if (restore) trigger.current?.focus();
  };
  const show = () => {
    if (!snapshot?.projectId || busy) return;
    setActive(Math.max(0, choices.findIndex((choice) => choice.id === selected)));
    setOpen(true);
  };
  (0, import_react26.useEffect)(() => {
    setOpen(false);
  }, [props.sessionId, snapshot?.workflowEnabled]);
  (0, import_react26.useEffect)(() => {
    if (!open) return;
    list3.current?.focus();
    const outside = (event) => {
      if (event.target instanceof Node && !root.current?.contains(event.target)) setOpen(false);
    };
    document.addEventListener("pointerdown", outside, true);
    return () => document.removeEventListener("pointerdown", outside, true);
  }, [open]);
  (0, import_react26.useEffect)(() => {
    if (open) document.getElementById(`${menuId}-option-${active}`)?.scrollIntoView({ block: "nearest", inline: "nearest" });
  }, [active, open, menuId]);
  (0, import_react26.useEffect)(() => {
    if (active >= choices.length) setActive(Math.max(0, choices.length - 1));
  }, [active, choices.length]);
  const choose = async (index) => {
    const choice = choices[index];
    if (!choice || choice.disabled || busy) return;
    const changed = await props.controller.selectWorkflow(props.sessionId, choice.id || null);
    if (changed) close(true);
  };
  const onKeys = (event) => {
    if (event.key === "Escape") {
      event.preventDefault();
      event.stopPropagation();
      close(true);
      return;
    }
    if (event.key === "Tab") {
      close();
      return;
    }
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      void choose(active);
      return;
    }
    const delta = event.key === "ArrowDown" ? 1 : event.key === "ArrowUp" ? -1 : 0;
    if (!delta && event.key !== "Home" && event.key !== "End") return;
    event.preventDefault();
    const enabled = choices.map((choice, index) => ({ choice, index })).filter((item) => !item.choice.disabled).map((item) => item.index);
    if (event.key === "Home") setActive(enabled[0] ?? 0);
    else if (event.key === "End") setActive(enabled.at(-1) ?? 0);
    else setActive(enabled[(Math.max(0, enabled.indexOf(active)) + delta + enabled.length) % enabled.length] ?? 0);
  };
  const recoveryAlert = recoveryNotice && /* @__PURE__ */ (0, import_jsx_runtime27.jsxs)("span", { className: "wf-conversation-workflow-recovery", role: "alert", children: [
    /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("span", { children: errorMessage(recoveryNotice) }),
    /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("button", { type: "button", onClick: () => props.recovery?.retry(props.sessionId), children: t("\u5237\u65B0\u7EE7\u7EED") })
  ] });
  const continuationAlert = snapshot?.continuationError && /* @__PURE__ */ (0, import_jsx_runtime27.jsxs)("span", { className: "wf-conversation-workflow-recovery", role: "alert", children: [
    /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("span", { children: errorMessage(snapshot.continuationError) }),
    /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("button", { type: "button", onClick: () => void props.controller.refresh(props.sessionId), children: t("\u91CD\u8BD5") })
  ] });
  if (snapshot?.workflowEnabled === false) return recoveryAlert || continuationAlert ? /* @__PURE__ */ (0, import_jsx_runtime27.jsxs)("span", { className: "wf-conversation-employee-recovery", style: { position: "relative" }, children: [
    recoveryAlert,
    continuationAlert
  ] }) : null;
  if (!loading && !snapshot?.projectId && !error) return null;
  return /* @__PURE__ */ (0, import_jsx_runtime27.jsxs)("div", { ref: root, className: "wf-conversation-workflow-picker", onKeyDown: (event) => {
    if (open && event.key === "Escape") {
      event.preventDefault();
      event.stopPropagation();
      close(true);
    }
  }, children: [
    /* @__PURE__ */ (0, import_jsx_runtime27.jsxs)("button", { ref: trigger, type: "button", className: "wf-native-button wf-conversation-workflow-trigger", "aria-label": workflowLabel, "aria-haspopup": "listbox", "aria-expanded": open, "aria-controls": open ? menuId : void 0, disabled: busy || !snapshot?.projectId, title: activityLabel ? `${workflowLabel} \xB7 ${activityLabel}` : workflowLabel, onClick: () => open ? close() : show(), onKeyDown: (event) => {
      if (event.key === "ArrowDown" || event.key === "ArrowUp") {
        event.preventDefault();
        show();
      }
    }, children: [
      /* @__PURE__ */ (0, import_jsx_runtime27.jsx)(Icon, { name: "network", size: 16 }),
      /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("span", { role: activityLabel ? "status" : void 0, "aria-live": activityLabel ? "polite" : void 0, "data-stage": activityLabel ? snapshot?.activity?.stage : void 0, children: activityLabel ?? workflowLabel }),
      /* @__PURE__ */ (0, import_jsx_runtime27.jsx)(Icon, { name: "chevron", size: 12, className: "wf-conversation-workflow-chevron" })
    ] }),
    recoveryAlert,
    open && /* @__PURE__ */ (0, import_jsx_runtime27.jsxs)("div", { className: "wf-conversation-workflow-menu", children: [
      error && /* @__PURE__ */ (0, import_jsx_runtime27.jsxs)("div", { className: "wf-conversation-workflow-error", role: "alert", children: [
        errorMessage(error),
        /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("button", { type: "button", onClick: () => void props.controller.refresh(props.sessionId), children: t("\u91CD\u8BD5") })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("div", { id: menuId, ref: list3, className: "wf-conversation-workflow-options", role: "listbox", "aria-label": t("\u9879\u76EE\u5DE5\u4F5C\u6D41"), "aria-activedescendant": `${menuId}-option-${active}`, "aria-busy": pending, tabIndex: -1, onKeyDown: onKeys, children: choices.map((choice, index) => /* @__PURE__ */ (0, import_jsx_runtime27.jsxs)("div", { id: `${menuId}-option-${index}`, role: "option", "aria-selected": choice.id === selected, "aria-disabled": choice.disabled || pending, className: `wf-conversation-workflow-option${index === active ? " is-active" : ""}`, title: choice.disabledReason ? errorMessage(choice.disabledReason) : void 0, onPointerMove: () => {
        if (!choice.disabled) setActive(index);
      }, onClick: () => void choose(index), children: [
        /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("span", { children: choice.name }),
        choice.id === selected && /* @__PURE__ */ (0, import_jsx_runtime27.jsx)(Icon, { name: "check", size: 16 })
      ] }, choice.id)) })
    ] }),
    !open && error && /* @__PURE__ */ (0, import_jsx_runtime27.jsxs)("span", { className: "wf-conversation-workflow-error wf-conversation-workflow-inline-error", role: "alert", children: [
      /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("span", { children: errorMessage(error) }),
      /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("button", { type: "button", onClick: () => void props.controller.refresh(props.sessionId), children: t("\u91CD\u8BD5") })
    ] })
  ] });
}
function ConversationWorkflowSteps(props) {
  const { t, locale } = useI18n();
  const { snapshot, pending } = useWorkflow(props);
  const strip = (0, import_react26.useRef)(null);
  const alignmentProbe = (0, import_react26.useRef)(null);
  const [width, setWidth] = (0, import_react26.useState)(500);
  const [alignment, setAlignment] = (0, import_react26.useState)({ offsetY: 0, aboveSpace: 0, showLabels: false, contactLeft: 0, contactWidth: 0, labelOffsets: {} });
  const [detailsOpen, setDetailsOpen] = (0, import_react26.useState)(false);
  const arrowId = (0, import_react26.useId)().replace(/:/g, "");
  (0, import_react26.useEffect)(() => {
    setDetailsOpen(false);
  }, [props.sessionId, snapshot?.workflowTemplateId, snapshot?.workflowEnabled]);
  (0, import_react26.useEffect)(() => {
    if (!strip.current) return;
    const observer = new ResizeObserver((entries) => setWidth(entries[0]?.contentRect.width ?? 0));
    observer.observe(strip.current);
    return () => observer.disconnect();
  }, [snapshot?.workflowTemplateId]);
  (0, import_react26.useLayoutEffect)(() => {
    const nav = strip.current;
    const header = nav?.closest("header");
    if (!nav || !header) return;
    const measure = () => {
      const bounds = nav.getBoundingClientRect();
      const bar = nav.closest(".wf-conversation-workflow-bar");
      const headerBounds = header.getBoundingClientRect();
      let aboveSpace = Math.max(0, bounds.top - headerBounds.top - 1);
      let belowSpace = Math.max(0, headerBounds.bottom - bounds.bottom - 2);
      for (const control of header.querySelectorAll('button, a, input, select, textarea, [role="tab"], [contenteditable="true"]')) {
        if (bar?.contains(control)) continue;
        const box = control.getBoundingClientRect();
        if (!box.width || !box.height || box.right <= bounds.left || box.left >= bounds.right) continue;
        if (box.top < bounds.top) aboveSpace = Math.min(aboveSpace, bounds.top - box.bottom - 2);
        if (box.bottom > bounds.bottom) belowSpace = Math.min(belowSpace, box.top - bounds.bottom - 2);
      }
      const glyphBounds = (node) => {
        const range = document.createRange();
        range.selectNodeContents(node);
        return range.getBoundingClientRect();
      };
      const tab = [...header.querySelectorAll('[data-conversation-tabs] [role="tab"]')].reverse().find((node) => {
        const box = node.getBoundingClientRect();
        return box.width > 0 && box.height > 0 && node.textContent?.trim();
      });
      const probe = alignmentProbe.current;
      const target = tab && glyphBounds(tab);
      const currentOffset = Number(nav.dataset.offsetY) || 0;
      const desiredOffset = target && probe ? currentOffset + target.bottom - glyphBounds(probe).bottom : 0;
      const maxOffset = 30 + Math.max(0, belowSpace) - 52;
      const showLabels = !!target && maxOffset >= 0 && desiredOffset >= -0.5 && desiredOffset <= maxOffset + 0.5;
      const round = (value) => Math.round(value * 1e3) / 1e3;
      const offsetY = showLabels ? round(Math.max(0, Math.min(desiredOffset, maxOffset))) : 0;
      const labelOffsets = {};
      if (showLabels) for (const label of (bar ?? nav).querySelectorAll(".wf-conversation-workflow-step-label, .wf-conversation-workflow-contact")) {
        const previous = Number(label.dataset.offsetY) || 0;
        labelOffsets[label.dataset.stepId] = round(target.bottom - (glyphBounds(label).bottom - previous + offsetY - currentOffset));
      }
      const barBounds = bar?.getBoundingClientRect();
      const contentRight = headerBounds.right - Math.max(16, Number.parseFloat(getComputedStyle(header).paddingRight) || 0);
      let contactWidth = 0;
      const details = bar?.querySelector(".wf-conversation-workflow-details-trigger");
      const contactLeft = details ? glyphBounds(details).left : contentRight;
      contactWidth = Math.max(0, Math.min(220, contentRight - contactLeft));
      if (target) for (const control of header.querySelectorAll('button, a, input, select, textarea, [role="tab"]')) {
        if (bar?.contains(control)) continue;
        const box = control.getBoundingClientRect();
        if (box.width && box.height && box.right > contactLeft && box.left < contentRight && box.bottom > target.top && box.top < target.bottom) contactWidth = 0;
      }
      const next = { offsetY, aboveSpace: round(Math.max(0, aboveSpace)), showLabels, contactLeft: round(contactLeft - (barBounds?.left ?? contactLeft)), contactWidth: round(contactWidth), labelOffsets };
      setAlignment((previous) => JSON.stringify(previous) === JSON.stringify(next) ? previous : next);
    };
    const resize = new ResizeObserver(measure);
    resize.observe(nav);
    resize.observe(header);
    if (alignmentProbe.current) resize.observe(alignmentProbe.current);
    const content = new MutationObserver(measure);
    content.observe(header, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ["hidden", "aria-hidden"] });
    measure();
    return () => {
      resize.disconnect();
      content.disconnect();
    };
  }, [snapshot?.workflowTemplateId, snapshot?.currentStepId, snapshot?.steps, locale, width]);
  if (snapshot?.workflowEnabled === false || !snapshot?.workflowTemplateId || !snapshot.steps.length) return null;
  const total = snapshot.steps.length;
  const currentIndex = Math.max(0, snapshot.steps.findIndex((step) => step.id === snapshot.currentStepId));
  const { start, count, beforeWidth, afterWidth } = selectConversationWorkflowWindow(total, width, currentIndex);
  const visible = snapshot.steps.slice(start, start + count);
  const moreBefore = start > 0 && beforeWidth > 0;
  const moreAfter = start + count < total && afterWidth > 0;
  const graph = layoutConversationWorkflow({ steps: snapshot.steps, visibleIds: visible.map((step) => step.id), width, beforeWidth, afterWidth, offsetY: alignment.offsetY, aboveSpace: alignment.aboveSpace, showLabels: alignment.showLabels });
  const ownerName = snapshot.ownerName ?? snapshot.steps.find((step) => step.id === snapshot.currentStepId)?.employeeName;
  const activityLabel = snapshot.busy && snapshot.activity?.label ? t(snapshot.activity.label) : void 0;
  const contactLabel = activityLabel ? `${ownerName ? `${ownerName} \xB7 ` : ""}${activityLabel}` : ownerName ? t("{name}\u6B63\u5728\u5BF9\u63A5", { name: ownerName }) : void 0;
  const progressBusy = pending || snapshot.busy || snapshot.progressBusy || !!snapshot.unavailableReason;
  const returnDescription = (stepId) => {
    const destination = graph.returns.find((edge) => edge.sourceId === stepId);
    return destination ? t("\uFF1B\u9A8C\u6536\u4E0D\u5408\u683C\u9000\u56DE\u7B2C{number}\u6B65\uFF1A{name}", { number: destination.targetIndex + 1, name: destination.targetName }) : "";
  };
  return /* @__PURE__ */ (0, import_jsx_runtime27.jsxs)("div", { className: "wf-conversation-workflow-bar", children: [
    /* @__PURE__ */ (0, import_jsx_runtime27.jsxs)("nav", { ref: strip, className: "wf-conversation-workflow-steps", "data-graph": "true", "data-offset-y": graph.offsetY, "data-labels-visible": alignment.showLabels, style: { height: graph.height }, "aria-label": t("{name}\u6B65\u9AA4", { name: snapshot.workflowName ?? t("\u5DE5\u4F5C\u6D41") }), "aria-description": t("\u5B9E\u7EBF\u8868\u793A\u6B65\u9AA4\u987A\u5E8F\uFF0C\u865A\u7EBF\u8868\u793A\u9A8C\u6536\u4E0D\u5408\u683C\u65F6\u9000\u56DE\u3002"), "aria-busy": pending, children: [
      /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("span", { ref: alignmentProbe, className: "wf-conversation-workflow-alignment-probe", "aria-hidden": "true", style: { top: graph.offsetY + 33 }, children: "Ag\u56FD" }),
      /* @__PURE__ */ (0, import_jsx_runtime27.jsxs)("svg", { className: "wf-conversation-workflow-connections", style: { top: graph.drawingTop }, width: "100%", height: graph.drawingHeight, viewBox: `0 ${graph.drawingTop} ${Math.max(1, graph.width)} ${graph.drawingHeight}`, preserveAspectRatio: "none", "aria-hidden": "true", focusable: "false", children: [
        /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("defs", { children: /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("marker", { id: `${arrowId}-return`, markerWidth: "5", markerHeight: "5", refX: "5", refY: "2.5", orient: "auto", markerUnits: "userSpaceOnUse", children: /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("path", { d: "M 0 0 L 5 2.5 L 0 5 Z", fill: "currentColor" }) }) }),
        graph.edges.map((edge) => /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("path", { "data-kind": edge.kind, "data-source": edge.sourceId, "data-target": edge.targetId, d: edge.path, markerEnd: edge.kind === "reject" ? `url(#${arrowId}-return)` : void 0 }, edge.id))
      ] }),
      moreBefore && /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("span", { className: "wf-conversation-workflow-more is-before", role: "img", "aria-label": t("\u524D\u9762\u7701\u7565\u4E86{count}\u4E2A\u6B65\u9AA4", { count: start }), style: { top: graph.nodeY - 14, left: Math.max(0, (graph.nodes[0]?.x ?? 42) - 42) }, children: "\u2026" }),
      graph.nodes.map((node) => {
        const step = snapshot.steps[node.index];
        const labelOffset = alignment.labelOffsets[step.id] ?? 0;
        return /* @__PURE__ */ (0, import_jsx_runtime27.jsxs)("button", { type: "button", className: `wf-conversation-workflow-step is-${step.status}`, style: { top: graph.offsetY, left: node.left, width: node.width, height: graph.contentHeight, paddingTop: 2 }, "aria-current": step.status === "current" ? "step" : void 0, "aria-label": t("{number}. {name}\uFF0C{status}{owner}", { number: node.index + 1, name: step.name, status: t(step.status === "current" ? "\u5F53\u524D\u6B65\u9AA4" : step.status === "completed" ? "\u5DF2\u5B8C\u6210" : "\u672A\u5B8C\u6210"), owner: step.employeeName ? t("\uFF0C\u8D1F\u8D23\u4EBA {name}", { name: step.employeeName }) : "" }) + returnDescription(step.id), title: `${node.index + 1}. ${step.name}${step.employeeName ? ` \xB7 ${step.employeeName}` : ""}${returnDescription(step.id)}`, "aria-disabled": progressBusy, onClick: () => {
          if (!progressBusy) void props.controller.selectStep(props.sessionId, step.id);
        }, children: [
          /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("span", { className: "wf-conversation-workflow-dot", "aria-hidden": "true", children: /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("span", { className: "wf-conversation-workflow-step-number", children: node.index + 1 }) }),
          /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("span", { className: "wf-conversation-workflow-step-label", "data-step-id": step.id, "data-offset-y": labelOffset, style: { transform: `translateY(${labelOffset}px)` }, children: step.name })
        ] }, step.id);
      }),
      moreAfter && /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("span", { className: "wf-conversation-workflow-more is-after", role: "img", "aria-label": t("\u540E\u9762\u7701\u7565\u4E86{count}\u4E2A\u6B65\u9AA4", { count: total - start - count }), style: { top: graph.nodeY - 14, left: Math.min(Math.max(0, width - 16), (graph.nodes.at(-1)?.x ?? width - 42) + 26) }, children: "\u2026" })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("button", { type: "button", className: "wf-conversation-workflow-details-trigger", style: { transform: `translate(min(0px, calc(${(graph.nodes.at(-1)?.x ?? width) + 50 - width}px - var(--wf-workflow-gap))), ${graph.nodeY - graph.height / 2}px)` }, title: graph.overflowReturnCount ? t("\u8FD8\u6709{count}\u6761\u9000\u56DE\u8FDE\u7EBF\uFF0C\u53EF\u5728\u8BE6\u60C5\u67E5\u770B\u3002", { count: graph.overflowReturnCount }) : void 0, disabled: !props.detailsClient, onClick: () => setDetailsOpen(true), children: t("\u8BE6\u60C5") }),
    contactLabel && /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("span", { className: "wf-conversation-workflow-contact", "data-step-id": "$contact", "data-offset-y": alignment.labelOffsets.$contact ?? 0, "data-visible": alignment.showLabels && alignment.contactWidth >= 60, style: { left: alignment.contactLeft, width: alignment.contactWidth, top: graph.offsetY + 33, transform: `translateY(${alignment.labelOffsets.$contact ?? 0}px)` }, title: contactLabel, "aria-live": "polite", children: contactLabel }),
    detailsOpen && props.detailsClient && /* @__PURE__ */ (0, import_jsx_runtime27.jsx)(ConversationWorkflowDetails, { sessionId: props.sessionId, client: props.detailsClient, onClose: () => setDetailsOpen(false), onChanged: () => props.controller.refresh(props.sessionId), onActivate: (stepId) => props.controller.selectStep(props.sessionId, stepId), onOpenSession: (sessionId) => {
      setDetailsOpen(false);
      props.onOpenSession?.(sessionId);
    } })
  ] });
}

// src/ui/ConversationEmployee.tsx
var import_react27 = require("react");
var import_react_dom = require("react-dom");
var import_jsx_runtime28 = require("react/jsx-runtime");
function ConversationEmployeeMenu({ snapshot, active, pending, menuId, error, listRef, onActive, onChoose, onKeys, onRefresh }) {
  const { t, errorMessage } = useI18n();
  const disabled = pending || snapshot.busy;
  const selected = snapshot.conversationEmployee?.employeeId;
  return /* @__PURE__ */ (0, import_jsx_runtime28.jsxs)("div", { className: "wf-conversation-employee-menu", children: [
    /* @__PURE__ */ (0, import_jsx_runtime28.jsxs)("div", { id: menuId, ref: listRef, className: "wf-conversation-employee-options", role: "listbox", "aria-label": t("\u9009\u62E9\u5BF9\u8BDD\u5458\u5DE5"), "aria-activedescendant": `${menuId}-option-${active}`, "aria-busy": pending, tabIndex: 0, onKeyDown: onKeys, children: [
      /* @__PURE__ */ (0, import_jsx_runtime28.jsxs)("div", { id: `${menuId}-option-0`, role: "option", "aria-selected": !snapshot.conversationEmployee, "aria-disabled": disabled, className: `wf-conversation-employee-option${active === 0 ? " is-active" : ""}`, onPointerMove: () => onActive(0), onClick: () => onChoose(0), children: [
        /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("span", { children: t("\u65E0") }),
        !snapshot.conversationEmployee && /* @__PURE__ */ (0, import_jsx_runtime28.jsx)(Icon, { name: "check", size: 14 })
      ] }),
      snapshot.choices.map((choice, index) => /* @__PURE__ */ (0, import_jsx_runtime28.jsxs)("div", { id: `${menuId}-option-${index + 1}`, role: "option", "aria-selected": choice.kind === "employee" && choice.id === selected, "aria-disabled": disabled, className: `wf-conversation-employee-option${active === index + 1 ? " is-active" : ""}`, onPointerMove: () => onActive(index + 1), onClick: () => onChoose(index + 1), children: [
        /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("span", { children: choice.name }),
        choice.kind === "employee" && choice.id === selected && /* @__PURE__ */ (0, import_jsx_runtime28.jsx)(Icon, { name: "check", size: 14 })
      ] }, `${choice.kind}:${choice.id}`))
    ] }),
    (error || snapshot.unavailableReason) && /* @__PURE__ */ (0, import_jsx_runtime28.jsxs)("div", { className: "wf-conversation-employee-error", role: "alert", children: [
      /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("span", { children: errorMessage(error || snapshot.unavailableReason) }),
      error && /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("button", { type: "button", onClick: onRefresh, children: t("\u91CD\u8BD5") })
    ] })
  ] });
}
function ConversationEmployee({ sessionId, controller }) {
  const { t, locale } = useI18n();
  const subscribe = (0, import_react27.useCallback)((listener) => controller.subscribe(sessionId, listener), [controller, sessionId]);
  const read = (0, import_react27.useCallback)(() => controller.read(sessionId), [controller, sessionId]);
  const { snapshot, loading, pending, error } = (0, import_react27.useSyncExternalStore)(subscribe, read, read);
  const seat = (0, import_react27.useRef)(null), popup = (0, import_react27.useRef)(null);
  const root = (0, import_react27.useRef)(null), trigger = (0, import_react27.useRef)(null), label = (0, import_react27.useRef)(null), list3 = (0, import_react27.useRef)(null);
  const [open, setOpen] = (0, import_react27.useState)(false), [active, setActive] = (0, import_react27.useState)(0);
  const [placement, setPlacement] = (0, import_react27.useState)({ top: 0, left: 0, width: 220, popupLeft: 0, popupTop: 28, aligned: false, ready: false });
  const menuId = (0, import_react27.useId)();
  const busy = loading || pending || snapshot?.busy === true;
  const contains = (node) => node instanceof Node && Boolean(root.current?.contains(node) || popup.current?.contains(node));
  const reveal = (index) => {
    const container = list3.current, option = container?.children.item(index);
    if (!container || !option) return;
    const viewport = container.getBoundingClientRect(), row = option.getBoundingClientRect();
    if (row.top < viewport.top) container.scrollTop += row.top - viewport.top;
    else if (row.bottom > viewport.bottom) container.scrollTop += row.bottom - viewport.bottom;
  };
  const close = (restore = false) => {
    setOpen(false);
    if (restore) trigger.current?.focus();
  };
  const show = () => {
    if (!snapshot?.enabled) return;
    setActive(Math.max(0, snapshot.choices.findIndex((choice) => choice.kind === "employee" && choice.id === snapshot.conversationEmployee?.employeeId) + 1));
    setOpen(true);
  };
  (0, import_react27.useEffect)(() => {
    setOpen(false);
  }, [sessionId, snapshot?.enabled]);
  (0, import_react27.useEffect)(() => {
    if (!open) return;
    list3.current?.focus({ preventScroll: true });
    reveal(active);
    const outside = (event) => {
      if (!contains(event.target)) setOpen(false);
    };
    document.addEventListener("pointerdown", outside, true);
    return () => document.removeEventListener("pointerdown", outside, true);
  }, [open]);
  (0, import_react27.useEffect)(() => {
    if (snapshot && active > snapshot.choices.length) setActive(0);
  }, [active, snapshot?.choices.length]);
  (0, import_react27.useLayoutEffect)(() => {
    const anchor = seat.current, header = anchor?.closest("header");
    if (!anchor || !header) return;
    const glyph = (node) => {
      const range = document.createRange();
      range.selectNodeContents(node);
      return range.getBoundingClientRect();
    };
    const measure = () => {
      if (!root.current || !label.current || !trigger.current) return;
      const bounds = anchor.getBoundingClientRect(), headerBounds = header.getBoundingClientRect();
      if (!bounds.width || !bounds.height || !headerBounds.width || !headerBounds.height || anchor.closest('[hidden], [aria-hidden="true"], [inert]') || getComputedStyle(anchor).visibility !== "visible") {
        setOpen(false);
        setPlacement((previous) => previous.ready ? { ...previous, ready: false } : previous);
        return;
      }
      const tab = [...header.querySelectorAll('[data-conversation-tabs] [role="tab"]')].reverse().find((node) => {
        const rect = node.getBoundingClientRect();
        return rect.width && rect.height && node.textContent?.trim();
      });
      const viewportWidth = document.documentElement.clientWidth || window.innerWidth;
      const contentRight = Math.min(viewportWidth - 16, headerBounds.right - Math.max(16, Number.parseFloat(getComputedStyle(header).paddingRight) || 0));
      let left = bounds.left + 4, width = Math.min(220, contentRight - left), top = bounds.top, aligned = false;
      if (tab) {
        const target = glyph(tab), textOffset = glyph(label.current).bottom - trigger.current.getBoundingClientRect().top;
        top = target.bottom - textOffset;
        aligned = top >= headerBounds.top && top + trigger.current.offsetHeight <= headerBounds.bottom - 1;
        if (aligned) for (const control of header.querySelectorAll('button, a, input, select, textarea, [role="tab"]')) {
          const box = control.getBoundingClientRect();
          if (box.width && box.height && box.right > left && box.left < contentRight && box.bottom > target.top && box.top < target.bottom) width = 0;
        }
      }
      if (!aligned || width < 80) {
        top = bounds.top;
        left = bounds.left;
        width = Math.min(220, bounds.width);
        aligned = false;
      }
      width = Math.max(1, Math.min(width, viewportWidth - 16));
      left = Math.max(8, Math.min(left, viewportWidth - width - 8));
      const popupWidth = Math.min(viewportWidth - 32, viewportWidth <= 720 ? 220 : 240);
      const popupLeft = Math.max(16, Math.min(viewportWidth - popupWidth - 16, left + width - popupWidth));
      const next = { top, left, width, popupLeft, popupTop: Math.max(top + 28, headerBounds.bottom + 4), aligned, ready: true };
      setPlacement((previous) => JSON.stringify(previous) === JSON.stringify(next) ? previous : next);
    };
    const resize = new ResizeObserver(measure);
    resize.observe(anchor);
    resize.observe(header);
    const content = new MutationObserver(measure);
    content.observe(header, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ["hidden", "aria-hidden"] });
    const visibility = new MutationObserver(measure);
    for (let parent = anchor.parentElement; parent; parent = parent.parentElement) visibility.observe(parent, { attributes: true, attributeFilter: ["hidden", "aria-hidden", "inert", "class", "style"] });
    window.addEventListener("resize", measure);
    document.addEventListener("scroll", measure, true);
    measure();
    return () => {
      resize.disconnect();
      content.disconnect();
      visibility.disconnect();
      window.removeEventListener("resize", measure);
      document.removeEventListener("scroll", measure, true);
    };
  }, [snapshot?.enabled, snapshot?.conversationEmployee?.employeeId, snapshot?.employee?.name, locale]);
  if (!snapshot?.enabled) return null;
  const binding = snapshot.conversationEmployee;
  const name = snapshot.employee?.name;
  const text = binding ? name || t("\u5E38\u9A7B\u5458\u5DE5\u4E0D\u53EF\u7528") : t("\u9009\u62E9\u5BF9\u8BDD\u5458\u5DE5");
  const choose = async (index) => {
    if (busy) return;
    const choice = snapshot.choices[index - 1];
    if (choice?.kind === "employee" && binding?.employeeId === choice.id && binding.mode === "execute") {
      close(true);
      return;
    }
    const changed = index === 0 ? !binding || await controller.clear(sessionId) : choice && await controller.select(sessionId, choice, "execute");
    if (changed) close(true);
  };
  const onKeys = (event) => {
    if (event.key === "Escape") {
      event.preventDefault();
      event.stopPropagation();
      close(true);
      return;
    }
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      void choose(active);
      return;
    }
    const delta = event.key === "ArrowDown" ? 1 : event.key === "ArrowUp" ? -1 : 0;
    if (!delta && event.key !== "Home" && event.key !== "End") return;
    event.preventDefault();
    const count = snapshot.choices.length + 1;
    const next = event.key === "Home" ? 0 : event.key === "End" ? count - 1 : (active + delta + count) % count;
    setActive(next);
    reveal(next);
  };
  const onEscape = (event) => {
    if (event.key === "Escape" && open) {
      event.preventDefault();
      event.stopPropagation();
      close(true);
    }
  };
  const onBlur = (event) => {
    if (!contains(event.relatedTarget)) setOpen(false);
  };
  const controls = /* @__PURE__ */ (0, import_jsx_runtime28.jsxs)(import_jsx_runtime28.Fragment, { children: [
    /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("div", { ref: root, className: "wf-conversation-employee", "data-contact-aligned": placement.aligned, style: { top: placement.top, left: placement.left, width: placement.width, visibility: placement.ready ? "visible" : "hidden" }, onKeyDown: onEscape, onBlur, children: /* @__PURE__ */ (0, import_jsx_runtime28.jsxs)("button", { ref: trigger, type: "button", className: "wf-conversation-employee-trigger", "aria-label": text, "aria-haspopup": "listbox", "aria-expanded": open, "aria-controls": open ? menuId : void 0, "aria-busy": pending, title: text, onClick: () => open ? close() : show(), onKeyDown: (event) => {
      if (event.key === "ArrowDown" || event.key === "ArrowUp") {
        event.preventDefault();
        show();
      }
    }, children: [
      /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("span", { ref: label, children: text }),
      /* @__PURE__ */ (0, import_jsx_runtime28.jsx)(Icon, { name: "chevron", size: 12 })
    ] }) }),
    open && /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("div", { ref: popup, id: `${menuId}-dialog`, className: "wf-conversation-employee-popup", style: { top: placement.popupTop, left: placement.popupLeft }, onKeyDown: onEscape, onBlur, children: /* @__PURE__ */ (0, import_jsx_runtime28.jsx)(ConversationEmployeeMenu, { snapshot, active, pending, menuId, error, listRef: list3, onActive: setActive, onChoose: (index) => void choose(index), onKeys, onRefresh: () => void controller.refresh(sessionId) }) })
  ] });
  return /* @__PURE__ */ (0, import_jsx_runtime28.jsxs)(import_jsx_runtime28.Fragment, { children: [
    /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("div", { ref: seat, className: "wf-conversation-employee-seat", style: { width: placement.aligned ? 32 : 220 } }),
    typeof document === "undefined" ? controls : (0, import_react_dom.createPortal)(controls, document.body)
  ] });
}

// src/domain/conversation-session.ts
function isLegacyStandaloneRun(run) {
  return !run.parentRunId && !run.conversationWorkflow && !run.conversationEmployee && !run.workflow && !run.workTaskId;
}

// src/client/api.ts
var API_PREFIX = "/digital-workers/api";
async function request(path, body, signal) {
  const response = await fetch(`${API_PREFIX}${path}`, {
    method: body === void 0 ? "GET" : "POST",
    credentials: "same-origin",
    signal,
    headers: { "Accept": "application/json", ...body === void 0 ? {} : { "Content-Type": "application/json", "X-DSH-Graph-Horses": "1" } },
    ...body === void 0 ? {} : { body: JSON.stringify(body) }
  });
  if (!response.ok) {
    const result = await response.json().catch(() => void 0);
    signal?.throwIfAborted();
    const error = typeof result?.error === "string" ? result.error : result?.error?.message;
    throw Object.assign(new Error(error || result?.message || `\u8BF7\u6C42\u5931\u8D25 (${response.status})`), { status: response.status });
  }
  return response.json();
}
function waitForRetry(delayMs, signal) {
  return new Promise((done, reject) => {
    signal.throwIfAborted();
    const cancel = () => {
      clearTimeout(timer);
      reject(signal.reason);
    };
    const timer = setTimeout(() => {
      signal.removeEventListener("abort", cancel);
      done();
    }, delayMs);
    signal.addEventListener("abort", cancel, { once: true });
  });
}
async function readHandoffSessions(signal) {
  for (let attempt = 0; ; attempt++) {
    signal.throwIfAborted();
    try {
      const ids = await request("/handoff-sessions", void 0, signal);
      if (!Array.isArray(ids) || !ids.every((id) => typeof id === "string" && id)) throw new Error("\u5458\u5DE5\u4F1A\u8BDD\u72B6\u6001\u65E0\u6548");
      return ids;
    } catch (error) {
      signal.throwIfAborted();
      const status = error?.status;
      if (attempt >= 2 || !(error instanceof TypeError || status === 404 || status === 408 || status && status >= 500)) throw error;
      await waitForRetry(200 * (attempt + 1), signal);
    }
  }
}
function createWorkforceClient(options = {}) {
  const command = async (action, payload, mutationOptions) => {
    const result = await request("/command", { action, payload, options: mutationOptions });
    options.onChange?.();
    return result;
  };
  return {
    reorderLibrary: (input, opts) => command("library.reorder", input, opts),
    generateEmployeeRole: (input, signal) => request("/employee-role-draft", input, signal),
    ...options.onOpenNativePlugins ? { openNativePlugins: options.onOpenNativePlugins } : {},
    knowledgeLibrary: (target) => {
      const query = new URLSearchParams();
      for (const [key, value] of Object.entries(target)) if (value !== void 0) query.set(key, value);
      return request(`/knowledge?${query}`);
    },
    updateKnowledgeArchivePolicy: async (input) => {
      const result = await request("/knowledge/archive-policy", input);
      options.onChange?.();
      return result;
    },
    knowledgeWiki: (target) => {
      const query = new URLSearchParams();
      for (const [key, value] of Object.entries(target)) if (value !== void 0) query.set(key, value);
      return request(`/knowledge/wiki?${query}`);
    },
    knowledgeSource: async (target, sourceId, version) => {
      const query = new URLSearchParams({ layer: "A", id: sourceId, version: String(version) });
      for (const [key, value] of Object.entries(target)) if (value !== void 0) query.set(key, value);
      return (await request(`/knowledge?${query}`)).document;
    },
    uploadKnowledge: async (input) => {
      const result = await request("/knowledge/upload", input);
      options.onChange?.();
      return result;
    },
    removeKnowledge: async (input) => {
      const result = await request("/knowledge/remove", input);
      options.onChange?.();
      return result;
    },
    workCommand: (action, payload, opts) => command(action, payload, opts),
    listCapabilities: (projectId) => request(`/capabilities${projectId ? `?projectId=${encodeURIComponent(projectId)}` : ""}`),
    snapshot: (signal) => request("/state", void 0, signal),
    listModels: () => request("/models"),
    saveEmployeeConfiguration: (input, opts) => command("employee.configuration.save", input, opts),
    saveTeam: (input, opts) => command("team.save", input, opts),
    saveWorkflowTemplate: (input, opts) => command("workflow.template.save", input, opts),
    deleteWorkflowTemplate: (id, opts) => command("workflow.template.delete", { id }, opts),
    saveSettingsBundle: (bundle, opts) => command("settings.bundle.save", { bundle }, opts),
    controlWorkflow: (input) => command("workflow.control", input),
    archiveTemplate: (id, opts) => command("template.archive", { id }, opts),
    deleteTeam: (id, opts) => command("team.delete", { id }, opts),
    cancelRun: (id, opts) => command("run.cancel", { id }, opts),
    reviewRun: (id, input, opts) => command("run.review", { id, input }, opts)
  };
}
async function startEmployeeRun(input) {
  return (await request("/run", input)).run;
}
function issueEmployeeMentionTicket(input, signal) {
  return request("/conversation-employee/mention-ticket", input, signal);
}

// src/client/mentions.ts
var referencePrefix = "graph-horses-employee:";
function parseReference(ref) {
  if (!ref.startsWith(referencePrefix)) throw new Error("\u5458\u5DE5\u5F15\u7528\u65E0\u6548\uFF0C\u8BF7\u91CD\u65B0\u9009\u62E9\u5458\u5DE5");
  let value;
  try {
    value = JSON.parse(decodeURIComponent(ref.slice(referencePrefix.length)));
  } catch {
    throw new Error("\u5458\u5DE5\u5F15\u7528\u65E0\u6548\uFF0C\u8BF7\u91CD\u65B0\u9009\u62E9\u5458\u5DE5");
  }
  if (!value || typeof value !== "object" || Array.isArray(value)) throw new Error("\u5458\u5DE5\u5F15\u7528\u65E0\u6548\uFF0C\u8BF7\u91CD\u65B0\u9009\u62E9\u5458\u5DE5");
  const input = value;
  if (typeof input.sessionId !== "string" || !input.sessionId || typeof input.alias !== "string" || !input.alias || typeof input.employeeId === "string" === (typeof input.templateId === "string") || !Object.keys(input).every((key) => ["sessionId", "alias", "employeeId", "templateId"].includes(key))) throw new Error("\u5458\u5DE5\u5F15\u7528\u65E0\u6548\uFF0C\u8BF7\u91CD\u65B0\u9009\u62E9\u5458\u5DE5");
  return input;
}
var employeeMentionMarkerDisplayRule = {
  id: "graph-horses-employee-marker",
  order: -100,
  match(text, from) {
    const pattern = /<graph-horses-employee:[a-f0-9]{32}>[ ]?/g;
    pattern.lastIndex = from;
    const match = pattern.exec(text);
    return match ? { id: "text", start: match.index, end: match.index + match[0].length, data: { text: match[0], display: "" } } : void 0;
  }
};
function createEmployeeMentionSource(deps) {
  const t = deps.translate ?? ((message2, values = {}) => message2.replace(/\{(\w+)\}/g, (token, name) => Object.hasOwn(values, name) ? String(values[name]) : token));
  const snapshots = /* @__PURE__ */ new Map();
  const isChatTarget = (target) => target.kind === "template" || target.standaloneOnly === true;
  const ticketInput = (target, sessionId) => target.kind === "employee" ? { sessionId, employeeId: target.id } : { sessionId, templateId: target.id };
  const issue = async (input, signal) => {
    signal.throwIfAborted();
    if (!deps.issueMentionTicket) throw new Error(t("\u5F53\u524D\u6682\u4E0D\u652F\u6301\u5BF9\u8BDD\u5185\u4E34\u65F6\u5458\u5DE5\uFF0C\u8BF7\u7A0D\u540E\u91CD\u8BD5"));
    try {
      const result = await deps.issueMentionTicket(input, signal);
      signal.throwIfAborted();
      return result;
    } catch (error) {
      throw new Error(deps.translateError?.(error) ?? (error instanceof Error ? error.message : String(error)));
    }
  };
  const reference = (alias, target, sessionId) => ({
    source: "graph_horses",
    ref: referencePrefix + encodeURIComponent(JSON.stringify({ ...ticketInput(target, sessionId), alias })),
    label: target.name,
    clipboardText: `@${alias}`
  });
  const pending = /* @__PURE__ */ new Map();
  async function roster(sessionId, signal, submit = false) {
    const empty = /* @__PURE__ */ new Map();
    if (signal.aborted) return empty;
    const request2 = /* @__PURE__ */ Symbol();
    pending.set(sessionId, request2);
    try {
      const rows = await deps.roster(sessionId, signal);
      if (signal.aborted) return empty;
      const result = new Map(rows.map((row) => [row.alias, row]));
      if (pending.get(sessionId) !== request2) return submit ? result : empty;
      snapshots.delete(sessionId);
      if (result.size) snapshots.set(sessionId, result);
      if (snapshots.size > 24) snapshots.delete(snapshots.keys().next().value);
      return result;
    } catch (error) {
      if (signal.aborted) return empty;
      if (pending.get(sessionId) === request2) snapshots.delete(sessionId);
      else if (!submit) return empty;
      throw error;
    } finally {
      if (pending.get(sessionId) === request2) pending.delete(sessionId);
    }
  }
  function claim(alias, target, sessionId) {
    if (isChatTarget(target)) return { insert: reference(alias, target, sessionId) };
    const command = {
      name: target.name,
      token: `@${alias} `,
      attachments: false,
      get hint() {
        return t("\u4EA4\u7ED9{name}\u7684\u4EFB\u52A1\u2026", { name: target.name });
      },
      async submit(args, _ctx, attachments) {
        if (attachments.length > 0) return { kind: "error", text: t("\u5458\u5DE5\u4EFB\u52A1\u6682\u4E0D\u652F\u6301\u9644\u4EF6\uFF0C\u8BF7\u5148\u63D0\u4F9B\u9879\u76EE\u6587\u4EF6\u8DEF\u5F84\u3002") };
        if (!args.trim()) return { kind: "error", text: t("\u8BF7\u63CF\u8FF0\u9700\u8981\u5458\u5DE5\u5B8C\u6210\u7684\u4EFB\u52A1\u3002") };
        try {
          const input = target.kind === "employee" ? { projectId: target.projectId, employeeId: target.id, request: args.trim(), sourceSessionId: sessionId } : { projectId: target.projectId, templateId: target.id, request: args.trim(), sourceSessionId: sessionId };
          const run = await deps.run(input);
          deps.onStarted(run);
          return { kind: "success" };
        } catch (error) {
          return { kind: "error", text: deps.translateError?.(error) ?? (error instanceof Error ? error.message : String(error)) };
        }
      }
    };
    return { claim: command };
  }
  return {
    trigger: "@",
    name: "graph_horses",
    order: -20,
    showGroupTitle: false,
    async candidates(session, query) {
      if (query.position !== "leading") return [];
      const employees = await roster(session.sessionId, query.signal);
      if (query.signal.aborted) return [];
      return [...employees].filter(([alias, target]) => `${alias} ${target.templateName}`.toLowerCase().includes(query.query.toLowerCase())).map(([alias, target]) => ({
        name: alias,
        description: target.description,
        section: t(target.kind === "template" ? "\u81EA\u7531\u804C\u4E1A\u4EBA\u6A21\u677F" : target.standaloneOnly ? "\u672C\u5DE5\u4F5C\u533A\u5DF2\u542F\u7528\u5458\u5DE5" : "\u9879\u76EE\u6570\u5B57\u5458\u5DE5"),
        value: target.value,
        hint: t(isChatTarget(target) ? "\u4EC5\u672C\u8F6E" : "\u4E3B\u529E")
      }));
    },
    onPick(pick) {
      if (pick.position !== "leading") return void 0;
      const entry = [...snapshots.get(pick.session.sessionId) || /* @__PURE__ */ new Map()].find(([, target]) => target.value === pick.candidate.value);
      return entry ? claim(entry[0], entry[1], pick.session.sessionId) : void 0;
    },
    async matchEnter(session, line, signal, envelope) {
      if (!line.startsWith("@")) return void 0;
      const employees = await roster(session.sessionId, signal, true);
      if (signal.aborted) return void 0;
      const entries = [...employees].sort(([a], [b]) => b.length - a.length);
      const entry = entries.find(([alias]) => line === `@${alias}` || line.startsWith(`@${alias} `));
      if (!entry) return void 0;
      if (isChatTarget(entry[1])) {
        return void 0;
      }
      if (envelope.attachments > 0) throw new Error(t("\u5458\u5DE5\u4EFB\u52A1\u6682\u4E0D\u652F\u6301\u9644\u4EF6\uFF0C\u8BF7\u5148\u63D0\u4F9B\u9879\u76EE\u6587\u4EF6\u8DEF\u5F84\u3002"));
      return claim(entry[0], entry[1], session.sessionId);
    },
    matchSpace(session, token) {
      const target = snapshots.get(session.sessionId)?.get(token.startsWith("@") ? token.slice(1) : "");
      return target && isChatTarget(target) ? { insert: reference(token.slice(1), target, session.sessionId) } : void 0;
    },
    codec: {
      clipboardText: (ref) => `@${parseReference(ref).alias}`,
      async serialize(ref, signal) {
        const { alias, ...input } = parseReference(ref);
        const { marker } = await issue(input, signal);
        if (!/^<graph-horses-employee:[a-f0-9]{32}>$/.test(marker)) throw new Error(t("\u5458\u5DE5\u5F15\u7528\u65E0\u6548\uFF0C\u8BF7\u91CD\u65B0\u9009\u62E9\u5458\u5DE5"));
        return `${marker} @${alias}`;
      }
    },
    lexicon(session) {
      return [...snapshots.get(session.sessionId)?.keys() || []];
    }
  };
}

// src/client/conversation-workflow.ts
var message = (error) => error instanceof Error ? error.message : String(error);
function createConversationWorkflowController(transport, options = {}) {
  const entries = /* @__PURE__ */ new Map();
  let timer;
  let disposed = false;
  let mutation = false;
  function entry(sessionId) {
    let found = entries.get(sessionId);
    if (!found) {
      found = { state: { loading: true, pending: false }, listeners: /* @__PURE__ */ new Set(), generation: 0 };
      entries.set(sessionId, found);
    }
    return found;
  }
  function publish(target, state) {
    if (disposed) return;
    target.state = state;
    for (const listener of target.listeners) listener();
  }
  async function refresh(sessionId) {
    if (disposed) return;
    const target = entry(sessionId);
    target.request?.abort();
    const controller = new AbortController();
    target.request = controller;
    const generation = ++target.generation;
    try {
      const snapshot = await transport.load(sessionId, controller.signal);
      if (disposed || generation !== target.generation || controller.signal.aborted) return;
      publish(target, { snapshot, loading: false, pending: target.state.pending });
    } catch (error) {
      if (disposed || generation !== target.generation || controller.signal.aborted) return;
      publish(target, { ...target.state, loading: false, error: message(error) });
    } finally {
      if (target.request === controller) target.request = void 0;
    }
  }
  function updateTimer() {
    const active = [...entries.values()].some((target) => target.listeners.size > 0);
    if (!active || disposed) {
      if (timer) clearInterval(timer);
      timer = void 0;
    } else if (!timer) {
      timer = setInterval(() => {
        if (mutation) return;
        for (const [sessionId, target] of entries) {
          if (target.listeners.size && !target.request) void refresh(sessionId);
        }
      }, options.pollMs ?? 1e3);
    }
  }
  async function mutate(sessionId, operation, changesProgress = false) {
    const target = entry(sessionId);
    if (disposed || mutation || !target.state.snapshot || target.state.snapshot.workflowEnabled === false || target.state.loading || target.state.snapshot.busy || changesProgress && target.state.snapshot.progressBusy) return false;
    const snapshot = target.state.snapshot;
    mutation = true;
    for (const cached of entries.values()) {
      cached.generation++;
      cached.request?.abort();
      cached.request = void 0;
    }
    const related = [...entries].filter(([id, cached]) => id === sessionId || snapshot.projectId && cached.state.snapshot?.projectId === snapshot.projectId);
    for (const [, cached] of related) publish(cached, { ...cached.state, pending: true, error: void 0 });
    try {
      await operation(snapshot);
      await Promise.all(related.filter(([id, cached]) => id === sessionId || cached.listeners.size > 0).map(([id]) => refresh(id)));
      return true;
    } catch (error) {
      await Promise.all(related.filter(([id, cached]) => id === sessionId || cached.listeners.size > 0).map(([id]) => refresh(id)));
      publish(target, { ...target.state, error: message(error) });
      return false;
    } finally {
      mutation = false;
      for (const [, cached] of related) publish(cached, { ...cached.state, pending: false });
    }
  }
  return {
    read: (sessionId) => entry(sessionId).state,
    subscribe(sessionId, listener) {
      if (disposed) return () => {
      };
      const target = entry(sessionId);
      target.listeners.add(listener);
      if (target.listeners.size === 1) void refresh(sessionId);
      updateTimer();
      return () => {
        target.listeners.delete(listener);
        if (!target.listeners.size) {
          target.generation++;
          target.request?.abort();
          target.request = void 0;
        }
        updateTimer();
      };
    },
    refresh,
    selectWorkflow: (sessionId, workflowTemplateId) => mutate(sessionId, (snapshot) => transport.selectWorkflow(sessionId, workflowTemplateId, snapshot)),
    selectStep: (sessionId, stepId) => mutate(sessionId, (snapshot) => transport.selectStep(sessionId, stepId, snapshot), true),
    dispose() {
      disposed = true;
      if (timer) clearInterval(timer);
      timer = void 0;
      for (const target of entries.values()) {
        target.generation++;
        target.request?.abort();
        target.listeners.clear();
      }
      entries.clear();
    }
  };
}

// src/client/conversation-workflow-transport.ts
function createConversationWorkflowTransport(request2, options = {}) {
  const views = /* @__PURE__ */ new Map();
  const handoffs = /* @__PURE__ */ new Map();
  const handedOff = /* @__PURE__ */ new Set();
  let disposed = false;
  const reopened = (sessionId, response) => {
    if (!disposed && (response.result?.sessionReopened === true || response.sessionReopened === true)) options.onSessionReopened?.(sessionId);
  };
  const observeOwner = (sessionId, view, signal) => {
    if (!disposed && !signal?.aborted) options.onEmployeeSessionOwner?.(sessionId, view.sessionHandoffRequired === true ? true : view.employeeSessionOwned);
  };
  const transport = {
    async load(sessionId, signal) {
      const path = `/conversation-workflow?sessionId=${encodeURIComponent(sessionId)}`;
      let view = await request2(path, void 0, signal);
      let continuationError;
      observeOwner(sessionId, view, signal);
      if (!disposed && !signal?.aborted && view.projectId && view.sessionHandoffRequired && !view.busy && !handedOff.has(sessionId)) {
        options.beforeSelection?.(sessionId);
        let handoff = handoffs.get(sessionId);
        if (!handoff) {
          handoff = (async () => {
            const response = await request2(
              "/command",
              { action: view.workflowEnabled === false ? "employee.conversation.resume" : "conversation.workflow.resume", payload: { projectId: view.projectId, sessionId } }
            );
            if (!disposed) handedOff.add(sessionId);
            reopened(sessionId, response);
            return disposed ? view : request2(path);
          })().finally(() => {
            if (handoffs.get(sessionId) === handoff) handoffs.delete(sessionId);
          });
          handoffs.set(sessionId, handoff);
        }
        try {
          view = await handoff;
        } catch (error) {
          if (view.workflowEnabled !== false) throw error;
          continuationError = error instanceof Error ? error.message : String(error);
        }
      }
      observeOwner(sessionId, view, signal);
      if (!disposed && !signal?.aborted) views.set(sessionId, view);
      if (view.workflowEnabled === false) return {
        sessionId,
        revision: view.revision,
        selection: view.selection,
        workflowEnabled: false,
        ...view.projectId ? { projectId: view.projectId } : {},
        ...continuationError ? { continuationError } : {},
        steps: [],
        choices: []
      };
      return {
        sessionId,
        revision: view.revision,
        selection: view.selection,
        ...view.workflowEnabled !== void 0 ? { workflowEnabled: view.workflowEnabled } : {},
        ...view.projectId ? { projectId: view.projectId } : {},
        ...view.workflowTemplateId ? { workflowTemplateId: view.workflowTemplateId } : {},
        ...view.name ? { workflowName: view.name } : {},
        ...view.instanceVersion !== void 0 ? { instanceVersion: view.instanceVersion } : {},
        ...view.currentStepId ? { currentStepId: view.currentStepId } : {},
        ...view.owner ? { ownerName: view.owner.name } : {},
        ...view.unavailableReason ? { unavailableReason: view.unavailableReason } : {},
        ...view.busy !== void 0 ? { busy: view.busy } : {},
        ...view.progressBusy !== void 0 ? { progressBusy: view.progressBusy } : {},
        ...view.activity ? { activity: {
          stage: view.activity.stage,
          label: view.activity.label,
          ...view.activity.since ? { since: view.activity.since } : {}
        } } : {},
        steps: view.steps.map((step) => ({
          id: step.id,
          name: step.name,
          status: step.status,
          ...step.onRejectStepId ? { onRejectStepId: step.onRejectStepId } : {},
          ...step.employeeName ? { employeeName: step.employeeName } : step.employeeId === view.owner?.id ? { employeeName: view.owner.name } : {}
        })),
        choices: view.choices.map((choice) => ({
          id: choice.id,
          name: choice.name,
          version: choice.version,
          disabled: !choice.available,
          ...choice.unavailableReason ? { disabledReason: choice.unavailableReason } : {}
        }))
      };
    },
    async selectWorkflow(sessionId, workflowTemplateId, snapshot) {
      const view = views.get(sessionId);
      if (view?.workflowEnabled === false || snapshot.workflowEnabled === false) throw new Error("Chat \u5DE5\u4F5C\u533A\u4E0D\u63D0\u4F9B\u5DE5\u4F5C\u6D41\u670D\u52A1");
      if (disposed || !view?.projectId || view.revision !== snapshot.revision || view.projectId !== snapshot.projectId) throw new Error("\u5DE5\u4F5C\u6D41\u914D\u7F6E\u5DF2\u66F4\u65B0\uFF0C\u8BF7\u5237\u65B0\u540E\u91CD\u65B0\u9009\u62E9");
      const choice = workflowTemplateId ? view.choices.find((choice2) => choice2.id === workflowTemplateId) : void 0;
      if (workflowTemplateId && (!choice || !choice.available)) throw new Error(choice?.unavailableReason || "\u5DE5\u4F5C\u6D41\u6682\u4E0D\u53EF\u7528");
      options.beforeSelection?.(sessionId);
      const response = await request2("/command", { action: "conversation.workflow.select", payload: {
        projectId: view.projectId,
        sessionId,
        workflowTemplateId,
        ...choice ? { workflowTemplateVersion: choice.version, templateVersions: choice.templateVersions } : {}
      }, options: { expectedRevision: snapshot.revision } });
      reopened(sessionId, response);
      return response;
    },
    async selectStep(sessionId, stepId, snapshot) {
      if (views.get(sessionId)?.workflowEnabled === false || snapshot.workflowEnabled === false) throw new Error("Chat \u5DE5\u4F5C\u533A\u4E0D\u63D0\u4F9B\u5DE5\u4F5C\u6D41\u670D\u52A1");
      if (disposed || !snapshot.projectId || snapshot.instanceVersion === void 0) throw new Error("\u8BF7\u5148\u9009\u62E9\u5DE5\u4F5C\u6D41");
      options.beforeSelection?.(sessionId);
      const response = await request2("/command", { action: "conversation.workflow.step", payload: { projectId: snapshot.projectId, sessionId, stepId, instanceVersion: snapshot.instanceVersion }, options: { expectedRevision: snapshot.revision } });
      reopened(sessionId, response);
      return response;
    }
  };
  return { transport, dispose() {
    disposed = true;
    views.clear();
    handoffs.clear();
    handedOff.clear();
  } };
}

// src/client/conversation-workflow-details.ts
function createConversationWorkflowDetailsClient(request2, projectWikiClient) {
  return {
    projectWikiClient,
    load(sessionId, selection = {}, signal) {
      const query = new URLSearchParams({
        sessionId,
        ...selection.stepId !== void 0 ? { stepId: selection.stepId } : {},
        ...selection.runId !== void 0 ? { runId: selection.runId } : {},
        ...selection.runVersion !== void 0 ? { runVersion: String(selection.runVersion) } : {}
      });
      return request2(`/conversation-workflow/details?${query}`, void 0, signal);
    },
    review: (input) => request2("/conversation-workflow/review", input)
  };
}

// src/client/conversation-workflow-reopen.ts
function createConversationReopenNavigation(navigation) {
  const pending = /* @__PURE__ */ new Map();
  const notices = /* @__PURE__ */ new Map();
  const listeners = /* @__PURE__ */ new Set();
  let disposed = false;
  const publish = () => {
    if (!disposed) for (const listener of listeners) listener();
  };
  const attemptReload = (sessionId) => {
    const signal = pending.get(sessionId);
    if (disposed || !signal || signal.aborted || !navigation.isConversationVisible()) {
      pending.delete(sessionId);
      return;
    }
    const reason = navigation.reloadBlockReason(sessionId);
    if (reason) {
      notices.set(sessionId, reason);
      publish();
      return;
    }
    pending.delete(sessionId);
    notices.delete(sessionId);
    publish();
    navigation.reloadSession(sessionId);
  };
  return {
    beforeSelection(sessionId) {
      if (disposed) return;
      if (!navigation.isCurrentConversation(sessionId)) {
        pending.delete(sessionId);
        return;
      }
      if (!pending.get(sessionId) || pending.get(sessionId)?.aborted) pending.set(sessionId, navigation.beginNavigation());
    },
    onSessionReopened: attemptReload,
    read(sessionId) {
      return notices.get(sessionId);
    },
    subscribe(listener) {
      if (disposed) return () => {
      };
      listeners.add(listener);
      return () => {
        listeners.delete(listener);
      };
    },
    retry(sessionId) {
      if (disposed || !notices.has(sessionId) || !navigation.isCurrentConversation(sessionId)) return;
      pending.set(sessionId, navigation.beginNavigation());
      attemptReload(sessionId);
    },
    dispose() {
      disposed = true;
      pending.clear();
      notices.clear();
      listeners.clear();
    }
  };
}

// src/client/employee-conversation-blocks.ts
function createEmployeeConversationBlocks(registry, reason, isActive = () => true) {
  const pending = /* @__PURE__ */ new Map();
  let disposed = false;
  const hold = (sessionId) => {
    if (disposed || !isActive() || pending.has(sessionId)) return;
    const store = registry.storeFor(sessionId);
    const entry = { block: { reason: reason() }, unsubscribe: () => {
    } };
    pending.set(sessionId, entry);
    const ensure = () => {
      if (!disposed && isActive() && pending.get(sessionId) === entry && !store.getSnapshot()) registry.set(sessionId, entry.block);
    };
    entry.unsubscribe = store.subscribe(ensure);
    ensure();
  };
  const release = (sessionId) => {
    const entry = pending.get(sessionId);
    if (!entry) return;
    pending.delete(sessionId);
    entry.unsubscribe();
    if (registry.storeFor(sessionId).getSnapshot() === entry.block) registry.set(sessionId, void 0);
  };
  const seed = (ids) => {
    for (const id of ids) hold(id);
  };
  return {
    hold,
    seed,
    async restore(load) {
      try {
        const ids = await load();
        if (disposed || !isActive()) return false;
        seed(ids);
        return true;
      } catch (error) {
        if (disposed || !isActive()) return false;
        throw error;
      }
    },
    observe(sessionId, employeeSessionOwned) {
      if (disposed || !isActive()) return;
      if (employeeSessionOwned === true) hold(sessionId);
      else if (employeeSessionOwned === false) release(sessionId);
    },
    dispose() {
      if (disposed) return;
      disposed = true;
      for (const sessionId of [...pending.keys()]) release(sessionId);
    }
  };
}

// src/client/conversation-employee.ts
function createConversationEmployeeController(transport, options = {}) {
  const entries = /* @__PURE__ */ new Map();
  let timer;
  let disposed = false;
  const entry = (sessionId) => {
    let found = entries.get(sessionId);
    if (!found) {
      found = { state: { loading: true, pending: false }, listeners: /* @__PURE__ */ new Set(), generation: 0 };
      entries.set(sessionId, found);
    }
    return found;
  };
  const publish = (target, state) => {
    if (disposed) return;
    target.state = state;
    for (const listener of target.listeners) listener();
  };
  const refresh = async (sessionId) => {
    if (disposed) return;
    const target = entry(sessionId);
    target.request?.abort();
    const request2 = new AbortController(), generation = ++target.generation;
    target.request = request2;
    try {
      const snapshot = await transport.load(sessionId, request2.signal);
      if (!disposed && generation === target.generation && !request2.signal.aborted) publish(target, { snapshot, loading: false, pending: target.state.pending });
    } catch (error) {
      if (!disposed && generation === target.generation && !request2.signal.aborted) publish(target, { ...target.state, loading: false, error: error instanceof Error ? error.message : String(error) });
    } finally {
      if (target.request === request2) target.request = void 0;
    }
  };
  const updateTimer = () => {
    if (disposed || ![...entries.values()].some((target) => target.listeners.size)) {
      if (timer) clearInterval(timer);
      timer = void 0;
      return;
    }
    if (!timer) timer = setInterval(() => {
      for (const [id, target] of entries) if (target.listeners.size && !target.request && !target.state.pending) void refresh(id);
    }, options.pollMs ?? 2e3);
  };
  const mutate = async (sessionId, operation, clear = false) => {
    const target = entry(sessionId), snapshot = target.state.snapshot;
    if (disposed || !snapshot?.enabled || target.state.loading || target.state.pending || snapshot.busy || !snapshot.projectId || clear && !snapshot.conversationEmployee) return false;
    target.generation++;
    target.request?.abort();
    target.request = void 0;
    publish(target, { ...target.state, pending: true, error: void 0 });
    try {
      await operation(snapshot);
      await refresh(sessionId);
      return !disposed;
    } catch (error) {
      await refresh(sessionId);
      publish(target, { ...target.state, error: error instanceof Error ? error.message : String(error) });
      return false;
    } finally {
      publish(target, { ...target.state, pending: false });
    }
  };
  return {
    read: (sessionId) => entry(sessionId).state,
    subscribe(sessionId, listener) {
      if (disposed) return () => {
      };
      const target = entry(sessionId);
      target.listeners.add(listener);
      if (target.listeners.size === 1) void refresh(sessionId);
      updateTimer();
      return () => {
        target.listeners.delete(listener);
        if (!target.listeners.size) {
          target.generation++;
          target.request?.abort();
          target.request = void 0;
        }
        updateTimer();
      };
    },
    refresh,
    select: (sessionId, choice, mode) => mutate(sessionId, (snapshot) => transport.select(sessionId, choice, mode, snapshot)),
    clear: (sessionId) => mutate(sessionId, (snapshot) => transport.clear(sessionId, snapshot), true),
    dispose() {
      disposed = true;
      if (timer) clearInterval(timer);
      for (const target of entries.values()) {
        target.generation++;
        target.request?.abort();
        target.listeners.clear();
      }
      entries.clear();
    }
  };
}

// src/client/conversation-employee-transport.ts
function createConversationEmployeeTransport(request2, options = {}) {
  const command = async (sessionId, action, payload, snapshot) => {
    if (!snapshot.enabled || !snapshot.projectId || snapshot.sessionId !== sessionId) throw new Error("\u6B64\u5BF9\u8BDD\u4E0D\u652F\u6301\u5458\u5DE5\u5E38\u9A7B");
    options.beforeSelection?.(sessionId);
    const response = await request2("/command", {
      action,
      payload: { sessionId, projectId: snapshot.projectId, ...payload },
      options: { expectedRevision: snapshot.revision, expectedVersion: snapshot.conversationEmployee?.version ?? 0 }
    });
    if (response.result?.sessionReopened || response.sessionReopened) options.onSessionReopened?.(sessionId);
    return response;
  };
  return {
    load: (sessionId, signal) => request2(`/conversation-employee?sessionId=${encodeURIComponent(sessionId)}`, void 0, signal),
    select: (sessionId, choice, mode, snapshot) => command(sessionId, "conversation.employee.select", { [choice.kind === "employee" ? "employeeId" : "templateId"]: choice.id, mode }, snapshot),
    clear: (sessionId, snapshot) => command(sessionId, "conversation.employee.clear", {}, snapshot)
  };
}

// src/client/index.tsx
var import_jsx_runtime29 = require("react/jsx-runtime");
var GRAPH_HORSES_PANEL_ID = "graph_horses";
var DELIVERY_PANEL_ID = "graph_horses_delivery";
function GraphHorsesIcon({ size }) {
  return /* @__PURE__ */ (0, import_jsx_runtime29.jsx)(Icon, { name: "network", size });
}
function GraphHorsesPage({ client }) {
  return /* @__PURE__ */ (0, import_jsx_runtime29.jsx)(WorkforceWorkspace, { client });
}
function DeliveryPage({ client, navigation, onClose, onOpenSession }) {
  const run = (0, import_react28.useSyncExternalStore)(navigation.subscribe, navigation.getSnapshot);
  return run ? /* @__PURE__ */ (0, import_jsx_runtime29.jsx)(ProjectExecutionReview, { client, projectId: run.projectId, initialRunId: run.id, onClose, onOpenSession }, run.id) : null;
}
var inject = ["slots", "sessions", "workspaces", "locale", "layout", "uiWorkspace", "inputTriggers", "conversation", "uiConversation"];
async function apply(ctx) {
  const signal = ctx.fiber.signal;
  const isActive = () => !ctx.fiber.isDisposed && !signal.aborted;
  ctx.effect(() => registerWorkforceLocales(ctx.locale), "workforce: locale dictionaries");
  const i18n = createWorkforceI18n(ctx.locale);
  const localized = (Component) => (props) => /* @__PURE__ */ (0, import_jsx_runtime29.jsx)(WorkforceI18nProvider, { runtime: ctx.locale, children: /* @__PURE__ */ (0, import_jsx_runtime29.jsx)(Component, { ...props }) });
  let reviewRun;
  const reviewListeners = /* @__PURE__ */ new Set();
  const reviewNavigation = { getSnapshot: () => reviewRun, subscribe: (listener) => {
    reviewListeners.add(listener);
    return () => reviewListeners.delete(listener);
  } };
  const showReview = (run) => {
    if (!isActive()) return;
    reviewRun = run;
    for (const listener of reviewListeners) listener();
    ctx.layout.selectPanel(DELIVERY_PANEL_ID);
  };
  const client = createWorkforceClient({
    onOpenNativePlugins: (bundleName) => {
      if (bundleName) {
        const navigation = ctx.get("pluginNavigation");
        if (!navigation) throw new Error(i18n.t("DSH \u539F\u751F\u63D2\u4EF6\u7BA1\u7406\u9875\u9762\u6682\u4E0D\u53EF\u7528\uFF0C\u8BF7\u7A0D\u540E\u91CD\u8BD5"));
        navigation.openBundle(bundleName);
      } else ctx.layout.selectPanel("plugins");
    }
  });
  const employeeBlocks = createEmployeeConversationBlocks({
    set: (sessionId, block) => ctx.conversation.blocks.set(sessionId, block),
    storeFor: (sessionId) => ctx.conversation.blocks.storeFor(sessionId)
  }, () => i18n.t("\u5458\u5DE5\u5DE5\u4F5C\u5355\u6267\u884C\u6216\u4EA4\u63A5\u4E2D\uFF0C\u8BF7\u7A0D\u5019\u2026"), isActive);
  ctx.effect(() => () => employeeBlocks.dispose(), "workforce: employee composer handoff");
  const initialization = new AbortController();
  const initializationTimeout = setTimeout(() => initialization.abort(new Error("\u5458\u5DE5\u4F1A\u8BDD\u72B6\u6001\u8BFB\u53D6\u8D85\u65F6")), 1e4);
  try {
    const restored = await employeeBlocks.restore(() => readHandoffSessions(AbortSignal.any([signal, initialization.signal])));
    if (!restored || !isActive()) return;
  } finally {
    clearTimeout(initializationTimeout);
  }
  const reopenNavigation = createConversationReopenNavigation({
    isCurrentConversation: (sessionId) => ctx.layout.panelInfo.getSnapshot().activePanelId === null && Boolean(ctx.sessions.list.getSnapshot().byId[sessionId]?.retainedBy.mainView),
    isConversationVisible: () => ctx.layout.panelInfo.getSnapshot().activePanelId === null,
    beginNavigation: () => ctx.layout.beginNavigation(),
    reloadBlockReason: (sessionId) => {
      const scope = ctx.sessions.scope(sessionId);
      if (!scope) return "\u4F1A\u8BDD\u6B63\u5728\u6062\u590D\uFF0C\u8BF7\u7A0D\u540E\u70B9\u51FB\u201C\u5237\u65B0\u7EE7\u7EED\u201D";
      const input = ctx.conversation.input.for(scope).state.getSnapshot();
      if (input.attachmentIds.length) return "\u4F1A\u8BDD\u5DF2\u6062\u590D\uFF0C\u8BF7\u5148\u79FB\u9664\u672A\u53D1\u9001\u9644\u4EF6\uFF0C\u518D\u70B9\u51FB\u201C\u5237\u65B0\u7EE7\u7EED\u201D";
      if (input.phase !== "plain") return "\u8BF7\u7B49\u5F85\u5F53\u524D\u8F93\u5165\u5904\u7406\u5B8C\u6210\uFF0C\u518D\u70B9\u51FB\u201C\u5237\u65B0\u7EE7\u7EED\u201D";
      return void 0;
    },
    reloadSession: (sessionId) => {
      ctx.uiWorkspace.openSession(sessionId);
      window.location.reload();
    }
  });
  const workflowTransport = createConversationWorkflowTransport(request, {
    ...reopenNavigation,
    onEmployeeSessionOwner: employeeBlocks.observe
  });
  const workflowController = createConversationWorkflowController(workflowTransport.transport);
  const employeeController = createConversationEmployeeController(createConversationEmployeeTransport(request, reopenNavigation));
  const detailsClient = createConversationWorkflowDetailsClient(request, client);
  const openRun = async (initial) => {
    let run = initial;
    for (let attempt = 0; attempt < 40 && isActive(); attempt++) {
      if (run.sessionId && ctx.sessions.list.getSnapshot().byId[run.sessionId] && ctx.workspaces.list.getSnapshot().items.some((project) => project.workspaceId === run.projectId && project.sessionIds.includes(run.sessionId))) {
        if (isLegacyStandaloneRun(run)) employeeBlocks.hold(run.sessionId);
        ctx.uiWorkspace.openSession(run.sessionId);
        return;
      }
      if (run.status === "failed" || run.status === "cancelled") {
        showReview(run);
        return;
      }
      await waitForRetry(250, signal);
      if (!isActive()) return;
      const state = await client.snapshot(signal);
      run = state.runs.find((r) => r.id === run.id) || run;
    }
    showReview(run);
  };
  ctx.slots.inject("main", () => ctx.slots.register({
    name: "main",
    key: GRAPH_HORSES_PANEL_ID,
    inject: () => ({ client })
  }, localized(GraphHorsesPage)));
  ctx.slots.inject("main", () => ctx.slots.register({
    name: "main",
    key: DELIVERY_PANEL_ID,
    inject: () => ({ client, navigation: reviewNavigation, onClose: () => reviewRun?.sessionId ? ctx.uiWorkspace.openSession(reviewRun.sessionId) : ctx.layout.selectPanel(GRAPH_HORSES_PANEL_ID), onOpenSession: (sessionId) => ctx.uiWorkspace.openSession(sessionId) })
  }, localized(DeliveryPage)));
  ctx.slots.inject("sidebar.panellist", () => ctx.slots.register({
    name: "sidebar.panellist",
    id: GRAPH_HORSES_PANEL_ID,
    order: 10,
    label: "graph_horses"
  }, GraphHorsesIcon));
  ctx.slots.inject("conversation.input.left", () => ctx.slots.register({
    name: "conversation.input.left",
    id: "workforce-workflow",
    order: 5,
    inject: () => ({ controller: workflowController, recovery: reopenNavigation })
  }, localized(ConversationWorkflowPicker)));
  ctx.slots.inject("conversation.session.header.utilities", () => ctx.slots.register({
    name: "conversation.session.header.utilities",
    id: "workforce-workflow-steps",
    order: -20,
    inject: () => ({ controller: workflowController, detailsClient, onOpenSession: (sessionId) => ctx.uiWorkspace.openSession(sessionId) })
  }, localized(ConversationWorkflowSteps)));
  ctx.slots.inject("conversation.session.header.utilities", () => ctx.slots.register({
    name: "conversation.session.header.utilities",
    id: "workforce-conversation-employee",
    order: -19,
    inject: () => ({ controller: employeeController })
  }, localized(ConversationEmployee)));
  ctx.effect(() => ctx.inputTriggers.registerSource(createEmployeeMentionSource({
    roster: (sessionId, signal2) => request(`/mention-roster?sessionId=${encodeURIComponent(sessionId)}`, void 0, signal2),
    run: startEmployeeRun,
    issueMentionTicket: issueEmployeeMentionTicket,
    translate: i18n.t,
    translateError: i18n.errorMessage,
    onStarted: (run) => {
      void openRun(run).catch(() => showReview(run));
    }
  })), "workforce: employee mentions");
  ctx.effect(() => ctx.uiConversation.userText.register(employeeMentionMarkerDisplayRule), "workforce: employee mention display");
  ctx.effect(() => () => {
    workflowController.dispose();
    workflowTransport.dispose();
    employeeController.dispose();
    reopenNavigation.dispose();
    reviewListeners.clear();
    clearWorkforceDrafts();
    document.querySelector('style[data-plugin="composable-workforce"]')?.remove();
  }, "workforce: UI cleanup");
}

return module.exports;}});
