import { bindFormReset, define, h, uid, emit, bool, debugWarn } from '../core/index.js';

const attr = (el, key, fallback = '') => el.getAttribute(key) ?? fallback;
const hiddenField = (name, value = '') => h('input', { type: 'hidden', id: uid('ui-data-value'), name: name || '', value: String(value ?? '') });
const clamp = (value, min, max) => Math.min(max, Math.max(min, Number.isFinite(Number(value)) ? Number(value) : min));
const normalizePageSize = (value) => {
  if (value == null || String(value).trim() === '') return 10;
  const parsed = Number(value);
  return Number.isFinite(parsed) ? clamp(parsed, 1, 500) : 10;
};
const isTreeText = (value) => (
  (typeof value === 'string' && value.trim() !== '' && !/^(null|undefined)$/i.test(value.trim())) ||
  (typeof value === 'number' && Number.isFinite(value))
);
const normalizeTreeNodes = (nodes, parentPath = 'root', ancestors = new WeakSet(), usedIds = new Set(), depth = 0) => {
  if (!Array.isArray(nodes) || depth >= 100) return [];
  return nodes.flatMap((source, index) => {
    if (!source || typeof source !== 'object' || Array.isArray(source) || ancestors.has(source)) return [];
    ancestors.add(source);
    const path = parentPath + '-' + (index + 1);
    const suppliedId = isTreeText(source.id) ? String(source.id).trim() : '';
    const baseId = suppliedId && suppliedId.toLowerCase() !== 'null' && suppliedId.toLowerCase() !== 'undefined'
      ? suppliedId
      : 'tree-' + path;
    let id = baseId;
    let suffix = 2;
    while (usedIds.has(id)) id = baseId + '-' + suffix++;
    usedIds.add(id);
    const labelValue = [source.label, source.name, source.title, source.value].find(isTreeText);
    const label = labelValue === undefined ? id : String(labelValue).trim();
    const children = normalizeTreeNodes(source.children, path, ancestors, usedIds, depth + 1);
    ancestors.delete(source);
    const { children: ignoredChildren, ...fields } = source;
    return [{ ...fields, id, label, children }];
  });
};

