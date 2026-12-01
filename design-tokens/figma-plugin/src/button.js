// Builds the "Button" page: QBtn as Figma component sets, every variant
// bound to the Quasar variables / effect styles. VARIABLES and ELEVATION
// are prepended by design-tokens/build.mjs.
//
// Geometry mirrors ui/src/components/btn/QBtn.sass + use-btn.js:
//   font size  = size preset (xs 8 … md 14 … xl 24), weight 500, uppercase
//   padding    = 4px 16px, min-height 2.572em, line-height / icon 1.715em
//   icon gap   = 12px (.on-left / .on-right)
//   radius     = rectangle 3px · push 7px · rounded 28px · square 0 · round 50%
//   shadow     = standard & push: shadow-2, standard :active shadow-5
//   push       = 3px bottom border rgba(0,0,0,.15), removed while :active
//   hover      = .q-focus-helper: currentColor at 15% (focus 22%)
//   disabled   = opacity .7, loading = content hidden + spinner 1.715em

const PAGE_MARK = 'quasar-kit'
const SIZES = [ 'xs', 'sm', 'md', 'lg', 'xl' ]
const DESIGNS = [ 'Standard', 'Unelevated', 'Push', 'Outline', 'Flat' ]
const SHAPES = [ 'Rectangle', 'Rounded', 'Square' ]
const STATES = [ 'Default', 'Hover', 'Focus', 'Active', 'Disabled', 'Loading' ]

const EM_MIN_HEIGHT = 2.572
const EM_LINE = 1.715
const ROUND_EM = 3
const OVERLAY = { Hover: 0.15, Focus: 0.22, Active: 0.15 }

const warnings = []

// ---------------------------------------------------------------- variables

let varByName
let kitCollection

async function initVariables () {
  const all = await figma.variables.getLocalVariablesAsync()
  varByName = new Map(all.map(v => [ v.name, v ]))
}

async function getKitCollection () {
  if (kitCollection !== undefined) return kitCollection
  const cols = await figma.variables.getLocalVariableCollectionsAsync()
  kitCollection = cols.find(c => c.name === 'Quasar') ?? figma.variables.createVariableCollection('Quasar')
  return kitCollection
}

// existing variable (e.g. from Tokens Studio) or a new one in "Quasar"
async function variable (name) {
  const def = VARIABLES[ name ]
  if (def === undefined) throw new Error(`unknown token ${ name }`)
  const existing = varByName.get(name)
  if (existing !== undefined) {
    if (existing.resolvedType === def.type) return existing
    warnings.push(`${ name }: existing variable is ${ existing.resolvedType }, expected ${ def.type } – created a Quasar copy`)
  }
  const col = await getKitCollection()
  const v = figma.variables.createVariable(name, col, def.type)
  v.setValueForMode(col.modes[ 0 ].modeId, def.value)
  v.description = def.description
  varByName.set(name, v)
  return v
}

async function boundPaint (name, opacity = 1) {
  const def = VARIABLES[ name ]
  const { r, g, b, a } = def.value
  const paint = { type: 'SOLID', color: { r, g, b }, opacity: a * opacity }
  const bound = figma.variables.setBoundVariableForPaint(paint, 'color', await variable(name))
  return { ...bound, opacity: a * opacity }
}

async function bind (node, field, name) {
  try { node.setBoundVariable(field, await variable(name)) }
  catch (e) { warnings.push(`bind ${ field } → ${ name }: ${ e.message }`) }
}

async function bindRadius (node, name, value) {
  node.cornerRadius = value
  if (name === null) return
  for (const f of [ 'topLeftRadius', 'topRightRadius', 'bottomLeftRadius', 'bottomRightRadius' ]) {
    await bind(node, f, name)
  }
}

// ---------------------------------------------------------- effect styles

let effectStyles
async function elevationStyle (level) {
  const name = `elevation/down/${ level }`
  if (effectStyles === undefined) effectStyles = await figma.getLocalEffectStylesAsync()
  const found = effectStyles.find(s => s.name === name)
  if (found !== undefined) return found
  const style = figma.createEffectStyle()
  style.name = name
  style.description = `$shadow-${ level }`
  const effects = []
  for (const l of ELEVATION[ name ]) {
    const { r, g, b, a } = VARIABLES[ l.color ].value
    const effect = {
      type: 'DROP_SHADOW', visible: true, blendMode: 'NORMAL', showShadowBehindNode: false,
      color: { r, g, b, a }, offset: { x: l.x, y: l.y }, radius: l.blur, spread: l.spread
    }
    effects.push(figma.variables.setBoundVariableForEffect(effect, 'color', await variable(l.color)))
  }
  style.effects = effects
  effectStyles.push(style)
  return style
}

// -------------------------------------------------------------------- icon

