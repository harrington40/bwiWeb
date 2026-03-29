'use client';

import React, { useEffect, useRef, useState, useCallback } from 'react';
import * as go from 'gojs';
import {
  Download, Upload, RotateCcw, ZoomIn, ZoomOut, Sun, Moon,
  Plus, X, Save, UserPlus, Trash2, Pencil
} from 'lucide-react';
import clsx from 'clsx';

// ─── Church data ──────────────────────────────────────────────────────────────

const INITIAL_NODE_DATA: go.ObjectData[] = [
  { key: 1,  name: 'Rev. John Mensah',        title: 'Senior Pastor',          dept: 'Leadership', email: 'pastor@florchurch.org',          phone: '+233 20 111 2222' },
  { key: 2,  name: 'Rev. Sarah Boateng',       title: 'Associate Pastor',       dept: 'Leadership', email: 'sarah@florchurch.org',            phone: '+233 20 333 4444', parent: 1 },
  { key: 3,  name: 'Elder Emmanuel Asante',    title: 'Chair, Elder Board',     dept: 'Elders',     email: 'elder.asante@florchurch.org',     phone: '+233 20 555 6666', parent: 1 },
  { key: 4,  name: 'Deacon James Appiah',      title: 'Chair, Deacon Board',    dept: 'Deacons',    email: 'deacon.appiah@florchurch.org',    phone: '+233 20 777 8888', parent: 1 },
  { key: 5,  name: 'Minister Grace Ofori',     title: 'Ministries Director',    dept: 'Ministries', email: 'ministries@florchurch.org',       phone: '+233 20 999 0000', parent: 1 },
  { key: 6,  name: 'Elder Francis Owusu',      title: 'Elder – Finance',        dept: 'Elders',     email: 'elder.owusu@florchurch.org',      phone: '+233 24 111 2222', parent: 3 },
  { key: 7,  name: 'Elder Abena Poku',         title: 'Elder – Pastoral Care',  dept: 'Elders',     email: 'elder.poku@florchurch.org',       phone: '+233 24 333 4444', parent: 3 },
  { key: 8,  name: 'Elder Kwame Osei',         title: 'Elder – Missions',       dept: 'Elders',     email: 'elder.osei@florchurch.org',       phone: '+233 24 555 6666', parent: 3 },
  { key: 9,  name: 'Deacon Nana Amoah',        title: 'Deacon – Facilities',    dept: 'Deacons',    email: 'deacon.amoah@florchurch.org',     phone: '+233 26 111 2222', parent: 4 },
  { key: 10, name: 'Deaconess Akua Mensah',    title: 'Deaconess – Hospitality',dept: 'Deacons',    email: 'deaconess.mensah@florchurch.org', phone: '+233 26 333 4444', parent: 4 },
  { key: 11, name: 'Deacon Kofi Adu',          title: 'Deacon – Outreach',      dept: 'Deacons',    email: 'deacon.adu@florchurch.org',       phone: '+233 26 555 6666', parent: 4 },
  { key: 12, name: 'Sis. Miriam Tetteh',       title: 'Worship Arts Leader',    dept: 'Worship',    email: 'worship@florchurch.org',          phone: '+233 27 111 2222', parent: 5 },
  { key: 13, name: 'Bro. Daniel Frimpong',     title: 'Youth Ministry Leader',  dept: 'Youth',      email: 'youth@florchurch.org',            phone: '+233 27 333 4444', parent: 5 },
  { key: 14, name: 'Sis. Joyce Acheampong',    title: "Children's Ministry Ldr",dept: 'Children',   email: 'children@florchurch.org',         phone: '+233 27 555 6666', parent: 5 },
  { key: 15, name: 'Sis. Comfort Asare',       title: "Women's Ministry Leader",dept: 'Women',      email: 'women@florchurch.org',            phone: '+233 27 777 8888', parent: 5 },
  { key: 16, name: 'Bro. Samuel Boakye',       title: "Men's Ministry Leader",  dept: 'Men',        email: 'men@florchurch.org',              phone: '+233 27 999 0000', parent: 5 },
];

// ─── Department colour palette ────────────────────────────────────────────────