export class UIDataTable extends HTMLElement {
  static observedAttributes = ['page-size', 'page', 'sortable', 'filterable', 'selectable', 'empty-label', 'row-key'];
  connectedCallback() {
    if (this.table) return;
    this._data = this._data || [];
    this._columns = this._columns || [];
    this.validateRowKeys(this._data);
    this._page = Math.max(1, Number(attr(this, 'page', '1')) || 1);
    this._pageSize = normalizePageSize(this.getAttribute('page-size'));
    this._filter = '';
    this._sort = null;
    this._visible = new Set();
    this._selected = new Set();
    this.toolbar = h('div', { class: 'ui-table-toolbar' });
    this.filterInput = h('ui-input', { class: 'ui-table-filter', placeholder: 'Filter rows', label: 'Filter rows', icon: 'search' });
    this.filterInput.addEventListener('ui-input', () => this.setFilter(this.filterInput.value));
    this.toolbar.append(this.filterInput);
    this.columnMenu = h('ui-popover', { class: 'ui-table-columns', placement: 'bottom-end' });
    const trigger = h('ui-button', { slot: 'trigger', variant: 'secondary', size: 'sm', icon: 'panel-left' }, 'Columns');
    this.columnMenu.append(trigger);
    this.columnOptions = h('div', { class: 'ui-table-column-options' });
    this.columnMenu.append(this.columnOptions);
    this.toolbar.append(this.columnMenu);
    this.table = h('table', { class: 'ui-data-table-native' });
    this.thead = h('thead');
    this.tbody = h('tbody');
    this.table.append(this.thead, this.tbody);
    this.footer = h('div', { class: 'ui-table-footer' });
    this.summary = h('span', { class: 'ui-table-summary', 'aria-live': 'polite' });
    this.pagination = h('div', { class: 'ui-table-pagination' });
    this.footer.append(this.summary, this.pagination);
    this.replaceChildren(this.toolbar, this.table, this.footer);
    this.syncControls();
    this.render();
  }
  attributeChangedCallback(name) {
    if (!this.table) return;
    if (name === 'row-key') {
      this.validateRowKeys(this._data);
      this._selected.clear();
    }
    if (name === 'page-size') this._pageSize = normalizePageSize(this.getAttribute('page-size'));
    if (name === 'page') this._page = Math.max(1, Number(attr(this, 'page', '1')) || 1);
    this.syncControls();
    this.render();
  }
  get data() { return this._data || []; }
  get rowKey() { return attr(this, 'row-key', '').trim(); }
  validateRowKeys(rows, keyName = this.rowKey) {
    if (!keyName) return true;
    const keys = new Set();
    for (const row of rows) {
      const key = row?.[keyName];
      if (key == null || String(key).trim() === '') throw new TypeError('Every row needs a non-empty value for row-key="' + keyName + '".');
      const identity = 'key:' + String(key);
      if (keys.has(identity)) throw new TypeError('Data table row keys must be unique.');
      keys.add(identity);
    }
    return true;
  }
  _rowIdentity(row, index) {
    const value = this.rowKey ? row?.[this.rowKey] : null;
    return value == null || value === '' ? 'index:' + index : 'key:' + String(value);
  }
  set data(value) {
    const next = Array.isArray(value) ? value.slice() : [];
    this.validateRowKeys(next);
    this._selected = this._selected || new Set();
    this._data = next;
    this._page = 1;
    if (this.rowKey) {
      const valid = new Set(this._data.map((row, index) => this._rowIdentity(row, index)));
      this._selected = new Set([...this._selected].filter((key) => valid.has(key)));
    } else this._selected.clear();
    this.render();
  }
  get columns() { return this._columns || []; }
  set columns(value) {
    const next = Array.isArray(value) ? value.map((column) => ({ ...column, key: String(column?.key ?? '').trim() })) : [];
    const keys = new Set();
    for (const column of next) {
      if (!column.key || keys.has(column.key)) throw new TypeError('Data table columns need unique, non-empty keys.');
      keys.add(column.key);
    }
    this._columns = next;
    if (this._sort && !keys.has(this._sort.key)) this._sort = null;
    this._visible = new Set(this._columns.map((column) => column.key));
    this.render();
  }
  get page() { return this._page || 1; }
  get pageSize() { return this._pageSize || 10; }
  get selectedRows() { return this.data.filter((row, index) => this._selected.has(this._rowIdentity(row, index))); }
  get filteredRows() {
    const query = this._filter.trim().toLowerCase();
    const rows = this.data.map((row, index) => ({ row, index })).filter(({ row }) => {
      if (!query) return true;
      return this.columns.some((column) => String(row?.[column.key] ?? '').toLowerCase().includes(query));
    });
    if (this._sort) {
      const column = this.columns.find((item) => item.key === this._sort.key);
      const direction = this._sort.direction === 'desc' ? -1 : 1;
      const valueFor = (row) => column?.sortValue ? column.sortValue(row) : row?.[this._sort.key];
      const compare = (left, right) => {
        if (left === right) return 0;
        if (left == null) return 1;
        if (right == null) return -1;
        if (left instanceof Date || right instanceof Date) {
          const a = left instanceof Date ? left.getTime() : new Date(left).getTime();
          const b = right instanceof Date ? right.getTime() : new Date(right).getTime();
          if (Number.isFinite(a) && Number.isFinite(b)) return a - b;
        }
        if (typeof left === 'number' && typeof right === 'number') return left - right;
        if (typeof left === 'boolean' && typeof right === 'boolean') return Number(left) - Number(right);
        return String(left).localeCompare(String(right), undefined, { numeric: true, sensitivity: 'base' });
      };
      rows.sort((a, b) => {
        const left = valueFor(a.row), right = valueFor(b.row);
        if (left == null || right == null) {
          if (left == null && right == null) return a.index - b.index;
          return left == null ? 1 : -1;
        }
        const result = compare(left, right);
        return result ? result * direction : a.index - b.index;
      });
    }
    return rows;
  }
  setFilter(query) {
    this._filter = String(query ?? '');
    this._page = 1;
    this.render();
  }
  go(page) {
    const previousPage = this._page;
    const pages = Math.max(1, Math.ceil(this.filteredRows.length / this.pageSize));
    this._page = clamp(Math.floor(Number(page) || 1), 1, pages);
    this.setAttribute('page', String(this._page));
    this.render();
    emit(this, 'ui-page', { page: this._page, pageSize: this.pageSize, previousPage });
  }
  setColumnVisible(key, visible) {
    const name = String(key);
    if (!this.columns.some((column) => column.key === name)) return false;
    if (!visible && this._visible.has(name) && this._visible.size <= 1) {
      emit(this, 'ui-invalid', { reason: 'last-visible-column', key: name });
      this.render();
      return false;
    }
    if (visible) this._visible.add(name); else this._visible.delete(name);
    this.render();
    return true;
  }
  syncControls() {
    if (this.filterInput) this.filterInput.hidden = !bool(this, 'filterable');
    if (this.columnMenu) this.columnMenu.hidden = !this.columns.length;
  }
  render() {
    if (!this.table) return;
    this.syncControls();
    this.columnOptions.replaceChildren(...this.columns.map((column) => {
      const checkbox = h('ui-checkbox', {
        class: 'ui-table-column-option',
        checked: this._visible.has(column.key),
        label: column.label || column.key
      });
      checkbox.addEventListener('ui-change', (event) => this.setColumnVisible(column.key, event.detail.checked));
      return checkbox;
    }));
    const columns = this.columns.filter((column) => this._visible.has(column.key));
    const headCells = [];
    if (bool(this, 'selectable')) headCells.push(h('th', { scope: 'col', class: 'ui-table-select-cell' }, h('span', { class: 'ui-sr-only', text: 'Select rows' })));
    columns.forEach((column) => {
      const th = h('th', { scope: 'col', 'aria-sort': this._sort?.key === column.key ? (this._sort.direction === 'asc' ? 'ascending' : 'descending') : 'none' });
      const sortable = bool(this, 'sortable') || column.sortable;
      if (sortable) {
        const button = h('button', { type: 'button', class: 'ui-table-sort' }, h('span', { text: column.label || column.key }), h('ui-icon', { name: this._sort?.key === column.key ? (this._sort.direction === 'asc' ? 'arrow-up' : 'arrow-down') : 'arrow-up', size: '13' }));
        button.addEventListener('click', () => {
          const direction = this._sort?.key === column.key && this._sort.direction === 'asc' ? 'desc' : 'asc';
          this._sort = { key: column.key, direction };
          emit(this, 'ui-sort', { key: column.key, direction });
          this.render();
        });
        th.append(button);
      } else th.textContent = column.label || column.key;
      headCells.push(th);
    });
    this.thead.replaceChildren(h('tr', {}, ...headCells));
    const rows = this.filteredRows;
    const pages = Math.max(1, Math.ceil(rows.length / this.pageSize));
    this._page = clamp(this._page, 1, pages);
    const start = (this._page - 1) * this.pageSize;
    const visibleRows = rows.slice(start, start + this.pageSize);
    this.tbody.replaceChildren();
    if (!visibleRows.length) {
      const empty = h('tr', { class: 'ui-table-empty' }, h('td', { colSpan: Math.max(1, columns.length + (bool(this, 'selectable') ? 1 : 0)) }, attr(this, 'empty-label', 'No records found')));
      this.tbody.append(empty);
    } else visibleRows.forEach(({ row, index }) => {
      const cells = [];
      const rowIdentity = this._rowIdentity(row, index);
      if (bool(this, 'selectable')) {
        const checkbox = h('ui-checkbox', {
          class: 'ui-table-row-checkbox',
          checked: this._selected.has(rowIdentity),
          label: 'Select row ' + (index + 1)
        });
        checkbox.addEventListener('ui-change', (event) => {
          event.detail.checked ? this._selected.add(rowIdentity) : this._selected.delete(rowIdentity);
          emit(this, 'ui-selection-change', { rows: this.selectedRows });
        });
        cells.push(h('td', { class: 'ui-table-select-cell' }, checkbox));
      }
      columns.forEach((column) => {
        const td = h('td');
        const value = row?.[column.key];
        const rendered = typeof column.format === 'function' ? column.format(value, row) : value;
        if (rendered?.nodeType) td.append(rendered); else td.textContent = rendered == null ? '' : String(rendered);
        cells.push(td);
      });
      this.tbody.append(h('tr', {}, ...cells));
    });
    this.summary.textContent = rows.length ? (start + 1) + '–' + Math.min(start + this.pageSize, rows.length) + ' of ' + rows.length : '0 records';
    this.pagination.replaceChildren();
    const prev = h('ui-button', { size: 'sm', variant: 'subtle', icon: 'chevron-left', label: 'Previous page', disabled: this._page <= 1 });
    const next = h('ui-button', { size: 'sm', variant: 'subtle', icon: 'chevron-right', label: 'Next page', disabled: this._page >= pages });
    prev.addEventListener('click', () => this.go(this._page - 1));
    next.addEventListener('click', () => this.go(this._page + 1));
    this.pagination.append(prev, h('span', { class: 'ui-table-page-count', text: this._page + ' / ' + pages }), next);
  }
}
define('ui-data-table', UIDataTable);