let iconComponent
function placeholderIcon (parent) {
  // 24×24 "info" glyph, the same placeholder the Quasar community kit uses
  const c = figma.createComponent()
  c.name = 'Icon/Placeholder'
  c.resize(24, 24)
  c.fills = []
  const ring = figma.createEllipse()
  ring.resize(20, 20)
  ring.x = 2; ring.y = 2
  ring.fills = []
  ring.strokes = [ { type: 'SOLID', color: { r: 0, g: 0, b: 0 } } ]
  ring.strokeWeight = 2
  ring.name = 'glyph'
  const bar = figma.createRectangle()
  bar.resize(2, 7); bar.x = 11; bar.y = 10.5
  bar.name = 'glyph'
  const dot = figma.createRectangle()
  dot.resize(2, 2); dot.x = 11; dot.y = 7
  dot.name = 'glyph'
  for (const n of [ ring, bar, dot ]) {
    n.constraints = { horizontal: 'SCALE', vertical: 'SCALE' }
    c.appendChild(n)
  }
  for (const n of [ bar, dot ]) n.fills = [ { type: 'SOLID', color: { r: 0, g: 0, b: 0 } } ]
  parent.appendChild(c)
  return c
}

async function iconInstance (size, colorName) {
  const inst = iconComponent.createInstance()
  inst.rescale(size / 24)
  for (const child of inst.children) {
    if (child.type === 'ELLIPSE') child.strokes = [ await boundPaint(colorName) ]
    else child.fills = [ await boundPaint(colorName) ]
  }
  return inst
}

// ------------------------------------------------------------------ button

const textColorOf = design => (design === 'Outline' || design === 'Flat' ? 'color/brand/primary' : 'color/white')

async function buildButton ({ size, design, shape, state, round }) {
  const fs = VARIABLES[ `component/button/size/${ size }` ].value
  const lineH = Math.round(fs * EM_LINE * 100) / 100
  const fg = textColorOf(design)

  const c = figma.createComponent()
  c.name = round
    ? `Size=${ size }, Design=${ design }, State=${ state }`
    : `Size=${ size }, Design=${ design }, Shape=${ shape }, State=${ state }`
  c.layoutMode = 'HORIZONTAL'
  c.primaryAxisAlignItems = 'CENTER'
  c.counterAxisAlignItems = 'CENTER'
  c.primaryAxisSizingMode = 'AUTO'
  c.counterAxisSizingMode = 'AUTO'
  c.clipsContent = false

  if (round) {
    c.paddingLeft = c.paddingRight = c.paddingTop = c.paddingBottom = 0
    c.minWidth = c.minHeight = Math.round(fs * ROUND_EM * 100) / 100
  }
  else {
    c.minHeight = Math.round(fs * EM_MIN_HEIGHT * 100) / 100
    c.paddingLeft = c.paddingRight = 16
    c.paddingTop = c.paddingBottom = 4
    await bind(c, 'paddingLeft', 'component/button/padding-x')
    await bind(c, 'paddingRight', 'component/button/padding-x')
    await bind(c, 'paddingTop', 'component/button/padding-y')
    await bind(c, 'paddingBottom', 'component/button/padding-y')
    c.itemSpacing = 12
    await bind(c, 'itemSpacing', 'component/button/icon-gap')
  }

  // shape (QBtn.sass order: rectangle < push < rounded < round < square)
  let radius = [ 3, 'component/button/border-radius' ]
  if (design === 'Push') radius = [ 7, 'component/button/push-border-radius' ]
  if (shape === 'Rounded') radius = [ 28, 'component/button/rounded-border-radius' ]
  if (round) radius = [ c.minHeight / 2, null ]
  if (shape === 'Square') radius = [ 0, null ]
  await bindRadius(c, radius[ 1 ], radius[ 0 ])

  // design
  c.fills = design === 'Outline' || design === 'Flat' ? [] : [ await boundPaint('color/brand/primary') ]
  if (design === 'Outline') {
    c.strokes = [ await boundPaint(fg) ]
    c.strokeWeight = 1
    c.strokeAlign = 'INSIDE'
  }
  if (design === 'Push' && state !== 'Active') {
    c.strokes = [ { type: 'SOLID', color: { r: 0, g: 0, b: 0 }, opacity: 0.15 } ]
    c.strokeAlign = 'INSIDE'
    c.strokeTopWeight = c.strokeLeftWeight = c.strokeRightWeight = 0
    c.strokeBottomWeight = 3
  }
  if (design === 'Standard' || design === 'Push') {
    const level = design === 'Standard' && state === 'Active' ? 5 : 2
    await c.setEffectStyleIdAsync((await elevationStyle(level)).id)
  }

  // hover / focus / active overlay (.q-focus-helper)
  if (OVERLAY[ state ] !== undefined) {
    const o = figma.createRectangle()
    o.name = 'focus-helper'
    o.fills = [ await boundPaint(fg, OVERLAY[ state ]) ]
    c.appendChild(o)
    o.layoutPositioning = 'ABSOLUTE'
    o.constraints = { horizontal: 'STRETCH', vertical: 'STRETCH' }
    await bindRadius(o, radius[ 1 ], radius[ 0 ])
  }

  // content
  const iconSize = lineH
  const content = []
  const iconLeft = await iconInstance(iconSize, fg)
  iconLeft.name = round ? 'Icon' : 'Icon left'
  content.push(iconLeft)
  let label = null
  let iconRight = null
  if (!round) {
    label = figma.createText()
    label.name = 'Label'
    label.fontName = { family: 'Roboto', style: 'Medium' }
    label.characters = 'Label'
    label.textCase = 'UPPER'
    label.fontSize = fs
    label.lineHeight = { value: lineH, unit: 'PIXELS' }
    label.fills = [ await boundPaint(fg) ]
    await bind(label, 'fontSize', `component/button/size/${ size }`)
    await bind(label, 'fontFamily', 'font/family/base')
    content.push(label)
    iconRight = await iconInstance(iconSize, fg)
    iconRight.name = 'Icon right'
    iconRight.visible = false // "Icon right" property defaults to off
    content.push(iconRight)
  }
  for (const n of content) {
    c.appendChild(n)
    if (state === 'Loading') n.opacity = 0 // .q-btn__content--hidden keeps the width
  }

  if (state === 'Loading') {
    const s = figma.createEllipse()
    s.name = 'Spinner'
    s.resize(iconSize * 0.8, iconSize * 0.8) // QSpinner: r=20 in a 50 viewBox
    s.fills = []
    s.strokes = [ await boundPaint(fg) ]
    s.strokeWeight = iconSize * 0.1
    s.arcData = { startingAngle: 0, endingAngle: Math.PI * 1.5, innerRadius: 0 }
    c.appendChild(s)
    s.layoutPositioning = 'ABSOLUTE'
    s.x = (c.width - s.width) / 2
    s.y = (c.height - s.height) / 2
    s.constraints = { horizontal: 'CENTER', vertical: 'CENTER' }
  }
  if (state === 'Disabled') c.opacity = 0.7

  // focus-helper must span the final size
  const helper = c.findChild(n => n.name === 'focus-helper')
  if (helper !== null) {
    helper.x = 0; helper.y = 0
    helper.resize(c.width, c.height)
  }
  return c
}