const DEPT_COLORS: Record<string, { stripe: string; badge: string; badgeText: string }> = {
  Leadership: { stripe: '#C9A84C', badge: '#C9A84C22', badgeText: '#a07830' },
  Elders:     { stripe: '#1E3A5F', badge: '#1E3A5F22', badgeText: '#1E3A5F' },
  Deacons:    { stripe: '#0D9488', badge: '#0D948822', badgeText: '#0D9488' },
  Ministries: { stripe: '#9333EA', badge: '#9333EA22', badgeText: '#9333EA' },
  Worship:    { stripe: '#6366F1', badge: '#6366F122', badgeText: '#6366F1' },
  Youth:      { stripe: '#F97316', badge: '#F9731622', badgeText: '#F97316' },
  Children:   { stripe: '#F43F5E', badge: '#F43F5E22', badgeText: '#F43F5E' },
  Women:      { stripe: '#EC4899', badge: '#EC489922', badgeText: '#EC4899' },
  Men:        { stripe: '#0284C7', badge: '#0284C722', badgeText: '#0284C7' },
};
const DEFAULT_COLOR = { stripe: '#6B7280', badge: '#6B728022', badgeText: '#6B7280' };
const getDeptColor = (dept: string) => DEPT_COLORS[dept] ?? DEFAULT_COLOR;

// ─── GoJS Theme colours ───────────────────────────────────────────────────────

const THEMES = {
  dark: {
    bg: '#1a1f2e',
    grid: '#263040',
    nodeBg: '#1d2535',
    nodeBorder: '#2a3348',
    nameColor: '#e8eaf6',
    titleColor: '#9ba3c4',
    btnBg: '#263040',
    btnText: '#9ba3c4',
    btnHover: '#2f3d56',
    linkColor: '#375470',
    selectionColor: '#C9A84C',
  },
  light: {
    bg: '#f3f4f6',
    grid: '#e5e7eb',
    nodeBg: '#ffffff',
    nodeBorder: '#e2e8f0',
    nameColor: '#1e293b',
    titleColor: '#64748b',
    btnBg: '#f1f5f9',
    btnText: '#475569',
    btnHover: '#e2e8f0',
    linkColor: '#94a3b8',
    selectionColor: '#C9A84C',
  },
};

// ─── Inspector form data ──────────────────────────────────────────────────────
interface FormData { name: string; title: string; dept: string; email: string; phone: string; parent: string }
const EMPTY_FORM: FormData = { name: '', title: '', dept: 'Leadership', email: '', phone: '', parent: '' };

// ─── Main component ───────────────────────────────────────────────────────────