export class UITreeView extends HTMLElement {
  static observedAttributes = ['selectable', 'multiple', 'drag-drop', 'label', 'max-visible-nodes'];
  connectedCallback() {
    if (this.root) return;
    this._data = this._data || [];
    this._expanded = this._expanded || [];
    this._value = this._value || [];
    this.root = h('div', { class: 'ui-tree-root', role: 'tree', 'aria-label': attr(this, 'label', 'Tree') });
    this.replaceChildren(this.root);
    this.render();
  }
  attributeChangedCallback() { if (this.root) this.render(); }
  get data() { return this._data || []; }
  set data(value) { this._data = normalizeTreeNodes(value); this.render(); }
  get expanded() { return [...(this._expanded || [])]; }
  set expanded(value) { this._expanded = Array.isArray(value) ? value.map(String) : []; this.render(); }
  get value() { return [...(this._value || [])]; }
  set value(value) { this._value = Array.isArray(value) ? value.map(String) : value == null || value === '' ? [] : [String(value)]; this.render(); }
  find(id) {
    const target = String(id);
    const walk = (nodes, parent = null) => {
      for (const node of nodes) {
        if (String(node.id) === target) return { node, parent, siblings: nodes };
        const found = walk(node.children || [], node);
        if (found) return found;
      }
      return null;
    };
    return walk(this.data);
  }
  get maxVisibleNodes() { return clamp(Number(attr(this, 'max-visible-nodes', '5000')) || 5000, 1, 100000); }
  visibleNodes() {
    const rows = [], limit = this.maxVisibleNodes;
    const walk = (nodes, parent = null, depth = 1) => {
      for (let index = 0; index < nodes.length && rows.length < limit; index++) {
        const node = nodes[index];
        rows.push({ node, parent, siblings: nodes, depth, index });
        if ((node.children || []).length && this.expanded.includes(String(node.id))) walk(node.children, node, depth + 1);
      }
    };
    walk(this.data);
    return rows;
  }
  toggle(id) {
    const key = String(id);
    const next = new Set(this.expanded);
    next.has(key) ? next.delete(key) : next.add(key);
    this.expanded = [...next];
    emit(this, 'ui-expand', { id: key, expanded: next.has(key) });
  }
  select(id) {
    const found = this.find(id);
    if (!found || found.node.disabled || !bool(this, 'selectable')) return false;
    const key = String(id), selected = new Set(this.value);
    if (bool(this, 'multiple')) selected.has(key) ? selected.delete(key) : selected.add(key);
    else { selected.clear(); selected.add(key); }
    this.value = [...selected];
    emit(this, 'ui-change', { value: this.value, node: found.node });
    emit(this, 'ui-selection-change', { value: this.value, node: found.node });
    return true;
  }
  move(sourceId, targetId) {
    if (!bool(this, 'drag-drop')) return false;
    const source = this.find(sourceId), target = this.find(targetId);
    if (!source || !target || source.node.disabled || target.node.disabled || String(sourceId) === String(targetId)) return false;
    const descendant = (node, id) => (node.children || []).some((child) => String(child.id) === String(id) || descendant(child, id));
    if (descendant(source.node, targetId)) return false;
    const at = source.siblings.indexOf(source.node);
    if (at < 0) return false;
    source.siblings.splice(at, 1);
    if (!Array.isArray(target.node.children)) target.node.children = [];
    target.node.children.push(source.node);
    this.expanded = [...new Set([...this.expanded, String(targetId)])];
    this.render();
    emit(this, 'ui-move', { source: source.node, target: target.node });
    return true;
  }
  renderNode(node, depth, budget = { count: 0, limit: this.maxVisibleNodes, truncated: false }) {
    if (budget.count >= budget.limit) { budget.truncated = true; return null; }
    budget.count++;
    const id = String(node.id);
    const children = Array.isArray(node.children) ? node.children : [];
    const expanded = this.expanded.includes(id);
    const row = h('div', { class: 'ui-tree-row', role: 'treeitem', 'data-node-id': id, 'data-tree-id': id, 'aria-level': String(depth), 'aria-selected': bool(this, 'selectable') ? String(this.value.includes(id)) : null, 'aria-expanded': children.length ? String(expanded) : null, 'aria-disabled': String(!!node.disabled), tabindex: '-1', draggable: bool(this, 'drag-drop') && !node.disabled ? 'true' : null });
    row.style.paddingLeft = (4 + (depth - 1) * 18) + 'px';
    row.addEventListener('focus', () => {
      this._activeId = id;
      this.root?.querySelectorAll('[role="treeitem"]').forEach((item) => { item.tabIndex = item === row ? 0 : -1; });
    });
    if (children.length) {
      const toggle = h('button', { type: 'button', class: 'ui-tree-toggle', tabindex: '-1', 'aria-label': (expanded ? 'Collapse ' : 'Expand ') + node.label }, h('ui-icon', { name: expanded ? 'chevron-down' : 'chevron-right', size: '13' }));
      toggle.addEventListener('click', () => this.toggle(id));
      row.append(toggle);
    } else row.append(h('span', { class: 'ui-tree-indent' }));
    const select = h('button', { type: 'button', class: 'ui-tree-select', tabindex: '-1', disabled: !!node.disabled });
    if (node.icon) select.append(h('ui-icon', { name: node.icon, size: '15' }));
    select.append(h('span', { text: node.label }));
    if (node.count != null && !(typeof node.count === 'string' && /^(?:null|undefined)$/i.test(node.count.trim()))) {
      select.append(h('span', { class: 'ui-tree-count', text: node.count }));
    }
    select.addEventListener('click', () => { if (bool(this, 'selectable')) this.select(id); else if (children.length) this.toggle(id); });
    row.append(select);
    row.addEventListener('keydown', (event) => this.onKey(event, id));
    if (bool(this, 'drag-drop')) {
      row.addEventListener('dragstart', (event) => { event.dataTransfer?.setData('text/plain', id); if (event.dataTransfer) event.dataTransfer.effectAllowed = 'move'; });
      row.addEventListener('dragover', (event) => { event.preventDefault(); row.classList.add('is-drop-target'); });
      row.addEventListener('dragleave', () => row.classList.remove('is-drop-target'));
      row.addEventListener('drop', (event) => { event.preventDefault(); row.classList.remove('is-drop-target'); this.move(event.dataTransfer?.getData('text/plain'), id); });
    }
    const wrap = h('div', { class: 'ui-tree-node' }, row);
    if (children.length && expanded) {
      const rendered = [];
      for (const child of children) {
        if (budget.count >= budget.limit) { budget.truncated = true; break; }
        const element = this.renderNode(child, depth + 1, budget);
        if (element) rendered.push(element);
      }
      if (budget.truncated) rendered.push(h('div', {
        class: 'ui-tree-limit', role: 'treeitem', 'aria-level': String(depth + 1), 'aria-disabled': 'true', tabindex: '-1',
        text: 'Visible item limit reached. Collapse branches to reduce the expanded tree.'
      }));
      wrap.append(h('div', { class: 'ui-tree-children', role: 'group' }, ...rendered));
    }
    return wrap;
  }
  onKey(event, id) {
    const rows = this.visibleNodes();
    const current = rows.findIndex((item) => String(item.node.id) === id);
    const focusId = (targetId) => {
      const target = [...this.root.querySelectorAll('[data-node-id]')].find((item) => item.dataset.nodeId === String(targetId));
      if (!target) return false;
      this._activeId = String(targetId);
      this.root.querySelectorAll('[role="treeitem"]').forEach((item) => { item.tabIndex = item === target ? 0 : -1; });
      target.focus();
      return true;
    };
    const item = this.find(id);
    const children = item?.node.children || [];
    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault();
      const next = clamp(current + (event.key === 'ArrowDown' ? 1 : -1), 0, rows.length - 1);
      focusId(rows[next]?.node.id);
    } else if (event.key === 'Home' || event.key === 'End') {
      event.preventDefault();
      focusId(rows[event.key === 'Home' ? 0 : rows.length - 1]?.node.id);
    } else if (event.key === 'ArrowRight' && children.length) {
      event.preventDefault();
      if (!this.expanded.includes(id)) {
        this.toggle(id);
        focusId(id);
      } else {
        focusId(children[0].id);
      }
    } else if (event.key === 'ArrowLeft') {
      if (children.length && this.expanded.includes(id)) {
        event.preventDefault();
        this.toggle(id);
        focusId(id);
      } else if (item?.parent) {
        event.preventDefault();
        focusId(item.parent.id);
      }
    } else if (event.key === ' ') {
      if (bool(this, 'selectable')) {
        event.preventDefault();
        this.select(id);
        focusId(id);
      }
    } else if (event.key === 'Enter') {
      event.preventDefault();
      if (children.length && !bool(this, 'selectable')) this.toggle(id);
      else emit(this, 'ui-activate', { id, node: item?.node || null });
      focusId(id);
    }
  }
  render() {
    if (!this.root) return;
    this.root.setAttribute('aria-label', attr(this, 'label', 'Tree'));
    if (bool(this, 'selectable') && bool(this, 'multiple')) this.root.setAttribute('aria-multiselectable', 'true');
    else this.root.removeAttribute('aria-multiselectable');
    const budget = { count: 0, limit: this.maxVisibleNodes, truncated: false };
    const rendered = [];
    for (const node of this.data) {
      if (budget.count >= budget.limit) { budget.truncated = true; break; }
      const element = this.renderNode(node, 1, budget);
      if (element) rendered.push(element);
    }
    if (budget.truncated && !rendered.some((element) => element.querySelector?.('.ui-tree-limit'))) {
      rendered.push(h('div', { class: 'ui-tree-limit', role: 'treeitem', 'aria-level': '1', 'aria-disabled': 'true', tabindex: '-1',
        text: 'Visible item limit reached. Collapse branches to reduce the expanded tree.' }));
    }
    this.root.replaceChildren(...rendered);
    const rows = [...this.root.querySelectorAll('[role="treeitem"]')];
    const active = rows.find((item) => item.dataset.nodeId === this._activeId) || rows[0];
    rows.forEach((item) => { item.tabIndex = item === active ? 0 : -1; });
    if (active) this._activeId = active.dataset.nodeId;
  }
  focus(options) {
    const selected = new Set(this.value);
    let selectedEntry = null;
    const findSelected = (nodes) => {
      for (const node of nodes) {
        if (selected.has(String(node.id))) return { node, parent: null };
        const child = findSelected(node.children || []);
        if (child) return { node: child.node, parent: child.parent || node };
      }
      return null;
    };
    selectedEntry = findSelected(this.data);
    if (selectedEntry) {
      const ancestors = [];
      let parent = selectedEntry.parent;
      let depth = 0;
      while (parent && depth++ < 100) {
        const id = String(parent.id);
        ancestors.push(id);
        parent = this.find(id)?.parent || null;
      }
      const expanded = new Set(this.expanded);
      const before = expanded.size;
      ancestors.forEach((id) => expanded.add(id));
      if (expanded.size !== before) this.expanded = [...expanded];
    }

    const rows = [...(this.root?.querySelectorAll('[data-node-id]') || [])];
    const target = rows.find((item) => selected.has(item.dataset.nodeId)) ||
      rows.find((item) => item.dataset.nodeId === this._activeId) ||
      this.root?.querySelector('[role="treeitem"]');
    if (target) {
      this._activeId = target.dataset.nodeId;
      rows.forEach((item) => { item.tabIndex = item === target ? 0 : -1; });
      target.focus(options);
    }
  }
}
define('ui-tree-view', UITreeView);