// ------------------------------------------------------------- doc layout

async function text (parent, chars, { size = 12, style = 'Regular', x = 0, y = 0, color = 'color/palette/grey/8', width } = {}) {
  const t = figma.createText()
  t.fontName = { family: 'Roboto', style }
  t.characters = chars
  t.fontSize = size
  t.fills = [ await boundPaint(color) ]
  if (width !== undefined) {
    t.textAutoResize = 'HEIGHT'
    t.resize(width, t.height)
  }
  t.x = x; t.y = y
  parent.appendChild(t)
  return t
}

const KIT_PURPLE = { r: 0.59, g: 0.28, b: 1 }
function styleSet (set) {
  set.strokes = [ { type: 'SOLID', color: KIT_PURPLE } ]
  set.dashPattern = [ 4, 4 ]
  set.strokeWeight = 1
  set.cornerRadius = 8
  set.fills = []
}

// variants in a grid: columns × rows, with headers outside the set
async function layoutSet ({ frame, title, subtitle, columns, rows, build, top }) {
  const COL_W = 190
  const HEAD_W = 150
  const PAD = 24
  await text(frame, title, { size: 28, style: 'Bold', x: 0, y: top, color: 'color/palette/grey/10' })
  await text(frame, subtitle, { size: 13, x: 0, y: top + 42, width: 900 })

  const variants = []
  const rowHeights = []
  for (const row of rows) {
    const built = []
    for (const col of columns) built.push(await build({ ...row.props, ...col.props }))
    rowHeights.push(Math.max(...built.map(b => b.height)) + 28)
    variants.push(built)
  }

  const set = figma.combineAsVariants(variants.flat(), frame)
  set.name = title
  styleSet(set)

  let y = PAD
  variants.forEach((built, r) => {
    built.forEach((b, ci) => {
      b.x = PAD + ci * COL_W + (COL_W - b.width) / 2
      b.y = y + (rowHeights[ r ] - b.height) / 2
    })
    y += rowHeights[ r ]
  })
  set.resizeWithoutConstraints(PAD * 2 + columns.length * COL_W, y + PAD)
  const setTop = top + 130
  set.x = HEAD_W
  set.y = setTop

  // column headers (grouped) and row headers
  for (const [ ci, col ] of columns.entries()) {
    await text(frame, col.label, { size: 11, x: HEAD_W + PAD + ci * COL_W, y: setTop - 22, width: COL_W, color: 'color/palette/purple/6' })
    if (col.group !== undefined && (ci === 0 || columns[ ci - 1 ].group !== col.group)) {
      await text(frame, col.group, { size: 12, style: 'Medium', x: HEAD_W + PAD + ci * COL_W, y: setTop - 48, color: 'color/palette/purple/8' })
    }
  }
  y = setTop + PAD
  for (const [ r, row ] of rows.entries()) {
    await text(frame, row.label, { size: 11, x: 0, y: y + rowHeights[ r ] / 2 - 7, width: HEAD_W - 16, color: 'color/palette/purple/6' })
    y += rowHeights[ r ]
  }
  return set
}