export default function OrgChartContent() {
  const diagramRef = useRef<HTMLDivElement>(null);
  const diagramObj  = useRef<go.Diagram | null>(null);
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');
  const [selected, setSelected] = useState<go.ObjectData | null>(null);
  const [modal, setModal] = useState<{ mode: 'add' | 'edit'; data: FormData; key?: number; parentKey?: number } | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<go.ObjectData | null>(null);
  const themeRef = useRef(theme);
  themeRef.current = theme;

  // ── Build GoJS diagram ──────────────────────────────────────────────────────
  useEffect(() => {
    if (!diagramRef.current) return;

    const $ = go.GraphObject.make;
    const t = THEMES[theme];

    // ── Helpers ──
    const stripeColor = (d: go.ObjectData) => getDeptColor(d.dept).stripe;
    const badgeColor  = (d: go.ObjectData) => getDeptColor(d.dept).badge;
    const badgeText   = (d: go.ObjectData) => getDeptColor(d.dept).badgeText;

    // Shared button style
    const actionBtn = (icon: string, click: (e: go.InputEvent, obj: go.GraphObject) => void) =>
      $(go.Panel, 'Auto',
        { cursor: 'pointer', click },
        $(go.Shape, 'RoundedRectangle', {
          fill: t.btnBg, stroke: t.nodeBorder, strokeWidth: 1,
          parameter1: 6,
          mouseEnter: (_e, shape) => { (shape as go.Shape).fill = t.btnHover; },
          mouseLeave: (_e, shape) => { (shape as go.Shape).fill = t.btnBg; },
        }),
        $(go.Panel, 'Horizontal', { padding: new go.Margin(5, 14) },
          $(go.Picture, { width: 13, height: 13, source: icon, margin: new go.Margin(0, 5, 0, 0) }),
          $(go.TextBlock, icon === '/icons/email.svg' ? 'Email' : 'Phone', { font: '11px Inter, sans-serif', stroke: t.btnText })
        )
      );

    // ── Node template ──
    const nodeTemplate = $(go.Node, 'Auto',
      {
        selectionAdornmentTemplate: $(go.Adornment, 'Auto',
          $(go.Shape, 'RoundedRectangle', { fill: null, stroke: t.selectionColor, strokeWidth: 2, parameter1: 10 }),
          $(go.Placeholder)
        ),
        isShadowed: true,
        shadowBlur: 12,
        shadowOffset: new go.Point(0, 4),
        shadowColor: 'rgba(0,0,0,0.3)',
        click: (_e, node) => setSelected((node as go.Node).data),
        contextMenu: $(go.Adornment, 'Vertical',
          $('ContextMenuButton',
            $(go.TextBlock, '➕  Add Direct Report', { font: '12px Inter, sans-serif', stroke: '#1e293b', margin: new go.Margin(4, 8) }),
            {
              click: (_e, obj) => {
                const node = (obj.part as go.Adornment).adornedPart as go.Node;
                openAdd(node.data.key);
              }
            }
          ),
          $('ContextMenuButton',
            $(go.TextBlock, '✏️  Edit Details', { font: '12px Inter, sans-serif', stroke: '#1e293b', margin: new go.Margin(4, 8) }),
            {
              click: (_e, obj) => {
                const node = (obj.part as go.Adornment).adornedPart as go.Node;
                openEdit(node.data);
              }
            }
          ),
          $('ContextMenuButton',
            $(go.TextBlock, '🗑️  Remove & Subtree', { font: '12px Inter, sans-serif', stroke: '#dc2626', margin: new go.Margin(4, 8) }),
            {
              click: (_e, obj) => {
                const node = (obj.part as go.Adornment).adornedPart as go.Node;
                setDeleteTarget(node.data);
              }
            }
          ),
        ),
      },
      new go.Binding('location', 'loc', go.Point.parse).makeTwoWay(go.Point.stringify),

      // ── Card shell ──
      $(go.Shape, 'RoundedRectangle', {
        fill: t.nodeBg, stroke: t.nodeBorder, strokeWidth: 1, parameter1: 10,
      }),

      $(go.Panel, 'Table', { minSize: new go.Size(220, 1), defaultRowSeparatorStroke: t.nodeBorder, defaultRowSeparatorStrokeWidth: 1 },

        // Row 0 – coloured stripe + name + dept badge + avatar
        $(go.Panel, 'Table',
          { row: 0, column: 0, padding: new go.Margin(12, 12, 10, 0), stretch: go.Stretch.Horizontal },

          // Left colour stripe
          $(go.Shape, { column: 0, width: 5, stretch: go.Stretch.Vertical, strokeWidth: 0, parameter1: 8 },
            new go.Binding('fill', '', stripeColor)
          ),

          // Name + title + dept badge
          $(go.Panel, 'Vertical', { column: 1, alignment: go.Spot.Left, padding: new go.Margin(0, 8) },
            $(go.Panel, 'Horizontal', { alignment: go.Spot.Left },
              $(go.TextBlock, {
                font: 'bold 13px Inter, sans-serif',
                stroke: t.nameColor,
                maxSize: new go.Size(130, NaN),
                wrap: go.Wrap.Fit,
                isMultiline: false,
                overflow: go.TextOverflow.Ellipsis,
              }, new go.Binding('text', 'name')),
              // Dept badge
              $(go.Panel, 'Auto', { margin: new go.Margin(0, 0, 0, 6) },
                $(go.Shape, 'RoundedRectangle', { strokeWidth: 0, parameter1: 10 },
                  new go.Binding('fill', '', badgeColor)
                ),
                $(go.TextBlock, {
                  font: 'bold 9px Inter, sans-serif',
                  margin: new go.Margin(2, 6),
                }, new go.Binding('text', 'dept'), new go.Binding('stroke', '', badgeText))
              ),
            ),
            $(go.TextBlock, {
              font: '11px Inter, sans-serif',
              stroke: t.titleColor,
              margin: new go.Margin(3, 0, 0, 0),
              maxSize: new go.Size(140, NaN),
              isMultiline: false,
              overflow: go.TextOverflow.Ellipsis,
            }, new go.Binding('text', 'title')),
          ),

          // Avatar circle
          $(go.Panel, 'Auto', { column: 2, alignment: go.Spot.Right, margin: new go.Margin(0, 8) },
            $(go.Shape, 'Circle', { width: 42, height: 42, strokeWidth: 2 },
              new go.Binding('stroke', '', stripeColor)
            ),
            $(go.TextBlock, {
              font: 'bold 14px Inter, sans-serif',
              stroke: '#fff',
              alignment: go.Spot.Center,
            }, new go.Binding('text', 'name', (n: string) =>
              n.split(' ').filter(Boolean).slice(0, 2).map((w: string) => w[0]).join('').toUpperCase()
            ))
          ),
        ),

        // Row 1 – Email + Phone buttons
        $(go.Panel, 'Horizontal',
          { row: 1, column: 0, padding: new go.Margin(8, 12), alignment: go.Spot.Left },
          // Email button
          $(go.Panel, 'Auto',
            { cursor: 'pointer', margin: new go.Margin(0, 6, 0, 0) },
            new go.Binding('click', 'email', (email: string) => () => {
              if (email) window.open(`mailto:${email}`);
            }),
            $(go.Shape, 'RoundedRectangle', {
              fill: t.btnBg, stroke: t.nodeBorder, strokeWidth: 1, parameter1: 6,
              mouseEnter: (_e, s) => { (s as go.Shape).fill = t.btnHover; },
              mouseLeave: (_e, s) => { (s as go.Shape).fill = t.btnBg; },
            }),
            $(go.Panel, 'Horizontal', { padding: new go.Margin(5, 14) },
              $(go.TextBlock, '✉', { font: '11px sans-serif', stroke: t.btnText, margin: new go.Margin(0, 4, 0, 0) }),
              $(go.TextBlock, 'Email', { font: '11px Inter, sans-serif', stroke: t.btnText })
            )
          ),
          // Phone button
          $(go.Panel, 'Auto',
            { cursor: 'pointer' },
            new go.Binding('click', 'phone', (phone: string) => () => {
              if (phone) window.open(`tel:${phone}`);
            }),
            $(go.Shape, 'RoundedRectangle', {
              fill: t.btnBg, stroke: t.nodeBorder, strokeWidth: 1, parameter1: 6,
              mouseEnter: (_e, s) => { (s as go.Shape).fill = t.btnHover; },
              mouseLeave: (_e, s) => { (s as go.Shape).fill = t.btnBg; },
            }),
            $(go.Panel, 'Horizontal', { padding: new go.Margin(5, 14) },
              $(go.TextBlock, '☎', { font: '11px sans-serif', stroke: t.btnText, margin: new go.Margin(0, 4, 0, 0) }),
              $(go.TextBlock, 'Phone', { font: '11px Inter, sans-serif', stroke: t.btnText })
            )
          ),
        ),
      )
    );

    // ── Link template ──
    const linkTemplate = $(go.Link,
      { routing: go.Routing.Orthogonal, corner: 6, selectable: false },
      $(go.Shape, { strokeWidth: 2 },
        new go.Binding('stroke', '', (data: go.ObjectData, link: go.Link) => {
          const fromNode = link.fromNode;
          if (!fromNode) return THEMES[themeRef.current].linkColor;
          return getDeptColor(fromNode.data.dept).stripe;
        })
      )
    );

    // GoJS v3 removed Diagram.background — set it on the div directly
    diagramRef.current.style.background = t.bg;

    // ── Diagram ──
    const diagram = $(go.Diagram, diagramRef.current, {
      'undoManager.isEnabled': true,
      layout: $(go.TreeLayout, {
        angle: 90,
        layerSpacing: 48,
        nodeSpacing: 20,
        compaction: go.TreeCompaction.None,
        arrangement: go.TreeArrangement.FixedRoots,
      }),
      'animationManager.isEnabled': true,
      padding: new go.Margin(30),
      nodeTemplate,
      linkTemplate,
    });

    // Grid
    diagram.grid = $(go.Panel, 'Grid',
      $(go.Shape, 'LineH', { stroke: t.grid, strokeWidth: 0.5 }),
      $(go.Shape, 'LineV', { stroke: t.grid, strokeWidth: 0.5 }),
    );
    diagram.toolManager.mouseWheelBehavior = go.WheelMode.Zoom;

    // Load data
    const savedJson = typeof window !== 'undefined' ? localStorage.getItem('church-gojs-org') : null;
    let nodeDataArray = INITIAL_NODE_DATA;
    if (savedJson) {
      try { nodeDataArray = JSON.parse(savedJson); } catch { /* ignore */ }
    }
    diagram.model = new go.TreeModel(nodeDataArray);

    // Save on change
    diagram.addModelChangedListener((e) => {
      if (e.isTransactionFinished) {
        const data = (diagram.model as go.TreeModel).nodeDataArray;
        localStorage.setItem('church-gojs-org', JSON.stringify(data));
      }
    });

    diagramObj.current = diagram;

    return () => {
      diagram.div = null!;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [theme]);

  // ── Re-theme without full rebuild ───────────────────────────────────────────
  // (handled by tearing down and rebuilding via the theme dep in useEffect)

  // ── Modal helpers ────────────────────────────────────────────────────────────
  const openAdd = useCallback((parentKey?: number) => {
    const nodes = (diagramObj.current?.model as go.TreeModel | null)?.nodeDataArray ?? [];
    setModal({
      mode: 'add',
      data: { ...EMPTY_FORM, parent: parentKey != null ? String(parentKey) : '' },
      parentKey,
    });
  }, []);

  const openEdit = useCallback((nodeData: go.ObjectData) => {
    setModal({
      mode: 'edit',
      key: nodeData.key as number,
      data: {
        name: nodeData.name ?? '',
        title: nodeData.title ?? '',
        dept: nodeData.dept ?? 'Leadership',
        email: nodeData.email ?? '',
        phone: nodeData.phone ?? '',
        parent: nodeData.parent != null ? String(nodeData.parent) : '',
      },
    });
  }, []);

  const handleSave = useCallback((form: FormData) => {
    const diag = diagramObj.current;
    if (!diag) return;
    const model = diag.model as go.TreeModel;
    model.startTransaction('save member');
    if (modal?.mode === 'edit' && modal.key != null) {
      const node = model.findNodeDataForKey(modal.key);
      if (node) {
        model.setDataProperty(node, 'name', form.name);
        model.setDataProperty(node, 'title', form.title);
        model.setDataProperty(node, 'dept', form.dept);
        model.setDataProperty(node, 'email', form.email);
        model.setDataProperty(node, 'phone', form.phone);
        if (form.parent !== '') model.setParentKeyForNodeData(node, Number(form.parent));
        else model.setParentKeyForNodeData(node, undefined);
        setSelected({ ...node });
      }
    } else {
      const maxKey = Math.max(0, ...model.nodeDataArray.map((n) => n.key as number));
      const newNode: go.ObjectData = {
        key: maxKey + 1, name: form.name, title: form.title, dept: form.dept,
        email: form.email, phone: form.phone,
        ...(form.parent !== '' ? { parent: Number(form.parent) } : {}),
      };
      model.addNodeData(newNode);
    }
    model.commitTransaction('save member');
    setModal(null);
  }, [modal]);

  const handleDelete = useCallback((nodeData: go.ObjectData) => {
    const diag = diagramObj.current;
    if (!diag) return;
    const model = diag.model as go.TreeModel;
    // Collect all keys in subtree
    const collectKeys = (key: number): number[] => {
      const children = model.nodeDataArray.filter((n) => n.parent === key).map((n) => n.key as number);
      return [key, ...children.flatMap(collectKeys)];
    };
    const toRemove = collectKeys(nodeData.key as number);
    model.startTransaction('delete member');
    toRemove.forEach((k) => {
      const nd = model.findNodeDataForKey(k);
      if (nd) model.removeNodeData(nd);
    });
    model.commitTransaction('delete member');
    setDeleteTarget(null);
    setSelected(null);
  }, []);

  // ── Toolbar actions ──────────────────────────────────────────────────────────
  const zoomIn  = () => diagramObj.current?.commandHandler.increaseZoom();
  const zoomOut = () => diagramObj.current?.commandHandler.decreaseZoom();
  const zoomFit = () => diagramObj.current?.commandHandler.zoomToFit();
  const undo    = () => diagramObj.current?.commandHandler.undo();
  const redo    = () => diagramObj.current?.commandHandler.redo();

  const handleExport = () => {
    const model = diagramObj.current?.model as go.TreeModel | null;
    if (!model) return;
    const json = JSON.stringify({ nodeDataArray: model.nodeDataArray }, null, 2);
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a'); a.href = url; a.download = 'church-org.json'; a.click();
    URL.revokeObjectURL(url);
  };

  const handleImport = () => {
    const input = document.createElement('input');
    input.type = 'file'; input.accept = '.json';
    input.onchange = (e) => {
      const file = (e.target as HTMLInputElement).files?.[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = (ev) => {
        try {
          const parsed = JSON.parse(ev.target?.result as string);
          const arr = parsed.nodeDataArray ?? parsed;
          if (!Array.isArray(arr)) return alert('Invalid format');
          const diag = diagramObj.current!;
          diag.model = new go.TreeModel(arr);
          localStorage.setItem('church-gojs-org', JSON.stringify(arr));
        } catch { alert('Invalid JSON file.'); }
      };
      reader.readAsText(file);
    };
    input.click();
  };

  const handleReset = () => {
    const diag = diagramObj.current;
    if (!diag) return;
    diag.model = new go.TreeModel(INITIAL_NODE_DATA.map((d) => ({ ...d })));
    localStorage.removeItem('church-gojs-org');
    setSelected(null);
  };

  const allNodes = (diagramObj.current?.model as go.TreeModel | null)?.nodeDataArray ?? [];

  const t = THEMES[theme];

  return (
    /*
     * GoJS requires the canvas div to have a CONCRETE pixel height.
     * We use height:100vh on the outer shell so every flex child
     * receives a definite height. minHeight:0 on flex children lets
     * them shrink below their content size (required for overflow).
     */
    <div style={{
      display: 'flex', flexDirection: 'column',
      height: '100vh', overflow: 'hidden',
      background: t.bg,
    }}>

      {/* ── Header bar (sits under fixed 80px navbar) ── */}
      <div style={{
        flexShrink: 0, paddingTop: 80,
        background: '#0f172a', color: '#fff',
      }}>
        <div style={{
          padding: '12px 16px',
          display: 'flex', flexWrap: 'wrap', alignItems: 'center',
          justifyContent: 'space-between', gap: 10,
        }}>
          {/* Title */}
          <div>
            <h1 style={{ margin: 0, fontSize: 20, fontWeight: 700, display: 'flex', alignItems: 'center', gap: 8 }}>
              <span style={{ color: '#C9A84C' }}>⛪</span> Church Organization Chart
            </h1>
            <p style={{ margin: 0, fontSize: 11, color: '#94a3b8', marginTop: 2 }}>
              Right-click any card · Drag to reparent · Scroll to zoom
            </p>
          </div>

          {/* Toolbar */}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, alignItems: 'center' }}>
            {/* Zoom group */}
            <div style={{ display: 'flex', background: 'rgba(255,255,255,0.1)', borderRadius: 8, overflow: 'hidden' }}>
              <ToolBtn onClick={zoomIn}  title="Zoom In"><ZoomIn  size={14} /></ToolBtn>
              <ToolBtn onClick={zoomFit} title="Fit to screen" style={{ fontSize: 11, fontFamily: 'monospace', padding: '5px 10px' }}>Fit</ToolBtn>
              <ToolBtn onClick={zoomOut} title="Zoom Out"><ZoomOut size={14} /></ToolBtn>
            </div>
            {/* Theme */}
            <ToolBtn onClick={() => setTheme(th => th === 'dark' ? 'light' : 'dark')}>
              {theme === 'dark' ? <><Sun size={14} /> Light</> : <><Moon size={14} /> Dark</>}
            </ToolBtn>
            {/* Add root */}
            <ToolBtn
              onClick={() => openAdd(undefined)}
              style={{ background: '#C9A84C', fontWeight: 700 }}
            ><Plus size={14} /> Add Root</ToolBtn>
            <ToolBtn onClick={handleExport}><Download size={14} /> Export</ToolBtn>
            <ToolBtn onClick={handleImport}><Upload   size={14} /> Import</ToolBtn>
            <ToolBtn onClick={handleReset}><RotateCcw size={14} /> Reset</ToolBtn>
          </div>
        </div>

        {/* ── Department legend ── */}
        <div style={{
          display: 'flex', flexWrap: 'wrap', gap: 6, alignItems: 'center',
          padding: '6px 16px 10px',
          borderTop: `1px solid ${t.nodeBorder}`,
          background: t.nodeBg,
        }}>
          <span style={{ fontSize: 10, fontWeight: 700, textTransform: 'uppercase', letterSpacing: 1, color: t.titleColor, marginRight: 4 }}>
            Depts:
          </span>
          {Object.entries(DEPT_COLORS).map(([dept, c]) => (
            <span key={dept} style={{
              display: 'inline-flex', alignItems: 'center', gap: 5,
              fontSize: 11, fontWeight: 600, padding: '2px 8px', borderRadius: 20,
              color: c.badgeText, background: c.badge, border: `1px solid ${c.stripe}55`,
            }}>
              <span style={{ width: 7, height: 7, borderRadius: '50%', background: c.stripe, display: 'inline-block' }} />
              {dept}
            </span>
          ))}
        </div>
      </div>

      {/* ── Main area: chart + inspector ── */}
      <div style={{ flex: 1, display: 'flex', overflow: 'hidden', minHeight: 0 }}>

        {/* GoJS canvas — flex:1 + minHeight:0 + minWidth:0 give it concrete px dimensions */}
        <div
          ref={diagramRef}
          style={{ flex: 1, minHeight: 0, minWidth: 0 }}
        />

        {/* Inspector panel */}
        <div style={{
          width: 248, flexShrink: 0,
          display: 'flex', flexDirection: 'column',
          overflowY: 'auto', minHeight: 0,
          borderLeft: `1px solid ${t.nodeBorder}`,
          background: t.nodeBg,
        }}>
          {/* Panel header */}
          <div style={{
            padding: '10px 14px', flexShrink: 0,
            background: '#0f172a', borderBottom: `1px solid ${t.nodeBorder}`,
          }}>
            <p style={{ margin: 0, color: '#fff', fontWeight: 600, fontSize: 13 }}>Member Inspector</p>
          </div>

          {selected ? (
            <div style={{ padding: 14, display: 'flex', flexDirection: 'column', gap: 14 }}>
              {/* Avatar block */}
              <div style={{
                borderRadius: 12, padding: '10px 12px',
                display: 'flex', alignItems: 'center', gap: 10,
                background: getDeptColor(selected.dept).badge,
              }}>
                <div style={{
                  width: 42, height: 42, borderRadius: '50%', flexShrink: 0,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  background: getDeptColor(selected.dept).stripe,
                  color: '#fff', fontWeight: 700, fontSize: 14,
                }}>
                  {(selected.name as string).split(' ').filter(Boolean).slice(0, 2).map((w: string) => w[0]).join('').toUpperCase()}
                </div>
                <div>
                  <p style={{ margin: 0, fontWeight: 700, fontSize: 13, color: t.nameColor }}>{selected.name as string}</p>
                  <p style={{ margin: 0, fontSize: 11, color: t.titleColor }}>{selected.title as string}</p>
                </div>
              </div>

              {/* Fields */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8, fontSize: 12, color: t.nameColor }}>
                {[
                  { label: 'Department', value: selected.dept as string },
                  { label: 'Email',      value: (selected.email as string) || '—' },
                  { label: 'Phone',      value: (selected.phone as string) || '—' },
                ].map(({ label, value }) => (
                  <div key={label}>
                    <p style={{ margin: 0, fontSize: 9, fontWeight: 700, textTransform: 'uppercase', letterSpacing: 1, color: t.titleColor, marginBottom: 2 }}>{label}</p>
                    <p style={{ margin: 0, wordBreak: 'break-all' }}>{value}</p>
                  </div>
                ))}
              </div>

              {/* Action buttons */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: 6, borderTop: `1px solid ${t.nodeBorder}`, paddingTop: 10 }}>
                <InspectorBtn color="#C9A84C" bg="#C9A84C22" onClick={() => openAdd(selected.key as number)}>
                  <UserPlus size={13} /> Add Direct Report
                </InspectorBtn>
                <InspectorBtn color="#60a5fa" bg="#3b82f622" onClick={() => openEdit(selected)}>
                  <Pencil size={13} /> Edit Details
                </InspectorBtn>
                <InspectorBtn color="#f87171" bg="#ef444422" onClick={() => setDeleteTarget(selected)}>
                  <Trash2 size={13} /> Remove &amp; Subtree
                </InspectorBtn>
              </div>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: 180, padding: 16, textAlign: 'center', gap: 8 }}>
              <span style={{ fontSize: 32, opacity: 0.25 }}>👤</span>
              <p style={{ margin: 0, fontSize: 11, color: t.titleColor }}>Click a card to inspect and edit member details</p>
            </div>
          )}

          {/* Stats */}
          <div style={{ marginTop: 'auto', borderTop: `1px solid ${t.nodeBorder}`, padding: '10px 14px', flexShrink: 0 }}>
            <p style={{ margin: '0 0 8px', fontSize: 9, fontWeight: 700, textTransform: 'uppercase', letterSpacing: 1, color: t.titleColor }}>Chart Stats</p>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8, textAlign: 'center' }}>
              {[
                { label: 'Members', value: (diagramObj.current?.model as go.TreeModel | null)?.nodeDataArray.length ?? INITIAL_NODE_DATA.length },
                { label: 'Depts',   value: new Set(((diagramObj.current?.model as go.TreeModel | null)?.nodeDataArray ?? INITIAL_NODE_DATA).map(n => n.dept)).size },
              ].map(({ label, value }) => (
                <div key={label} style={{ background: t.btnBg, borderRadius: 8, padding: 8 }}>
                  <p style={{ margin: 0, fontSize: 20, fontWeight: 700, color: t.nameColor }}>{value}</p>
                  <p style={{ margin: 0, fontSize: 10, color: t.titleColor }}>{label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* ── Edit / Add modal ── */}
      {modal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md">
            <div className="flex items-center justify-between p-5 border-b">
              <h2 className="font-serif font-bold text-lg text-navy-900">
                {modal.mode === 'add' ? 'Add New Member' : 'Edit Member'}
              </h2>
              <button onClick={() => setModal(null)} className="p-1.5 hover:bg-gray-100 rounded-lg"><X className="w-4 h-4 text-gray-500" /></button>
            </div>
            <MemberForm
              initial={modal.data}
              nodes={(diagramObj.current?.model as go.TreeModel | null)?.nodeDataArray ?? INITIAL_NODE_DATA}
              editKey={modal.key}
              onSave={handleSave}
              onCancel={() => setModal(null)}
            />
          </div>
        </div>
      )}

      {/* ── Delete confirm ── */}
      {deleteTarget && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-sm p-6 text-center space-y-4">
            <div className="w-14 h-14 bg-red-100 rounded-full flex items-center justify-center mx-auto">
              <Trash2 className="w-7 h-7 text-red-500" />
            </div>
            <div>
              <h3 className="font-serif font-bold text-lg text-navy-900">Remove Member</h3>
              <p className="text-gray-600 text-sm mt-1">
                Remove <strong>{deleteTarget.name as string}</strong> and all their direct reports?
              </p>
            </div>
            <div className="flex gap-3 justify-center">
              <button onClick={() => setDeleteTarget(null)} className="px-5 py-2 rounded-lg text-sm text-gray-600 hover:bg-gray-100">Cancel</button>
              <button onClick={() => handleDelete(deleteTarget)} className="px-5 py-2 rounded-lg text-sm bg-red-500 hover:bg-red-600 text-white font-semibold">Remove</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// ─── Toolbar button helper ────────────────────────────────────────────────────

function ToolBtn({ onClick, title, children, style }: {
  onClick: () => void; title?: string;
  children: React.ReactNode; style?: React.CSSProperties;
}) {
  return (
    <button
      onClick={onClick}
      title={title}
      style={{
        display: 'inline-flex', alignItems: 'center', gap: 5,
        padding: '5px 10px', background: 'rgba(255,255,255,0.10)',
        border: 'none', borderRadius: 8, cursor: 'pointer',
        color: '#e2e8f0', fontSize: 12, fontWeight: 500,
        transition: 'background 0.15s',
        ...style,
      }}
      onMouseEnter={(e) => { (e.currentTarget as HTMLButtonElement).style.background = 'rgba(255,255,255,0.20)'; }}
      onMouseLeave={(e) => { (e.currentTarget as HTMLButtonElement).style.background = (style?.background as string) ?? 'rgba(255,255,255,0.10)'; }}
    >
      {children}
    </button>
  );
}

// ─── Inspector action button helper ──────────────────────────────────────────

function InspectorBtn({ onClick, color, bg, children }: {
  onClick: () => void; color: string; bg: string; children: React.ReactNode;
}) {
  return (
    <button
      onClick={onClick}
      style={{
        width: '100%', display: 'flex', alignItems: 'center', gap: 7,
        padding: '7px 10px', borderRadius: 8, border: 'none',
        background: bg, color, fontSize: 12, fontWeight: 600, cursor: 'pointer',
        transition: 'opacity 0.15s',
      }}
      onMouseEnter={(e) => { (e.currentTarget as HTMLButtonElement).style.opacity = '0.8'; }}
      onMouseLeave={(e) => { (e.currentTarget as HTMLButtonElement).style.opacity = '1'; }}
    >
      {children}
    </button>
  );
}

// ─── Member form component ────────────────────────────────────────────────────

const DEPT_OPTIONS = Object.keys(DEPT_COLORS);

function MemberForm({ initial, nodes, editKey, onSave, onCancel }: {
  initial: FormData;
  nodes: go.ObjectData[];
  editKey?: number;
  onSave: (f: FormData) => void;
  onCancel: () => void;
}) {
  const [form, setForm] = useState<FormData>(initial);
  const set = (k: keyof FormData, v: string) => setForm((f) => ({ ...f, [k]: v }));

  return (
    <form onSubmit={(e) => { e.preventDefault(); if (form.name && form.title) onSave(form); }} className="p-5 space-y-3">
      <div>
        <label className="block text-xs font-semibold text-gray-600 mb-1">Full Name *</label>
        <input className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-teal-400"
          value={form.name} onChange={(e) => set('name', e.target.value)} required placeholder="Rev. John Mensah" />
      </div>
      <div>
        <label className="block text-xs font-semibold text-gray-600 mb-1">Title / Role *</label>
        <input className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-teal-400"
          value={form.title} onChange={(e) => set('title', e.target.value)} required placeholder="Senior Pastor" />
      </div>
      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className="block text-xs font-semibold text-gray-600 mb-1">Department</label>
          <select className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-teal-400"
            value={form.dept} onChange={(e) => set('dept', e.target.value)}>
            {DEPT_OPTIONS.map((d) => <option key={d}>{d}</option>)}
            <option value="Other">Other</option>
          </select>
        </div>
        <div>
          <label className="block text-xs font-semibold text-gray-600 mb-1">Reports To</label>
          <select className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-teal-400"
            value={form.parent} onChange={(e) => set('parent', e.target.value)}>
            <option value="">— Root —</option>
            {nodes.filter((n) => n.key !== editKey).map((n) => (
              <option key={n.key as number} value={n.key as number}>{n.name as string}</option>
            ))}
          </select>
        </div>
      </div>
      <div>
        <label className="block text-xs font-semibold text-gray-600 mb-1">Email</label>
        <input type="email" className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-teal-400"
          value={form.email} onChange={(e) => set('email', e.target.value)} placeholder="member@florchurch.org" />
      </div>
      <div>
        <label className="block text-xs font-semibold text-gray-600 mb-1">Phone</label>
        <input className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-teal-400"
          value={form.phone} onChange={(e) => set('phone', e.target.value)} placeholder="+233 20 000 0000" />
      </div>
      <div className="flex justify-end gap-2 pt-2">
        <button type="button" onClick={onCancel} className="px-4 py-2 rounded-lg text-sm text-gray-600 hover:bg-gray-100 transition-colors">Cancel</button>
        <button type="submit" className="flex items-center gap-1.5 px-4 py-2 bg-teal-500 hover:bg-teal-600 text-white rounded-lg text-sm font-semibold transition-colors">
          <Save className="w-4 h-4" /> Save
        </button>
      </div>
    </form>
  );
}