/** <ui-split-panel collapse-at="640" sizes="40,60"></ui-split-panel>
 *  Add collapse-at to stack the panes and switch the separator to vertical sizing below a host width.
 *  Properties: ratio. Methods: persist(). Events: ui-input and ui-change {ratio}. */
export class UISplitPanel extends HTMLElement {
  static observedAttributes = ['direction', 'sizes', 'min-size', 'max-size', 'storage-key', 'disabled', 'collapse-at'];
  connectedCallback() {
    if (this.start) {
      this.observeCollapse();
      this.sync();
      return;
    }
    this._resizeCleanup = null;
    this._collapsed = false;
    const sizes = attr(this, 'sizes', '50,50').split(',').map(Number);
    this._ratio = clamp(sizes[0] || 50, this.minSize, this.maxSize);
    const key = attr(this, 'storage-key');
    if (key) {
      try {
        const stored = localStorage.getItem('omorphia:split:' + key);
        if (stored !== null && stored.trim() !== '') {
          const saved = Number(stored);
          if (Number.isFinite(saved)) this._ratio = clamp(saved, this.minSize, this.maxSize);
        }
      } catch (error) { debugWarn('Could not restore the saved split-panel ratio.', error); }
    }
    const slotted = [...this.children];
    this.start = h('div', { class: 'ui-split-start' }, ...slotted.filter((node) => node.getAttribute('slot') === 'start'));
    this.end = h('div', { class: 'ui-split-end' }, ...slotted.filter((node) => node.getAttribute('slot') === 'end'));
    this.separator = h('div', { class: 'ui-split-separator', role: 'separator', tabindex: bool(this, 'disabled') ? '-1' : '0', 'aria-label': 'Resize panels', 'aria-valuemin': String(this.minSize), 'aria-valuemax': String(this.maxSize), 'aria-orientation': this.vertical ? 'horizontal' : 'vertical' });
    this.replaceChildren(this.start, this.separator, this.end);
    this.separator.addEventListener('pointerdown', (event) => this.startResize(event));
    this.separator.addEventListener('keydown', (event) => this.onKey(event));
    this.observeCollapse();
    this.sync();
  }
  attributeChangedCallback(name) {
    if (!this.start) return;
    if (name === 'collapse-at') this.observeCollapse();
    this.sync();
  }
  get vertical() { return attr(this, 'direction', 'horizontal') === 'vertical'; }
  get layoutVertical() { return this.vertical || !!this._collapsed; }
  observeCollapse() {
    this._collapseObserver?.disconnect();
    this._collapseObserver = null;
    if (this._onCollapseResize) {
      this.ownerDocument.defaultView?.removeEventListener('resize', this._onCollapseResize);
      this._onCollapseResize = null;
    }
    const view = this.ownerDocument.defaultView;
    const threshold = Number(attr(this, 'collapse-at', '0'));
    if (!Number.isFinite(threshold) || threshold <= 0) {
      this._updateCollapsedLayout(false);
      return;
    }
    if (view?.ResizeObserver) {
      this._collapseObserver = new view.ResizeObserver((entries) => {
        const width = entries[0]?.contentRect?.width ?? this.getBoundingClientRect().width;
        if (width > 0) this._updateCollapsedLayout(width <= threshold);
      });
      this._collapseObserver.observe(this);
    } else if (view) {
      this._onCollapseResize = () => {
        const width = this.getBoundingClientRect().width;
        if (width > 0) this._updateCollapsedLayout(width <= threshold);
      };
      view.addEventListener('resize', this._onCollapseResize);
      const width = this.getBoundingClientRect().width;
      if (width > 0) this._updateCollapsedLayout(width <= threshold);
    }
  }
  _updateCollapsedLayout(collapsed) {
    const next = Boolean(collapsed);
    if (next === Boolean(this._collapsed)) return;
    this._resizeCleanup?.('cancel');
    this._collapsed = next;
    this.sync();
  }
  get minSize() { return clamp(Number(attr(this, 'min-size', '15')), 1, 49); }
  get maxSize() { return clamp(Number(attr(this, 'max-size', '85')), this.minSize + 1, 99); }
  get ratio() { return this._ratio ?? 50; }
  set ratio(value) { this._ratio = clamp(Number(value), this.minSize, this.maxSize); this.sync(); }
  sync() {
    if (!this.start) return;
    this.style.display = 'flex';
    this.style.flexDirection = this.layoutVertical ? 'column' : 'row';
    this.start.style.flex = '0 0 ' + this.ratio + '%';
    this.end.style.flex = '1 1 0';
    this.separator.tabIndex = bool(this, 'disabled') ? -1 : 0;
    this.separator.setAttribute('aria-valuenow', String(this.ratio));
    this.separator.setAttribute('aria-orientation', this.layoutVertical ? 'horizontal' : 'vertical');
    this.dataset.direction = this.layoutVertical ? 'vertical' : 'horizontal';
    this.toggleAttribute('data-collapsed', !!this._collapsed);
  }
  startResize(event) {
    if (bool(this, 'disabled') || event.button !== 0 || this._resizeCleanup) return;
    event.preventDefault();
    const doc = this.ownerDocument;
    const rect = this.getBoundingClientRect();
    const startRatio = this.ratio;
    const pointerId = Number.isFinite(event.pointerId) ? event.pointerId : null;
    const matchesPointer = (next) => pointerId === null || next.pointerId === pointerId;
    const update = (next) => {
      const size = this.layoutVertical ? rect.height : rect.width;
      const pos = this.layoutVertical ? next.clientY - rect.top : next.clientX - rect.left;
      if (size > 0) this.ratio = (pos / size) * 100;
    };
    const cleanup = (result = 'cancel', finalEvent = null) => {
      if (!this._resizeCleanup) return;
      doc.removeEventListener('pointermove', move);
      doc.removeEventListener('pointerup', finish);
      doc.removeEventListener('pointercancel', cancel);
      this._resizeCleanup = null;
      if (result === 'commit') {
        if (finalEvent) update(finalEvent);
        this.persist();
        emit(this, 'ui-change', { ratio: this.ratio });
      } else {
        this._ratio = startRatio;
        this.sync();
      }
    };
    const move = (next) => {
      if (!matchesPointer(next)) return;
      next.preventDefault?.();
      update(next);
    };
    const finish = (next) => {
      if (matchesPointer(next)) cleanup('commit', next);
    };
    const cancel = (next) => {
      if (matchesPointer(next)) cleanup('cancel');
    };
    this._resizeCleanup = cleanup;
    update(event);
    doc.addEventListener('pointermove', move);
    doc.addEventListener('pointerup', finish);
    doc.addEventListener('pointercancel', cancel);
  }
  disconnectedCallback() {
    this._resizeCleanup?.('cancel');
    this._collapseObserver?.disconnect();
    this._collapseObserver = null;
    if (this._onCollapseResize) {
      this.ownerDocument.defaultView?.removeEventListener('resize', this._onCollapseResize);
      this._onCollapseResize = null;
    }
  }
  onKey(event) {
    if (bool(this, 'disabled')) return;
    const decrement = this.layoutVertical ? 'ArrowUp' : 'ArrowLeft';
    const increment = this.layoutVertical ? 'ArrowDown' : 'ArrowRight';
    let value = this.ratio;
    if (event.key === decrement) value -= event.shiftKey ? 10 : 2;
    else if (event.key === increment) value += event.shiftKey ? 10 : 2;
    else if (event.key === 'Home') value = this.minSize;
    else if (event.key === 'End') value = this.maxSize;
    else return;
    event.preventDefault();
    this.ratio = value;
    this.persist();
    emit(this, 'ui-input', { ratio: this.ratio });
    emit(this, 'ui-change', { ratio: this.ratio });
  }
  persist() {
    const key = attr(this, 'storage-key');
    if (!key) return;
    try { localStorage.setItem('omorphia:split:' + key, String(this.ratio)); }
    catch (error) { debugWarn('Could not persist the split-panel ratio.', error); }
  }
}
define('ui-split-panel', UISplitPanel);