async function addComponentProps (set, round) {
  const iconKey = set.addComponentProperty('Icon', 'INSTANCE_SWAP', iconComponent.id)
  if (round) {
    for (const v of set.children) v.findChild(n => n.name === 'Icon').componentPropertyReferences = { mainComponent: iconKey }
    return
  }
  const labelKey = set.addComponentProperty('Label', 'TEXT', 'Label')
  const leftKey = set.addComponentProperty('Icon left', 'BOOLEAN', true)
  const rightKey = set.addComponentProperty('Icon right', 'BOOLEAN', false)
  const rightIconKey = set.addComponentProperty('Icon right swap', 'INSTANCE_SWAP', iconComponent.id)
  for (const v of set.children) {
    v.findChild(n => n.name === 'Label').componentPropertyReferences = { characters: labelKey }
    v.findChild(n => n.name === 'Icon left').componentPropertyReferences = { visible: leftKey, mainComponent: iconKey }
    v.findChild(n => n.name === 'Icon right').componentPropertyReferences = { visible: rightKey, mainComponent: rightIconKey }
  }
}

// -------------------------------------------------------------------- main

async function main () {
  await figma.loadAllPagesAsync()
  for (const style of [ 'Regular', 'Medium', 'Bold' ]) await figma.loadFontAsync({ family: 'Roboto', style })
  await initVariables()

  // re-running replaces only the page this plugin created
  let page = figma.root.children.find(p => p.getPluginData(PAGE_MARK) === 'button')
  if (page === undefined) {
    page = figma.createPage()
    page.setPluginData(PAGE_MARK, 'button')
  }
  page.name = 'Button'
  for (const child of [ ...page.children ]) child.remove()
  await figma.setCurrentPageAsync(page)

  const frame = figma.createFrame()
  frame.name = 'Button'
  frame.fills = [ { type: 'SOLID', color: { r: 1, g: 1, b: 1 } } ]
  page.appendChild(frame)

  const assets = figma.createFrame()
  assets.name = 'Assets'
  assets.fills = []
  assets.resize(24, 24)
  page.appendChild(assets)
  iconComponent = placeholderIcon(assets)

  const sizeStateRows = SIZES.flatMap(size => STATES.map(state => ({ label: `${ size } · ${ state }`, props: { size, state } })))

  const buttonSet = await layoutSet({
    frame,
    top: 0,
    title: 'Button',
    subtitle: 'QBtn – Size × State (rows) by Shape × Design (columns). Colors, padding, radius, font size/family and shadows are bound to the Quasar variables and elevation styles. Change the color by re-binding the fill/stroke/text variable on an instance.',
    columns: SHAPES.flatMap(shape => DESIGNS.map(design => ({ label: design, group: `Shape: ${ shape }`, props: { shape, design } }))),
    rows: sizeStateRows,
    build: p => buildButton({ ...p, round: false })
  })
  await addComponentProps(buttonSet, false)

  const roundSet = await layoutSet({
    frame,
    top: buttonSet.y + buttonSet.height + 160,
    title: 'Button / Round',
    subtitle: 'QBtn round (icon only) – Size × State by Design.',
    columns: DESIGNS.map(design => ({ label: design, props: { design } })),
    rows: sizeStateRows,
    build: p => buildButton({ ...p, shape: 'Round', round: true })
  })
  await addComponentProps(roundSet, true)

  frame.resizeWithoutConstraints(buttonSet.x + buttonSet.width + 80, roundSet.y + roundSet.height + 80)
  frame.x = 0; frame.y = 0
  assets.x = frame.width + 200; assets.y = 0

  figma.viewport.scrollAndZoomIntoView([ frame ])
  const count = buttonSet.children.length + roundSet.children.length
  if (warnings.length > 0) console.warn(warnings.join('\n'))
  figma.closePlugin(`Button: ${ count } variants built${ warnings.length > 0 ? `, ${ warnings.length } warnings (see console)` : '' }`)
}

main().catch(e => {
  console.error(e)
  figma.closePlugin(`Error: ${ e.message }`)
})
