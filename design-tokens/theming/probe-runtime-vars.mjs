// Finds out which Quasar Sass variables can be driven by CSS custom
// properties at runtime: compiles the full Quasar CSS once per variable
// with `$name: var(--probe)` prepended (exactly how an app's
// src/css/quasar.variables.scss is injected) and classifies the result.
//
//   node design-tokens/theming/probe-runtime-vars.mjs
//
// Writes design-tokens/theming/runtime-vars.json, consumed by build.mjs.

import { createRequire } from 'node:module'
import { writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const here = dirname(fileURLToPath(import.meta.url))
const root = join(here, '../..')
const cssDir = join(root, 'ui/src/css')

function loadSassEmbedded () {
  for (const base of [ join(root, 'ui/package.json'), import.meta.url ]) {
    try { return createRequire(base)('sass-embedded') }
    catch {}
  }
  throw new Error('sass-embedded not found: run `pnpm install` (or set NODE_PATH)')
}
const sass = loadSassEmbedded()

const options = {
  syntax: 'indented',
  loadPaths: [ cssDir ],
  silenceDeprecations: [ 'import', 'global-builtin', 'color-functions', 'slash-div', 'mixed-decls' ],
  logger: sass.Logger.silent
}

const compiler = await sass.initAsyncCompiler()
const compile = prefix => compiler.compileStringAsync(`${ prefix }@import 'index'\n`, options)

// variable names straight from the module, so nothing is missed
let names
await compiler.compileStringAsync(
  "@use 'sass:meta'\n@use 'variables' as v\n$x: names(meta.module-variables(v))\n",
  {
    ...options,
    functions: {
      'names($m)': ([ m ]) => {
        names = [ ...m.contents.keys() ].map(k => k.text)
        return sass.sassNull
      }
    }
  }
)

const PROBE = 'var(--probe)'
const baseline = (await compile('')).css

async function probe (name) {
  try {
    const { css } = await compile(`$${ name }: ${ PROBE }\n`)
    const hits = css.split(PROBE).length - 1
    if (hits === 0) {
      // compiled, but the value never reaches the CSS (only feeds other
      // variables via maps/conditions, or the variable is unused)
      return { name, status: css === baseline ? 'unused' : 'indirect' }
    }
    // Sass falls back to string concatenation when math meets var():
    // "-var(--x)", "var(--x)1", "var(--x)10px" are invalid CSS
    // ("calc(a - var(--x))" keeps its spaces and stays valid)
    const broken = /(^|[\s:(,])-var\(--probe\)|var\(--probe\)[a-z%0-9(]/m.test(css)
    // custom properties are not allowed in media/container/supports queries
    const inQuery = /@(media|container|supports)[^{]*var\(--probe\)/.test(css)
    if (inQuery) return { name, status: 'compile-time', reason: 'used in a media query (var() is not allowed there)' }
    return { name, status: broken ? 'broken' : 'runtime', hits }
  }
  catch (e) {
    return { name, status: 'compile-time', reason: e.sassMessage ?? e.message }
  }
}

const results = []
const queue = [ ...names ]
const workers = Array.from({ length: 4 }, async () => {
  while (queue.length > 0) {
    const r = await probe(queue.shift())
    results.push(r)
    if (results.length % 50 === 0) console.log(`${ results.length }/${ names.length }`)
  }
})
await Promise.all(workers)
await compiler.dispose()

results.sort((a, b) => names.indexOf(a.name) - names.indexOf(b.name))
const summary = {}
for (const r of results) summary[ r.status ] = (summary[ r.status ] ?? 0) + 1
writeFileSync(join(here, 'runtime-vars.json'), JSON.stringify({ summary, results }, null, 1) + '\n')
console.log(summary)