export class UIStep extends HTMLElement {
  static observedAttributes = ['label', 'description', 'value', 'disabled'];
}
define('ui-step', UIStep);

export class UIStepper extends HTMLElement {
  static observedAttributes = ['linear', 'value'];
  connectedCallback() {
    if (this.nav) return;
    this.steps = [...this.children].filter((child) => child.localName === 'ui-step');
    this.steps.forEach((step) => { step.id = step.id || 'ui-step-panel-' + uid(); step.setAttribute('role', 'region'); step.setAttribute('aria-label', attr(step, 'label', 'Step')); });
    this._index = Math.max(0, this.steps.findIndex((step) => step.getAttribute('value') === attr(this, 'value')));
    if (this._index < 0) this._index = 0;
    this.nav = h('nav', { class: 'ui-stepper-nav', 'aria-label': 'Progress' });
    this.steps.forEach((step, index) => {
      const button = h('button', { type: 'button', class: 'ui-stepper-trigger', 'aria-controls': step.id });
      button.append(h('span', { class: 'ui-stepper-number', text: String(index + 1) }), h('span', { class: 'ui-stepper-copy' }, h('span', { class: 'ui-stepper-label', text: attr(step, 'label', 'Step ' + (index + 1)) }), step.hasAttribute('description') ? h('span', { class: 'ui-stepper-description', text: step.getAttribute('description') }) : null));
      button.addEventListener('click', () => this.go(index));
      this.nav.append(button);
    });
    this.insertBefore(this.nav, this.firstChild);
    this.steps.forEach((step, index) => step.setAttribute('aria-label', attr(step, 'label', 'Step ' + (index + 1))));
    this.sync();
  }
  attributeChangedCallback() { if (this.nav) this.sync(); }
  get index() { return this._index || 0; }
  get value() { return attr(this.steps?.[this.index], 'value', String(this.index)); }
  set value(value) { const index = this.steps?.findIndex((step) => step.getAttribute('value') === String(value)) ?? -1; if (index >= 0) this.go(index); }
  go(index) {
    const next = Math.floor(Number(index));
    if (!Number.isFinite(next) || next < 0 || next >= this.steps.length || bool(this.steps[next], 'disabled')) return false;
    if (bool(this, 'linear') && next > this.index + 1) return false;
    if (next > this.index && !this.validateCurrent()) return false;
    this._index = next;
    this.setAttribute('value', this.value);
    this.sync();
    emit(this, 'ui-change', { index: this.index, value: this.value, step: this.steps[this.index] });
    return true;
  }
  validateCurrent() {
    const step = this.steps[this.index];
    if (!step) return true;
    const invalid = [...step.querySelectorAll('ui-input,ui-textarea,ui-number-input,ui-date-picker,ui-time-picker')].some((control) => typeof control.checkValidity === 'function' && !control.checkValidity());
    if (invalid) {
      [...step.querySelectorAll('ui-input,ui-textarea,ui-number-input,ui-date-picker,ui-time-picker')].find((control) => typeof control.reportValidity === 'function' && !control.checkValidity())?.reportValidity();
      emit(this, 'ui-invalid', { index: this.index, step });
      return false;
    }
    return true;
  }
  nextStep() {
    if (this.index >= this.steps.length - 1) { emit(this, 'ui-complete', { value: this.value }); return true; }
    if (!this.validateCurrent()) return false;
    const before = emit(this, 'ui-before-next', { from: this.index, to: this.index + 1 }, true);
    if (!before.defaultPrevented) return this.go(this.index + 1);
    return false;
  }
  previous() { return this.index > 0 ? this.go(this.index - 1) : false; }
  sync() {
    if (!this.nav || !this.steps) return;
    const buttons = [...this.nav.querySelectorAll('button')];
    this.steps.forEach((step, index) => {
      step.hidden = index !== this.index;
      buttons[index].classList.toggle('is-active', index === this.index);
      buttons[index].classList.toggle('is-complete', index < this.index);
      buttons[index].disabled = bool(step, 'disabled');
      buttons[index].setAttribute('aria-current', index === this.index ? 'step' : 'false');
    });
  }
}
define('ui-stepper', UIStepper);

