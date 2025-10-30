import 'dotenv/config'
import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'
import { createRequire } from 'module'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

const require = createRequire(import.meta.url)

const pnpmModulesDir = path.resolve(__dirname, '../node_modules/.pnpm')
const pgSubdir = fs.readdirSync(pnpmModulesDir).find((entry) => entry.startsWith('pg@'))

let Pool

if (pgSubdir) {
  const pgPath = path.join(pnpmModulesDir, pgSubdir, 'node_modules', 'pg')
  ;({ Pool } = require(pgPath))
} else {
  ;({ Pool } = require('pg'))
}

const { DATABASE_URI } = process.env

if (!DATABASE_URI) {
  console.error('DATABASE_URI env var not set')
  process.exit(1)
}

const pool = new Pool({
  connectionString: DATABASE_URI,
})

const tables = [
  {
    child: '_pages_blocks_card_links_cards',
    parent: '_pages_blocks_card_links',
    label: 'live',
  },
  {
    child: '_pages_v_blocks_card_links_cards',
    parent: '_pages_v_blocks_card_links',
    label: 'version',
  },
]

try {
  for (const { child, parent, label } of tables) {
    const orphanSelectQuery = `
      SELECT c.*
      FROM "${child}" c
      LEFT JOIN "${parent}" p ON c._parent_id = p.id
      WHERE p.id IS NULL
    `

    const orphanDeleteQuery = `
      DELETE FROM "${child}"
      WHERE _parent_id NOT IN (SELECT id FROM "${parent}")
    `

    try {
      const { rows: orphans } = await pool.query(orphanSelectQuery)

      if (orphans.length === 0) {
        console.log(`No orphaned card link ${label} rows found.`)
        continue
      }

      console.log(`Found ${orphans.length} orphaned card link ${label} row(s). Cleaning up...`)
      const { rowCount } = await pool.query(orphanDeleteQuery)
      console.log(`Deleted ${rowCount} orphaned card link ${label} row(s).`)
    } catch (error) {
      if (error?.code === '42P01') {
        console.log(`Table "${child}" or "${parent}" not found. Skipping.`)
        continue
      }
      throw error
    }
  }
} finally {
  await pool.end()
}
