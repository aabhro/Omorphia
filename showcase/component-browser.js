(() => {
  'use strict';

  const $ = (selector, root = document) => root.querySelector(selector);
  const esc = (value) => String(value ?? '').replace(/[&<>"']/g, (char) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  }[char]));
  const slug = (value) => value.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  const options = '<ui-option value="a">Option A</ui-option><ui-option value="b">Option B</ui-option><ui-option value="c">Option C</ui-option>';

  const groups = [
    ['Fields', [
      ['ui-input', 'Custom text field.', '<ui-input label="Name" placeholder="Text"></ui-input>'],
      ['ui-textarea', 'Custom multiline field.', '<ui-textarea label="Notes" rows="3" placeholder="Text"></ui-textarea>'],
      ['ui-checkbox', 'Checkbox.', '<ui-checkbox label="Checkbox" checked></ui-checkbox>'],
      ['ui-radio', 'Radio group choice.', '<ui-radio name="r" value="a" label="First" checked></ui-radio><ui-radio name="r" value="b" label="Second"></ui-radio>'],
      ['ui-switch', 'Switch or toggle.', '<ui-switch label="Switch" checked></ui-switch>'],
      ['ui-range', 'Range slider.', '<ui-range label="Range" min="0" max="100" step="5" value="40"></ui-range>'],
      ['ui-number-input', 'Bounded decimal input with stepping.', '<ui-number-input label="Number" value="2" min="0" max="25" step="1"></ui-number-input>'],
      ['ui-duration-input', 'Duration input with seconds as its numeric value.', '<ui-duration-input id="duration-demo" label="Timeout" value="90" name="timeout"></ui-duration-input>'],
      ['ui-tag-input', 'Free-form tags with paste splitting, deduplication and limits.', '<ui-tag-input id="tags-demo" label="Tags" placeholder="Add a tag" max-tags="5" name="tags"></ui-tag-input>'],
      ['ui-otp-input', 'Segmented verification code input.', '<ui-otp-input label="Code" length="6"></ui-otp-input>'],
      ['ui-rating', 'Star rating with optional half steps.', '<ui-rating label="Rating" value="3.5" max="5" allow-half show-value></ui-rating>'],
      ['ui-rich-text-editor', 'Sanitized lightweight rich text editor.', '<ui-rich-text-editor label="Content" placeholder="Write…"></ui-rich-text-editor>'],
      ['ui-file-upload', 'Local file picker with drag and drop.', '<ui-file-upload label="Drop files here" multiple max-files="4"></ui-file-upload>'],
      ['ui-color-picker', 'Hue wheel, alpha, presets and hex input.', '<ui-color-picker label="Color" value="#a3a3a3" alpha></ui-color-picker>']
    ]],
    ['Selection', [
      ['ui-select / ui-option', 'Custom single or multiple select.', '<ui-select label="Select" placeholder="Choose" searchable>' + options + '</ui-select>'],
      ['ui-multi-select', 'Multi-choice with removable tags.', '<ui-multi-select label="Multi-select" placeholder="Choose">' + options + '</ui-multi-select>'],
      ['ui-combobox', 'Searchable selection with value creation.', '<ui-combobox id="combo" label="Combobox" placeholder="Search…" min-chars="1" allow-create></ui-combobox>'],
      ['ui-date-picker', 'Custom calendar date picker.', '<ui-date-picker label="Date" value="2026-11-30"></ui-date-picker>'],
      ['ui-date-range-picker', 'Paired date inputs with ordering, required and boundary validation.', '<ui-date-range-picker id="date-range-demo" label="Booking period" name="period" required min="2026-12-01" max="2026-12-31" start="2026-12-05" end="2026-12-12"></ui-date-range-picker>'],
      ['ui-time-picker', 'Custom analog time picker with editable text.', '<ui-time-picker label="Time" value="14:30" format="12h" step="5"></ui-time-picker>']
    ]],
    ['Actions and overlays', [
      ['ui-button', 'Buttons and button states.', '<ui-button variant="primary">Primary</ui-button><ui-button>Secondary</ui-button><ui-button variant="subtle">Subtle</ui-button><ui-button variant="destructive">Destructive</ui-button><ui-button loading>Loading</ui-button>'],
      ['ui-copy-button', 'Copy a value or the text/value of another element.', '<ui-copy-button value="npm install omorphia" label="Copy install command"></ui-copy-button>'],
      ['ui-icon', 'Bundled Lucide icons.', '<ui-icon name="search" label="Search"></ui-icon><ui-icon name="settings" label="Settings"></ui-icon><ui-icon name="trash-2" label="Delete"></ui-icon>'],
      ['ui-tooltip', 'Hover and focus tooltip.', '<ui-tooltip content="Copy to clipboard" placement="top"><ui-button icon="copy">Copy</ui-button></ui-tooltip>'],
      ['ui-modal', 'Dialog with body and footer.', '<ui-button onclick="document.getElementById(\'modal\').show()">Open modal</ui-button><ui-modal id="modal" heading="Modal">Dialog content.<div slot="footer"><ui-button variant="subtle" onclick="this.closest(\'ui-modal\').close()">Cancel</ui-button><ui-button variant="primary" onclick="this.closest(\'ui-modal\').close(\'ok\')">Confirm</ui-button></div></ui-modal>'],
      ['ui-popover', 'Anchored floating content.', '<ui-popover placement="bottom-start"><ui-button slot="trigger" icon="settings">Popover</ui-button><div class="ui-stack ui-gap-3"><ui-switch label="Option one" checked></ui-switch><ui-switch label="Option two"></ui-switch></div></ui-popover>'],
      ['ui-dropdown / ui-menu-item', 'Keyboard-accessible action menu.', '<ui-dropdown placement="bottom-start"><ui-button slot="trigger" icon-end="chevron-down">Dropdown</ui-button><ui-menu-item value="rename" label="Rename" icon="pencil"></ui-menu-item><ui-menu-item value="copy" label="Duplicate" icon="copy"></ui-menu-item><ui-menu-item value="delete" label="Delete" icon="trash-2" destructive></ui-menu-item></ui-dropdown>'],
      ['ui-drawer', 'Off-canvas drawer or sheet.', '<ui-button onclick="document.getElementById(\'drawer\').show()">Open drawer</ui-button><ui-drawer id="drawer" heading="Drawer" placement="right" size="md">Drawer content.<div slot="footer"><ui-button variant="subtle" onclick="document.getElementById(\'drawer\').close()">Close</ui-button></div></ui-drawer>'],
      ['Omorphia.toast()', 'Compact, non-blocking status messages with optional detail and an action.', '<div class="toast-demo-actions" aria-label="Notification examples"><ui-button id="toast-neutral" variant="subtle" onclick="Omorphia.toast({title:\'Changes saved\',description:\'Your latest edits are ready.\'})">Default</ui-button><ui-button id="toast-success" variant="subtle" onclick="Omorphia.toast({title:\'Changes saved\',description:\'Your preferences were updated.\',variant:\'success\'})">Success</ui-button><ui-button id="toast-error" variant="subtle" onclick="Omorphia.toast({title:\'Could not save changes\',description:\'Check your connection and try again.\',variant:\'danger\'})">Error</ui-button><ui-button id="toast-action" variant="subtle" onclick="Omorphia.toast({title:\'File moved\',description:\'The file was moved to Archive.\',variant:\'success\',action:{label:\'Undo\',onClick:()=>Omorphia.toast({title:\'Move undone\',variant:\'info\'})}})">With action</ui-button></div>'],
      ['Omorphia.confirm()', 'Confirmation dialog API without a custom tag.', '<ui-button onclick="Omorphia.confirm({title:\'Confirm?\',message:\'Continue with this action?\',confirmLabel:\'Continue\',cancelLabel:\'Cancel\'})">Confirm</ui-button>']
    ]],
    ['Navigation', [
      ['ui-breadcrumbs', 'Compact hierarchical navigation with a current-page announcement.', '<ui-breadcrumbs id="breadcrumbs-demo"></ui-breadcrumbs>'],
      ['ui-toolbar', 'Roving-focus toolbar for related actions.', '<ui-toolbar label="Text formatting"><ui-button icon="bold" label="Bold"></ui-button><ui-button icon="italic" label="Italic"></ui-button><ui-button icon="underline" label="Underline"></ui-button></ui-toolbar>'],
      ['ui-context-menu', 'Right-click or use Shift+F10 for a contextual action menu.', '<div class="ui-context-demo" id="context-target" tabindex="0">Right-click this surface or press Shift + F10</div><ui-context-menu id="context-menu-demo" for="#context-target"><ui-menu-item value="rename" label="Rename" icon="pencil"></ui-menu-item><ui-menu-item value="duplicate" label="Duplicate" icon="copy"></ui-menu-item><ui-menu-item value="delete" label="Delete" icon="trash-2" destructive></ui-menu-item></ui-context-menu>'],
      ['ui-menubar', 'Application menu bar with keyboard navigation.', '<ui-menubar label="Application"><ui-dropdown><ui-button slot="trigger">File</ui-button><ui-menu-item value="new" label="New"></ui-menu-item><ui-menu-item value="open" label="Open"></ui-menu-item></ui-dropdown><ui-dropdown><ui-button slot="trigger">Edit</ui-button><ui-menu-item value="copy" label="Copy"></ui-menu-item><ui-menu-item value="paste" label="Paste"></ui-menu-item></ui-dropdown></ui-menubar>'],
      ['ui-navigation-menu', 'Responsive navigation links with nested groups.', '<ui-navigation-menu id="navigation-menu-demo"></ui-navigation-menu>'],
      ['ui-shortcut', 'Platform-aware keyboard shortcut display.', '<ui-shortcut shortcut="mod+shift+k"></ui-shortcut>'],
      ['ui-tabs / ui-tab', 'Tab navigation and panels.', '<ui-tabs value="a"><ui-tab label="First" value="a">First panel</ui-tab><ui-tab label="Second" value="b">Second panel</ui-tab><ui-tab label="Third" value="c">Third panel</ui-tab></ui-tabs>'],
      ['ui-pagination', 'Page navigation.', '<ui-pagination total="24" page="6"></ui-pagination>'],
      ['ui-accordion / ui-accordion-item', 'Animated disclosure sections.', '<ui-accordion><ui-accordion-item heading="First" open>First panel</ui-accordion-item><ui-accordion-item heading="Second">Second panel</ui-accordion-item></ui-accordion>'],
      ['ui-sidebar / ui-sidebar-item', 'Responsive navigation.', '<div class="frame"><ui-sidebar heading="Sidebar" collapsible label="Sidebar"><ui-sidebar-item icon="house" href="#" active>Home</ui-sidebar-item><ui-sidebar-item icon="settings" href="#">Settings</ui-sidebar-item></ui-sidebar></div>'],
      ['ui-search', 'Search with local or async suggestions.', '<ui-search id="search" autocomplete placeholder="Search…"></ui-search>'],
      ['ui-command-palette / ui-command', 'Global command search and actions.', '<ui-button icon="command" onclick="document.querySelector(\'ui-command-palette\').open()">Open palette</ui-button><span class="ui-small ui-muted"><span class="ui-kbd">Ctrl</span> <span class="ui-kbd">Shift</span> <span class="ui-kbd">K</span></span>'],
      ['ui-tour', 'Guided tour over existing page elements.', '<ui-button id="t1">First target</ui-button><ui-button id="t2">Second target</ui-button><ui-button icon="sparkles" variant="primary" onclick="document.getElementById(\'tour\').start()">Start tour</ui-button><ui-tour id="tour"></ui-tour>']
    ]],
    ['Authentication', [
      ['ui-auth-email', 'Email validation with common domain typo detection and one-tap correction.', '<ui-auth-email required></ui-auth-email>'],
      ['ui-auth-username', 'Live username rules and optional server-backed availability checks.', '<ui-auth-username minlength="3"></ui-auth-username>'],
      ['ui-auth-password', 'Password strength meter, live requirements, reveal control and secure generator.', '<ui-auth-password autocomplete="new-password" required></ui-auth-password>'],
      ['ui-auth-passkey', 'WebAuthn sign-in or registration with real browser capability and backend states.', '<ui-auth-passkey></ui-auth-passkey>'],
      ['ui-auth-verification', 'Segmented one-time code verification with automatic submit and resend cooldown.', '<ui-auth-verification challenge-id="demo-challenge"></ui-auth-verification>'],
      ['ui-otp-input', 'Standalone segmented one-time code input with paste and keyboard navigation.', '<ui-otp-input label="Verification code" length="6"></ui-otp-input>'],
      ['ui-oauth-button', 'Configurable OAuth sign-in button with provider logos and authorization-code flows.', '<div class="ui-stack ui-gap-2"><ui-oauth-button provider="google" logo="google">Continue with Google</ui-oauth-button><ui-oauth-button provider="discord" logo="discord">Continue with Discord</ui-oauth-button><ui-oauth-button provider="github" logo="github">Continue with GitHub</ui-oauth-button></div>'],
      ['Sign-up form', 'A composed account-creation form built from the authentication controls, with local validation and no fake backend success.', '<div class="auth-signup-demo" id="auth-signup-form"><header class="auth-signup-heading"><p class="ui-small ui-muted">CREATE AN ACCOUNT</p><h2>Create your account</h2><p class="ui-small ui-muted">A practical example combining email, username and password controls.</p></header><div class="auth-signup-fields"><ui-auth-email id="auth-signup-email" label="Email address" placeholder="you@example.com" required></ui-auth-email><ui-auth-username id="auth-signup-username" label="Username" placeholder="Choose a username" minlength="3" maxlength="24"></ui-auth-username><ui-auth-password id="auth-signup-password" label="Password" placeholder="Create a strong password" autocomplete="new-password" minlength="12" required></ui-auth-password></div><ui-button id="auth-signup-validate" variant="primary" block>Validate details</ui-button><p class="auth-signup-status" id="auth-signup-status" aria-live="polite">Complete the fields to validate the form locally.</p><p class="auth-signup-note">This preview does not create an account or send your details. Connect your own signup endpoint to finish the flow.</p></div>'],
      ['Authentication toolkit', 'Interactive password strength, TOTP, recovery-code and passkey capability demos, plus backend flow integration examples.', '<div class="auth-demo ui-stack ui-gap-4"><section class="auth-demo-section"><h3>Password strength</h3><ui-auth-password id="auth-strength-password" autocomplete="new-password" placeholder="Try a password"></ui-auth-password><p class="ui-small ui-muted" id="auth-strength-result" aria-live="polite">Strength and requirements update as you type.</p></section><section class="auth-demo-section"><h3>Authenticator codes (TOTP)</h3><p class="ui-small ui-muted">Generate a local demo secret and a time-based code. No secret is sent anywhere.</p><div class="auth-actions"><ui-button id="auth-totp-create" variant="subtle">Generate secret</ui-button><ui-button id="auth-totp-code" variant="subtle" disabled>Generate code</ui-button></div><ui-input id="auth-totp-secret" label="Base32 secret" readonly placeholder="Generate a secret first"></ui-input><ui-input id="auth-totp-output" label="Current code" readonly placeholder="6-digit code"></ui-input><ui-input id="auth-totp-verify" label="Verify a code" placeholder="Enter a 6-digit code" inputmode="numeric"></ui-input><ui-button id="auth-totp-check" variant="subtle" disabled>Verify code</ui-button><p class="ui-small ui-muted" id="auth-totp-result" aria-live="polite">Codes rotate every 30 seconds.</p></section><section class="auth-demo-section"><h3>Recovery codes</h3><p class="ui-small ui-muted">Generate one-time recovery codes and SHA-256 hashes for a backend integration example.</p><ui-button id="auth-recovery-generate" variant="subtle">Generate 8 recovery codes</ui-button><pre id="auth-recovery-output" class="auth-output" aria-live="polite">Codes will appear here. Treat generated codes as secrets.</pre></section><section class="auth-demo-section"><h3>Passkey support</h3><p class="ui-small ui-muted" id="auth-passkey-support" aria-live="polite">Checking browser support…</p></section><section class="auth-demo-section"><h3>Backend-connected flows</h3><p class="ui-small ui-muted">Login, signup, password reset, email verification, magic links, account recovery, second-factor verification, sessions, devices and login history are endpoint-driven. Configure your own HTTPS endpoints and server-side verification.</p><pre class="auth-output"><code>const login = new Omorphia.LoginFlow({ url: "/api/auth/login" });&#10;await login.submit({ identifier, password, remember: true });&#10;&#10;const signup = new Omorphia.SignupFlow({ url: "/api/auth/signup" });&#10;await signup.submit({ email, username, password });&#10;&#10;await Omorphia.requestMagicLink(email, { url: "/api/auth/magic-link" });&#10;await Omorphia.requestPasswordReset(email, { url: "/api/auth/password-reset" });&#10;await Omorphia.sendVerificationEmail(email, { url: "/api/auth/verify-email" });&#10;&#10;const sessions = new Omorphia.SessionManager({&#10;  listUrl: "/api/sessions",&#10;  revokeUrl: "/api/sessions/revoke",&#10;  revokeOthersUrl: "/api/sessions/revoke-others"&#10;});&#10;await sessions.list();</code></pre><p class="ui-small ui-muted">The demo intentionally does not send credentials or call placeholder endpoints. Your backend must validate credentials, challenges, TOTP, recovery-code use and session permissions.</p></section></div>']
    ]],
    ['Developer tools', [
      ['ui-code-block', 'Theme-aware code display with safe markup, line numbers and copy.', '<ui-code-block id="code-demo" language="js" title="Example" line-numbers></ui-code-block>'],
      ['ui-json-viewer', 'Bounded, collapsible JSON inspection with cycle handling.', '<ui-json-viewer id="json-demo" label="Response payload" collapsed-depth="2"></ui-json-viewer>'],
      ['ui-diff-viewer', 'Bounded line-based text comparison.', '<ui-diff-viewer id="diff-demo" mode="unified" label="Changes"></ui-diff-viewer>']
    ]],
    ['Data and status', [
      ['ui-chart', 'Accessible SVG line, area, and bar charts with a tabular data alternative.', '<ui-chart id="chart-demo" label="Weekly activity" type="line"></ui-chart>'],
      ['ui-calendar', 'Locale-aware date calendar with keyboard navigation and date bounds.', '<ui-calendar id="calendar-demo" label="Project calendar" value="2026-12-10" min="2026-12-01" max="2026-12-31"></ui-calendar>'],
      ['ui-kanban', 'Task board with drag and keyboard card movement.', '<ui-kanban id="kanban-demo" label="Project tasks"></ui-kanban>'],
      ['ui-progress-ring', 'Accessible determinate progress indicator.', '<ui-progress-ring value="68" max="100" label="Upload progress" show-value></ui-progress-ring>'],
      ['ui-sparkline', 'Compact accessible trend line.', '<ui-sparkline id="sparkline-demo" label="Weekly activity"></ui-sparkline>'],
      ['ui-stat-card', 'Compact metric with optional context and trend.', '<ui-stat-card label="Active users" value="12,480" description="Compared with previous week" trend="up" trend-label="8.4%"></ui-stat-card>'],
      ['ui-data-table', 'Sortable, filterable, paginated table with stable row identity.', '<ui-data-table id="table" row-key="id" page-size="3" selectable sortable filterable label="Table"></ui-data-table>'],
      ['ui-virtual-list', 'Windowed fixed-height list for very large collections.', '<ui-virtual-list id="virtual-demo" label="Large list" height="320" item-height="40"></ui-virtual-list>'],
      ['ui-filter-builder', 'Structured all/any filter rules over application-defined fields.', '<ui-filter-builder id="filter-builder-demo" label="Filters"></ui-filter-builder>'],
      ['ui-activity-feed', 'Bounded chronological activity log with semantic timestamps.', '<ui-activity-feed id="activity-demo" label="Recent activity"></ui-activity-feed>'],
      ['ui-tree-view', 'Expandable, selectable hierarchy.', '<ui-tree-view id="tree" label="Tree" selectable drag-drop></ui-tree-view>'],
      ['ui-split-panel', 'Resizable panes.', '<ui-split-panel direction="horizontal" sizes="40,60" min-size="20" max-size="80" style="height:160px"><div slot="start" class="split-sample">Start</div><div slot="end" class="split-sample">End</div></ui-split-panel>'],
      ['ui-stepper / ui-step', 'Multi-stage flow.', '<ui-stepper linear><ui-step label="One" value="one">First step.</ui-step><ui-step label="Two" value="two">Second step.</ui-step><ui-step label="Three" value="three">Third step.</ui-step></ui-stepper>'],
      ['ui-timeline / ui-timeline-item', 'Timeline of events.', '<ui-timeline><ui-timeline-item title="Created" time="09:30" status="complete" icon="check">Done.</ui-timeline-item><ui-timeline-item title="Running" time="10:15" status="current" icon="loader">In progress.</ui-timeline-item><ui-timeline-item title="Pending" time="Next">Waiting.</ui-timeline-item></ui-timeline>'],
      ['ui-skeleton', 'Loading placeholders.', '<ui-skeleton variant="avatar" label="Loading"></ui-skeleton><ui-skeleton variant="text" lines="3" width="240px" label="Loading"></ui-skeleton>'],
      ['ui-empty-state', 'Empty, no-result or status state.', '<ui-empty-state icon="inbox" title="Nothing here" description="Items you add will appear here."><ui-button size="sm">Add item</ui-button></ui-empty-state>']
    ]]
  ];

  const flat = [];
  const nodes = groups.map(([group, items], index) => ({
    id: 'g' + index,
    label: group,
    icon: 'folder',
    children: items.map(([tag, desc, html]) => {
      const id = slug(tag);
      flat.push({ id, group, tag, desc, html });
      return { id, label: tag, icon: 'file-text' };
    })
  }));

  const index = $('#idx');
  const stage = $('#stage');
  const filter = $('#filter');
  let current = null;

  function draw(list, selected) {
    index.data = list;
    index.expanded = list.map((node) => node.id);
    index.value = selected ? [selected] : [];
    $('#tree-empty').hidden = list.length > 0;
  }

  function showHome() {
    current = null;
    index.value = [];
    stage.innerHTML = '<section class="landing"><img class="landing-mark" src="./assets/logo.svg" alt="Omorphia"><h1>Omorphia</h1><p>A small, considered foundation for browser interfaces.</p><p class="landing-description">Omorphia is a dependency-free UI library built with native web components. Add one stylesheet and one script to use its controls, overlays and data components.</p><ui-button id="browse" variant="subtle" icon-end="arrow-down">View components</ui-button></section>';
    stage.scrollTop = 0;
    document.title = 'Omorphia · Components';
    try { history.replaceState(null, '', location.pathname + location.search); } catch {}
    $('#browse').addEventListener('click', () => {
      filter.value = '';
      draw(nodes, null);
      if (flat[0]) show(flat[0].id);
      if (matchMedia('(max-width: 760px)').matches) setMobileOpen(true);
    });
  }

  function show(id) {
    const component = flat.find((entry) => entry.id === id);
    if (!component) return;
    current = id;
    index.value = [id];
    stage.innerHTML = '<div class="component-page"><p class="kind">' + esc(component.group) + '</p><h1>' + esc(component.tag) + '</h1><p class="lede">' + esc(component.desc) + '</p><div class="demo">' + component.html + '</div><div class="bar"><span>Markup</span><ui-button id="copy" variant="subtle" size="sm" icon="copy">Copy</ui-button></div><pre tabindex="0" aria-label="Markup for ' + esc(component.tag) + '">' + esc(component.html.replace(/></g, '>\n<')) + '</pre></div>';
    $('#copy').addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(component.html);
        Omorphia.toast({ title: 'Markup copied', variant: 'success', duration: 1800 });
      } catch {
        Omorphia.toast({ title: 'Copy unavailable', description: 'Select the markup and copy it manually.', variant: 'warning' });
      }
    });

    const by = (selector) => stage.querySelector(selector);
    if (by('#breadcrumbs-demo')) by('#breadcrumbs-demo').items = [{ label: 'Home', href: '#' }, { label: 'Library', href: '#' }, { label: 'Components', current: true }];
    if (by('#sparkline-demo')) by('#sparkline-demo').values = [12, 18, 15, 22, 19, 27, 25, 31];
    if (by('#navigation-menu-demo')) by('#navigation-menu-demo').items = [
      { label: 'Overview', href: '#overview', current: true },
      { label: 'Projects', children: [{ label: 'Active', href: '#active' }, { label: 'Archived', href: '#archived' }] },
      { label: 'Settings', href: '#settings' }
    ];
    if (by('#chart-demo')) {
      by('#chart-demo').series = [{ key: 'visitors', label: 'Visitors' }, { key: 'signups', label: 'Signups' }];
      by('#chart-demo').data = [
        { label: 'Mon', visitors: 24, signups: 7 }, { label: 'Tue', visitors: 30, signups: 10 },
        { label: 'Wed', visitors: 27, signups: 8 }, { label: 'Thu', visitors: 39, signups: 13 },
        { label: 'Fri', visitors: 45, signups: 16 }, { label: 'Sat', visitors: 34, signups: 12 },
        { label: 'Sun', visitors: 49, signups: 19 }
      ];
    }
    if (by('#calendar-demo')) by('#calendar-demo').disabledDates = ['2026-12-12', '2026-12-19'];
    if (by('#kanban-demo')) by('#kanban-demo').data = [
      { id: 'backlog', title: 'Backlog', items: [{ id: 'audit', title: 'Audit components', description: 'Review keyboard and focus behavior' }, { id: 'docs', title: 'Update documentation' }] },
      { id: 'progress', title: 'In progress', items: [{ id: 'calendar', title: 'Build calendar component' }] },
      { id: 'done', title: 'Done', items: [{ id: 'tokens', title: 'Define semantic tokens' }] }
    ];
    if (by('#combo')) by('#combo').data = [
      { value: 'a', label: 'Option A' },
      { value: 'b', label: 'Option B' },
      { value: 'c', label: 'Option C' }
    ];
    if (by('#search')) by('#search').data = ['Alpha', 'Beta', 'Gamma', 'Delta', 'Epsilon'].map((label) => ({ label }));
    if (by('#date-range-demo')) {
      by('#date-range-demo').value = { start: '2026-12-05', end: '2026-12-12' };
    }
    if (by('#duration-demo')) by('#duration-demo').value = 90;
    if (by('#tags-demo')) by('#tags-demo').value = ['omorphia', 'v2'];
    if (by('#virtual-demo')) {
      by('#virtual-demo').renderItem = (item) => {
        const row = document.createElement('span');
        row.textContent = item.label;
        return row;
      };
      by('#virtual-demo').items = Array.from({ length: 5000 }, (_, index) => ({ label: 'Item ' + String(index + 1).padStart(4, '0') }));
    }
    if (by('#filter-builder-demo')) {
      by('#filter-builder-demo').fields = [
        { key: 'status', label: 'Status', operators: ['equals', 'not-equals', 'contains'] },
        { key: 'owner', label: 'Owner', operators: ['contains', 'equals'] },
        { key: 'priority', label: 'Priority', operators: ['equals', 'starts-with'] }
      ];
      by('#filter-builder-demo').rules = [{ field: 'status', operator: 'equals', value: 'Active' }];
    }
    if (by('#activity-demo')) by('#activity-demo').items = [
      { id: 'created', title: 'Project created', actor: 'Abhro', time: '09:20', datetime: '2026-12-02T09:20:00' },
      { id: 'updated', title: 'Settings updated', description: 'Theme and accessibility preferences saved', actor: 'You', time: '10:05', datetime: '2026-12-02T10:05:00' },
      { id: 'published', title: 'Release prepared', actor: 'System', time: '11:10', datetime: '2026-12-02T11:10:00' }
    ];
    if (by('#code-demo')) by('#code-demo').value = [
      "import { UIVirtualList } from 'omorphia';",
      '',
      'const list = document.querySelector(\'#items\');',
      'list.items = records;'
    ].join('\\n');
    if (by('#json-demo')) {
      const payload = { status: 'ok', count: 3, items: [{ id: 1, label: 'Alpha' }, { id: 2, label: 'Beta' }, { id: 3, label: 'Gamma' }] };
      payload.self = payload;
      by('#json-demo').value = payload;
    }
    if (by('#diff-demo')) {
      by('#diff-demo').beforeText = 'const status = "draft";\\nconst version = 1;';
      by('#diff-demo').afterText = 'const status = "ready";\\nconst version = 2;\\nconst stable = true;';
    }
    if (by('#table')) {
      by('#table').columns = [
        { key: 'name', label: 'Name' },
        { key: 'type', label: 'Type' },
        { key: 'status', label: 'Status' }
      ];
      by('#table').data = [
        ['atlas', 'Atlas', 'Web', 'Active'],
        ['meridian', 'Meridian', 'Library', 'Review'],
        ['northstar', 'Northstar', 'Mobile', 'Active'],
        ['orbit', 'Orbit', 'API', 'Paused'],
        ['still', 'Still', 'Desktop', 'Draft']
      ].map(([id, name, type, status]) => ({ id, name, type, status }));
    }
    if (by('#tree')) {
      by('#tree').data = [{
        id: 'root',
        label: 'Root',
        icon: 'folder',
        children: [
          { id: 'folder', label: 'Folder', icon: 'folder', children: [
            { id: 'file-one', label: 'File one', icon: 'file-text' },
            { id: 'file-two', label: 'File two', icon: 'file-text' }
          ] },
          { id: 'file-three', label: 'File three', icon: 'file-text' }
        ]
      }];
      by('#tree').expanded = ['root', 'folder'];
    }
    if (by('#auth-strength-password')) {
      const field = by('#auth-strength-password');
      const result = by('#auth-strength-result');
      const updateStrength = () => {
        const assessment = Omorphia.assessPasswordStrength(field.value);
        result.textContent = assessment.level[0].toUpperCase() + assessment.level.slice(1) + ' · ' + assessment.score + '/' + assessment.maxScore + ' checks passed' + (assessment.valid ? ' · meets the local checks' : '');
      };
      field.addEventListener('ui-input', updateStrength);
      field.addEventListener('ui-change', updateStrength);
      field.addEventListener('ui-auth-generate', updateStrength);
      by('#auth-totp-create').addEventListener('click', () => {
        const secret = Omorphia.createTotpSecret();
        by('#auth-totp-secret').value = secret;
        by('#auth-totp-code').disabled = false;
        by('#auth-totp-check').disabled = false;
        by('#auth-totp-result').textContent = 'Secret generated locally. Use it only for this demonstration.';
      });
      by('#auth-totp-code').addEventListener('click', async () => {
        try {
          const code = await Omorphia.generateTotp(by('#auth-totp-secret').value);
          by('#auth-totp-output').value = code;
          by('#auth-totp-result').textContent = 'Generated at ' + new Date().toLocaleTimeString() + '. Refresh after the 30-second time step.';
        } catch (error) {
          by('#auth-totp-result').textContent = error.message;
        }
      });
      by('#auth-totp-check').addEventListener('click', async () => {
        const valid = await Omorphia.verifyTotp(by('#auth-totp-secret').value, by('#auth-totp-verify').value);
        by('#auth-totp-result').textContent = valid ? 'Code verified.' : 'Code is invalid or expired.';
      });
      by('#auth-recovery-generate').addEventListener('click', async () => {
        const prepared = await Omorphia.prepareRecoveryCodes({ count: 8 });
        by('#auth-recovery-output').textContent = prepared.codes.join('\\n') + '\\n\\nSHA-256 hashes (store these server-side):\\n' + prepared.hashes.join('\\n');
      });
      by('#auth-passkey-support').textContent = Omorphia.passkey.supported()
        ? 'WebAuthn is available in this browser. Registration and sign-in require your own challenge and verification endpoints.'
        : 'WebAuthn is unavailable in this browser or current context.';
    }
    if (by('#auth-signup-form')) {
      const email = by('#auth-signup-email');
      const username = by('#auth-signup-username');
      const password = by('#auth-signup-password');
      const status = by('#auth-signup-status');
      const validate = () => {
        const emailValid = !!email.value && email.checkValidity();
        const usernameValid = /^[A-Za-z0-9_-]{3,24}$/.test(username.value);
        const passwordValid = !!password.value && password.checkValidity();

        if (!emailValid) email.reportValidity();
        else if (!usernameValid) username.focus();
        else if (!passwordValid) password.reportValidity();

        const valid = emailValid && usernameValid && passwordValid;
        status.dataset.state = valid ? 'success' : 'error';
        status.textContent = valid
          ? 'All fields pass local validation. Connect your signup endpoint to create the account.'
          : 'Check the email address, username format and password requirements, then try again.';
      };

      by('#auth-signup-validate').addEventListener('click', validate);
      for (const field of [email, username, password]) {
        field.addEventListener('ui-input', () => {
          status.dataset.state = '';
          status.textContent = 'Details changed. Validate them again when you are ready.';
        });
      }
    }

    if (by('#tour')) by('#tour').steps = [
      { selector: '#t1', title: 'First target', description: 'The tour highlights an existing element.' },
      { selector: '#t2', title: 'Second target', description: 'Then moves to the next one.' }
    ];

    stage.scrollTop = 0;
    document.title = component.tag + ' · Omorphia';
    try { history.replaceState(null, '', '#' + id); } catch {}
  }

  function setMobileOpen(open) {
    const sidebar = $('#sidebar');
    const trigger = $('#mobile-menu');
    const overlay = $('#mobile-overlay');
    sidebar.classList.toggle('is-open', open);
    overlay.hidden = !open;
    trigger?.setAttribute('aria-expanded', String(open));
  }

  document.addEventListener('ui-oauth-error', (event) => {
    Omorphia.toast({
      title: 'OAuth is not configured',
      description: event.detail.error,
      variant: 'warning'
    });
  });

  index.addEventListener('ui-change', (event) => {
    const id = event.detail.value?.[0];
    if (!id) return;
    if (id.startsWith('g')) {
      index.toggle(id);
      index.value = current ? [current] : [];
      return;
    }
    show(id);
    setMobileOpen(false);
  });

  filter.addEventListener('ui-input', (event) => {
    const query = String(event.detail.value || '').trim().toLowerCase();
    const list = nodes.map((group) => ({
      ...group,
      children: group.children.filter((child) => {
        const item = flat.find((entry) => entry.id === child.id);
        return (child.label + ' ' + (item?.desc || '')).toLowerCase().includes(query);
      })
    })).filter((group) => group.children.length);
    draw(list, list.some((group) => group.children.some((child) => child.id === current)) ? current : null);
  });

  $('#home').addEventListener('click', (event) => {
    event.preventDefault();
    showHome();
    setMobileOpen(false);
  });
  $('#mobile-menu').addEventListener('click', () => setMobileOpen(!$('#sidebar').classList.contains('is-open')));
  $('#mobile-overlay').addEventListener('click', () => setMobileOpen(false));
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') setMobileOpen(false);
  });

  const accentRoot = document.documentElement.style;
  const accentKey = 'omorphia-components-accent';
  const setAccent = (value) => {
    if (value) accentRoot.setProperty('--accent', value);
    else accentRoot.removeProperty('--accent');
    try {
      if (value) localStorage.setItem(accentKey, value);
      else localStorage.removeItem(accentKey);
    } catch {}
  };
  try {
    const saved = localStorage.getItem(accentKey);
    if (saved) {
      setAccent(saved);
      $('#accent').value = saved;
    }
  } catch {}
  $('#accent').addEventListener('ui-change', (event) => setAccent(event.target.value));
  $('#accent-reset').addEventListener('click', () => {
    setAccent('');
    $('#accent').value = '#f5f5f5';
  });

  draw(nodes, null);
  const initial = flat.some((item) => '#' + item.id === location.hash) ? location.hash.slice(1) : null;
  if (initial) show(initial);
  else showHome();

  Omorphia.commands.register([
    { id: 'home', label: 'Go to Omorphia home', group: 'Navigation', icon: 'house', onSelect: showHome },
    ...flat.map((item) => ({
      id: item.id,
      label: item.tag,
      group: item.group,
      icon: 'component',
      onSelect: () => show(item.id)
    }))
  ]);
})();