export class UITimelineItem extends HTMLElement {
  static observedAttributes = ['title', 'time', 'status', 'icon'];
  connectedCallback() {
    if (this._rendered) return;
    this._rendered = true;
    const children = [...this.childNodes];
    const marker = h('span', { class: 'ui-timeline-marker', 'aria-hidden': 'true' });
    if (this.hasAttribute('icon')) marker.append(h('ui-icon', { name: this.getAttribute('icon'), size: '13' }));
    const heading = h('div', { class: 'ui-timeline-heading' }, h('strong', { class: 'ui-timeline-title', text: attr(this, 'title') }));
    if (this.hasAttribute('time')) heading.append(h('time', { class: 'ui-timeline-time', text: this.getAttribute('time') }));
    const content = h('div', { class: 'ui-timeline-content' }, ...children);
    this.replaceChildren(marker, h('div', { class: 'ui-timeline-main' }, heading, content));
    this.setAttribute('role', 'listitem');
    this.dataset.status = attr(this, 'status', 'default');
  }
  attributeChangedCallback(name, oldValue, newValue) {
    if (!this._rendered || oldValue === newValue) return;
    if (name === 'status') this.dataset.status = newValue || 'default';
    if (name === 'title') { const title = this.querySelector('.ui-timeline-title'); if (title) title.textContent = newValue || ''; }
    if (name === 'time') {
      let time = this.querySelector('time');
      if (newValue && !time) { time = h('time', { class: 'ui-timeline-time' }); this.querySelector('.ui-timeline-heading')?.append(time); }
      if (!newValue) time?.remove(); else if (time) time.textContent = newValue;
    }
  }
}
define('ui-timeline-item', UITimelineItem);

export class UITimeline extends HTMLElement {
  connectedCallback() { this.setAttribute('role', 'list'); this.classList.add('ui-timeline'); }
}
define('ui-timeline', UITimeline);

export class UIRating extends HTMLElement {
  static observedAttributes = ['value', 'max', 'step', 'allow-half', 'show-value', 'disabled', 'readonly', 'label', 'name'];
  connectedCallback() {
    if (this.group) { this.attachFormReset(); this.sync(); return; }
    this._value = clamp(Number(attr(this, 'value', '0')) || 0, 0, this.max);
    this._defaultValue = this._value;
    this.group = h('div', { class: 'ui-rating-stars', role: 'radiogroup', 'aria-label': attr(this, 'label', 'Rating') });
    this.group.addEventListener('keydown', (event) => this.onKey(event));
    this.numeric = h('span', { class: 'ui-rating-value', 'aria-live': 'polite' });
    this.hiddenValue = hiddenField(attr(this, 'name'), this._value);
    this.replaceChildren(this.group, this.numeric, this.hiddenValue);
    this.sync();
    this.attachFormReset();
  }
  attachFormReset() {
    this._formResetCleanup?.();
    this._formResetCleanup = bindFormReset(this, () => {
      this._value = this._defaultValue;
      this.setAttribute('value', String(this._defaultValue));
      this.sync();
      emit(this, 'ui-reset', { value: this.value });
    });
  }
  disconnectedCallback() { this._formResetCleanup?.(); this._formResetCleanup = null; }
  attributeChangedCallback(name) {
    if (!this.group) return;
    if (name === 'value') this._value = clamp(Number(this.getAttribute('value')) || 0, 0, this.max);
    else if (name === 'max') this._value = clamp(this._value || 0, 0, this.max);
    this.sync();
  }
  get max() { return Math.max(1, Math.min(10, Number(attr(this, 'max', '5')) || 5)); }
  get value() { return this._value ?? 0; }
  set value(value) { this.setValue(value, false); }
  get disabled() { return bool(this, 'disabled'); }
  set disabled(value) { this.toggleAttribute('disabled', !!value); }
  setValue(value, notify = true) {
    const allowHalf = bool(this, 'allow-half');
    const step = allowHalf ? Math.min(.5, Math.max(.1, Number(attr(this, 'step', '.5')) || .5)) : Math.max(.1, Number(attr(this, 'step', '1')) || 1);
    this._value = Number(clamp(Math.round(Number(value) / step) * step, 0, this.max).toFixed(2));
    this.setAttribute('value', String(this._value));
    this.sync();
    if (notify) { emit(this, 'ui-input', { value: this.value }); emit(this, 'ui-change', { value: this.value }); }
    return true;
  }
  onKey(event) {
    if (this.disabled || bool(this, 'readonly')) return;
    const step = bool(this, 'allow-half') ? Math.min(.5, Math.max(.1, Number(attr(this, 'step', '.5')) || .5)) : Math.max(.1, Number(attr(this, 'step', '1')) || 1);
    let next = this.value;
    if (event.key === 'ArrowRight' || event.key === 'ArrowUp') next += step;
    else if (event.key === 'ArrowLeft' || event.key === 'ArrowDown') next -= step;
    else if (event.key === 'Home') next = 0;
    else if (event.key === 'End') next = this.max;
    else return;
    event.preventDefault();
    this.setValue(next);
    const index = clamp(Math.max(0, Math.ceil(this.value) - 1), 0, this.max - 1);
    this.group.querySelectorAll('button')[index]?.focus();
  }
  sync() {
    if (!this.group) return;
    const activeIndex = this.group.contains(this.ownerDocument.activeElement)
      ? Number(this.ownerDocument.activeElement.dataset.ratingIndex)
      : null;
    const allowHalf = bool(this, 'allow-half');
    const selectedIndex = clamp(Math.max(0, Math.ceil(this.value) - 1), 0, this.max - 1);
    this.group.replaceChildren(...Array.from({ length: this.max }, (_, index) => {
      const star = index + 1;
      const button = h('button', { type: 'button', class: 'ui-rating-star', 'data-rating-index': String(index), role: 'radio', 'aria-label': star + ' of ' + this.max, 'aria-checked': String(this.value >= star), 'aria-pressed': String(this.value >= star), tabindex: index === selectedIndex ? '0' : '-1', disabled: this.disabled || bool(this, 'readonly') });
      const fill = clamp(this.value - index, 0, 1);
      button.style.setProperty('--ui-rating-fill', String(fill));
      button.append(h('span', { class: 'ui-rating-star-glyph', text: '★' }));
      button.addEventListener('click', (event) => {
        const rect = button.getBoundingClientRect();
        const half = allowHalf && event.clientX && event.clientX - rect.left < rect.width / 2;
        this.setValue(star - (half ? .5 : 0));
      });
      return button;
    }));
    this.group.setAttribute('aria-disabled', String(this.disabled));
    this.group.setAttribute('aria-readonly', String(bool(this, 'readonly')));
    this.group.setAttribute('aria-valuemin', '0');
    this.group.setAttribute('aria-valuemax', String(this.max));
    this.group.setAttribute('aria-valuenow', String(this.value));
    this.group.setAttribute('aria-valuetext', this.value + ' out of ' + this.max);
    this.numeric.hidden = !bool(this, 'show-value');
    this.numeric.textContent = this.value + ' / ' + this.max;
    this.hiddenValue.name = this.disabled ? '' : attr(this, 'name');
    this.hiddenValue.value = String(this.value);
    if (activeIndex != null && Number.isFinite(activeIndex)) this.group.querySelectorAll('button')[clamp(activeIndex, 0, this.max - 1)]?.focus({ preventScroll: true });
  }
}
define('ui-rating', UIRating);

export class UISkeleton extends HTMLElement {
  static observedAttributes = ['variant', 'width', 'height', 'lines', 'animated', 'label'];
  connectedCallback() { this.render(); }
  attributeChangedCallback() { if (this.isConnected) this.render(); }
  render() {
    const variant = attr(this, 'variant', 'text');
    const count = Math.max(1, Math.min(12, Number(attr(this, 'lines', '1')) || 1));
    this.classList.remove('ui-skeleton--text', 'ui-skeleton--avatar', 'ui-skeleton--image');
    this.classList.add('ui-skeleton', 'ui-skeleton--' + variant);
    this.setAttribute('role', 'status');
    this.setAttribute('aria-busy', 'true');
    this.setAttribute('aria-label', attr(this, 'label', 'Loading'));
    this.replaceChildren(...Array.from({ length: variant === 'text' ? count : 1 }, (_, index) => {
      const shape = h('span', { class: 'ui-skeleton-shape' });
      if (this.hasAttribute('width')) shape.style.width = this.getAttribute('width');
      if (this.hasAttribute('height')) shape.style.height = this.getAttribute('height');
      if (variant === 'text') shape.style.setProperty('--ui-skeleton-line', String(index));
      return shape;
    }));
    this.toggleAttribute('data-animated', attr(this, 'animated', 'true') !== 'false');
  }
}
define('ui-skeleton', UISkeleton);

export class UIEmptyState extends HTMLElement {
  static observedAttributes = ['icon', 'title', 'description', 'variant'];
  connectedCallback() {
    if (this._rendered) return;
    this._rendered = true;
    const actions = [...this.childNodes];
    this.iconNode = h('div', { class: 'ui-empty-icon', 'aria-hidden': 'true' });
    this.titleNode = h('h3', { class: 'ui-empty-title', text: attr(this, 'title') });
    this.descriptionNode = h('p', { class: 'ui-empty-description', text: attr(this, 'description') });
    this.actionsNode = h('div', { class: 'ui-empty-actions' }, ...actions);
    this.replaceChildren(this.iconNode, this.titleNode, this.descriptionNode, this.actionsNode);
    this.setAttribute('role', 'status');
    this.sync();
  }
  attributeChangedCallback() { if (this._rendered) this.sync(); }
  sync() {
    if (!this.iconNode) return;
    this.iconNode.replaceChildren();
    if (this.hasAttribute('icon')) this.iconNode.append(h('ui-icon', { name: this.getAttribute('icon'), size: '22' }));
    this.iconNode.hidden = !this.hasAttribute('icon');
    this.titleNode.textContent = attr(this, 'title');
    this.descriptionNode.textContent = attr(this, 'description');
    this.dataset.variant = attr(this, 'variant', 'default');
  }
}
define('ui-empty-state', UIEmptyState);

export class UITour extends HTMLElement {
  static observedAttributes = [];
  connectedCallback() {
    if (this._initialized) return;
    this._initialized = true;
    this._steps = this._steps || [];
    this._open = false;
    this.target = null;
  }
  get steps() { return this._steps || []; }
  set steps(value) { this._steps = Array.isArray(value) ? value : []; }
  get open() { return !!this._open; }
  start(index = 0) {
    if (!this.isConnected) return false;
    if (this.open) this.end('restart');
    this._index = clamp(Math.floor(Number(index) || 0), 0, Math.max(0, this.steps.length - 1));
    if (!this.steps.length) { emit(this, 'ui-error', { reason: 'no-steps' }); return false; }
    this._restoreFocus = this.ownerDocument.activeElement;
    this._view = this.ownerDocument.defaultView;
    this._open = true;
    this._onTourKey = (event) => this.onTourKey(event);
    this._onTourViewport = () => this.schedulePosition();
    this.ownerDocument.addEventListener('keydown', this._onTourKey, true);
    this._view?.addEventListener('resize', this._onTourViewport, { passive: true });
    this._view?.addEventListener('scroll', this._onTourViewport, { passive: true, capture: true });
    const Observer = this._view?.MutationObserver;
    if (Observer && this.ownerDocument.documentElement) {
      this._tourObserver = new Observer(() => {
        if (this.open && this.target && !this.target.isConnected) this.end('target-removed');
      });
      this._tourObserver.observe(this.ownerDocument.documentElement, { childList: true, subtree: true });
    }
    let found = false;
    for (let candidate = this._index; candidate < this.steps.length; candidate++) {
      this._index = candidate;
      if (this.renderStep()) { found = true; break; }
    }
    if (!found) {
      this.removeTourListeners();
      this.restoreTarget();
      this.layer?.remove();
      this._open = false;
      this._restoreFocus = null;
      return false;
    }
    emit(this, 'ui-open', { index: this._index, step: this.steps[this._index] });
    this.closeButton?.focus({ preventScroll: true });
    return true;
  }
  ensureOverlay() {
    if (!this.layer) {
      this.layer = h('div', { class: 'ui-tour-layer' });
      this.scrim = h('div', { class: 'ui-tour-scrim', 'aria-hidden': 'true' });
      this.scrimParts = ['top', 'right', 'bottom', 'left'].map((side) =>
        h('div', { class: 'ui-tour-scrim-part ui-tour-scrim-part--' + side })
      );
      this.scrim.append(...this.scrimParts);
      this.highlight = h('div', { class: 'ui-tour-highlight', 'aria-hidden': 'true' });
      const titleId = uid('ui-tour-title'), descriptionId = uid('ui-tour-description');
      this.panel = h('section', { class: 'ui-tour-panel', role: 'dialog', tabindex: '-1', 'aria-modal': 'true', 'aria-labelledby': titleId, 'aria-describedby': descriptionId });
      this.titleNode = h('h3', { id: titleId, class: 'ui-tour-title' });
      this.descriptionNode = h('p', { id: descriptionId, class: 'ui-tour-description' });
      this.counter = h('span', { class: 'ui-tour-counter' });
      this.previousButton = h('button', { type: 'button', class: 'ui-tour-step-button' }, 'Back');
      this.nextButton = h('button', { type: 'button', class: 'ui-tour-step-button ui-tour-step-button--primary' }, 'Next');
      this.closeButton = h('button', { type: 'button', class: 'ui-tour-close', 'aria-label': 'Close tour' }, h('ui-icon', { name: 'x', size: '15' }));
      const footer = h('div', { class: 'ui-tour-footer' }, this.counter, h('span', {}, this.previousButton, this.nextButton));
      this.panel.append(h('div', { class: 'ui-tour-header' }, this.titleNode, this.closeButton), this.descriptionNode, footer);
      this.previousButton.addEventListener('click', () => this.previous());
      this.nextButton.addEventListener('click', () => this.nextStep());
      this.closeButton.addEventListener('click', () => this.end('close'));
      this.scrim.addEventListener('click', () => this.end('backdrop'));
      this.layer.append(this.scrim, this.highlight, this.panel);
    }
    if (!this.layer.isConnected) {
      const root = this.ownerDocument.body || this.ownerDocument.documentElement;
      root.append(this.layer);
    }
  }
  renderStep() {
    const step = this.steps[this._index];
    let target = null;
    try { target = step?.selector ? this.ownerDocument.querySelector(step.selector) : null; }
    catch (error) { debugWarn('Tour step has an invalid target selector.', error); }
    let targetStyle = null;
    try { targetStyle = target && this._view?.getComputedStyle?.(target); }
    catch (error) { debugWarn('Could not inspect the tour target styles.', error); }
    const visuallyHidden = !!targetStyle && (
      targetStyle.display === 'none' ||
      targetStyle.visibility === 'hidden' ||
      targetStyle.visibility === 'collapse'
    );
    if (!target || !target.isConnected || target.closest?.('[hidden],[inert],[aria-hidden="true"]') || visuallyHidden) {
      emit(this, 'ui-step-missing', { index: this._index, step });
      emit(this, 'ui-error', { reason: 'target-not-found', step });
      return false;
    }
    this.restoreTarget();
    this.target = target;
    this.ensureOverlay();
    this._targetState = { describedBy: target.getAttribute('aria-describedby') };
    target.classList.add('ui-tour-target');
    const describedBy = (this._targetState.describedBy || '').split(/\s+/).filter(Boolean);
    if (!describedBy.includes(this.descriptionNode.id)) describedBy.push(this.descriptionNode.id);
    target.setAttribute('aria-describedby', describedBy.join(' '));
    this.titleNode.textContent = step.title || 'Step ' + (this._index + 1);
    this.descriptionNode.textContent = step.description || '';
    this.counter.textContent = (this._index + 1) + ' of ' + this.steps.length;
    this.previousButton.disabled = this._index === 0;
    this.nextButton.textContent = this._index === this.steps.length - 1 ? 'Finish' : 'Next';
    const reducedMotion = !!this._view?.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    try { target.scrollIntoView?.({ behavior: reducedMotion ? 'auto' : 'smooth', block: 'center', inline: 'nearest' }); }
    catch (error) {
      debugWarn('Could not scroll the tour target into view with the requested options.', error);
      try { target.scrollIntoView?.(); }
      catch (fallbackError) { debugWarn('Could not scroll the tour target into view.', fallbackError); }
    }
    this.schedulePosition();
    emit(this, 'ui-step', { index: this._index, step, target });
    return true;
  }
  onTourKey(event) {
    if (!this.open || event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey) return;
    if (event.key === 'Escape') {
      event.preventDefault();
      event.stopPropagation();
      this.end('escape');
      return;
    }
    if (event.key === 'ArrowRight') {
      event.preventDefault();
      this.nextStep();
      return;
    }
    if (event.key === 'ArrowLeft') {
      event.preventDefault();
      this.previous();
      return;
    }
    if (event.key !== 'Tab' || !this.panel) return;
    const focusable = [...this.panel.querySelectorAll('button:not(:disabled),a[href],input:not(:disabled),[tabindex]:not([tabindex="-1"])')];
    if (!focusable.length) { event.preventDefault(); this.panel.focus(); return; }
    const first = focusable[0], last = focusable[focusable.length - 1], active = this.ownerDocument.activeElement;
    if (event.shiftKey && (active === first || !this.panel.contains(active))) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && (active === last || !this.panel.contains(active))) {
      event.preventDefault();
      first.focus();
    }
  }
  schedulePosition() {
    const view = this._view || this.ownerDocument.defaultView;
    if (!view?.requestAnimationFrame) { this.positionPanel(); return; }
    if (this._positionFrame != null) return;
    this._positionFrame = view.requestAnimationFrame(() => {
      this._positionFrame = null;
      this.positionPanel();
    });
  }
  removeTourListeners() {
    if (this._onTourKey) this.ownerDocument.removeEventListener('keydown', this._onTourKey, true);
    if (this._onTourViewport) {
      this._view?.removeEventListener('resize', this._onTourViewport);
      this._view?.removeEventListener('scroll', this._onTourViewport, true);
    }
    if (this._positionFrame != null) {
      this._view?.cancelAnimationFrame?.(this._positionFrame);
      this._positionFrame = null;
    }
    this._tourObserver?.disconnect();
    this._tourObserver = null;
    this._onTourKey = null;
    this._onTourViewport = null;
  }
  positionPanel() {
    if (!this.panel || !this.layer?.isConnected) return;
    if (!this.target?.isConnected) { this.end('target-removed'); return; }
    const view = this._view || this.ownerDocument.defaultView;
    const root = this.ownerDocument.documentElement;
    // getBoundingClientRect() and fixed-position layers use the layout viewport,
    // whose width excludes the classic scrollbar in browsers that render one.
    const viewportWidth = Math.max(0, root.clientWidth || view?.innerWidth || 0);
    const viewportHeight = Math.max(0, root.clientHeight || view?.innerHeight || 0);
    const rect = this.target.getBoundingClientRect();
    const width = Math.max(0, Math.min(340, viewportWidth - 32));
    this.panel.style.width = width + 'px';
    const panelHeight = this.panel.getBoundingClientRect().height || this.panel.offsetHeight || 170;
    const gap = 12;
    const belowSpace = viewportHeight - rect.bottom - gap - 16;
    const aboveSpace = rect.top - gap - 16;
    const placeBelow = belowSpace >= panelHeight || belowSpace >= aboveSpace;
    const desiredTop = placeBelow ? rect.bottom + gap : rect.top - panelHeight - gap;
    const top = clamp(desiredTop, 16, Math.max(16, viewportHeight - panelHeight - 16));
    const desiredLeft = rect.left + (rect.width - width) / 2;
    const left = clamp(desiredLeft, 16, Math.max(16, viewportWidth - width - 16));
    this.panel.style.left = left + 'px';
    this.panel.style.top = top + 'px';

    const padding = 8;
    const holeLeft = clamp(rect.left - padding, 0, viewportWidth);
    const holeTop = clamp(rect.top - padding, 0, viewportHeight);
    const holeRight = clamp(rect.right + padding, 0, viewportWidth);
    const holeBottom = clamp(rect.bottom + padding, 0, viewportHeight);
    const holeHeight = Math.max(0, holeBottom - holeTop);
    const setRect = (part, x, y, w, h) => {
      part.style.left = x + 'px';
      part.style.top = y + 'px';
      part.style.width = Math.max(0, w) + 'px';
      part.style.height = Math.max(0, h) + 'px';
    };
    const [topPart, rightPart, bottomPart, leftPart] = this.scrimParts;
    setRect(topPart, 0, 0, viewportWidth, holeTop);
    setRect(rightPart, holeRight, holeTop, viewportWidth - holeRight, holeHeight);
    setRect(bottomPart, 0, holeBottom, viewportWidth, viewportHeight - holeBottom);
    setRect(leftPart, 0, holeTop, holeLeft, holeHeight);

    this.highlight.style.left = rect.left + 'px';
    this.highlight.style.top = rect.top + 'px';
    this.highlight.style.width = Math.max(0, rect.width) + 'px';
    this.highlight.style.height = Math.max(0, rect.height) + 'px';
  }
  restoreTarget() {
    if (!this.target) return;
    this.target.classList.remove('ui-tour-target');
    if (this._targetState?.describedBy == null) this.target.removeAttribute('aria-describedby');
    else this.target.setAttribute('aria-describedby', this._targetState.describedBy);
    this.target = null;
    this._targetState = null;
  }
  moveTo(index, direction) {
    for (let candidate = index; candidate >= 0 && candidate < this.steps.length; candidate += direction) {
      this._index = candidate;
      if (this.renderStep()) return true;
    }
    this.end(direction > 0 ? 'complete' : 'start');
    return false;
  }
  nextStep() {
    if (!this.open) return false;
    if (this._index >= this.steps.length - 1) { this.end('complete'); return true; }
    return this.moveTo(this._index + 1, 1);
  }
  previous() {
    if (!this.open || this._index <= 0) return false;
    return this.moveTo(this._index - 1, -1);
  }
  end(reason = 'programmatic') {
    if (!this.open) return;
    this.removeTourListeners();
    this.restoreTarget();
    this.layer?.remove();
    this._open = false;
    this._restoreFocus?.focus?.({ preventScroll: true });
    this._restoreFocus = null;
    emit(this, 'ui-close', { reason });
  }
  disconnectedCallback() { if (this.open) this.end('disconnect'); }
}
define('ui-tour', UITour);
