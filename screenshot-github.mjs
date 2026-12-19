import { mkdir, writeFile } from 'node:fs/promises'
import { dirname } from 'node:path'
import createClient from 'microlink.io'

const apiKey = process.env.MICROLINK_API_KEY

if (!apiKey) {
  throw new Error('MICROLINK_API_KEY is not set. Add it to .env.local before running this script.')
}

const microlink = createClient({ apiKey })

try {
  const screenshot = await microlink.screenshot('https://github.com/', {
    type: 'png',
  })

  const response = await fetch(screenshot.url)
  if (!response.ok) {
    throw new Error(`Could not download the screenshot asset: HTTP ${response.status}`)
  }

  const image = Buffer.from(await response.arrayBuffer())
  const outputPath = 'public/screenshots/github-homepage.png'

  await mkdir(dirname(outputPath), { recursive: true })
  await writeFile(outputPath, image)

  console.log(`Saved ${screenshot.type} screenshot (${image.length} bytes) to ${outputPath}`)
} catch (error) {
  const details = error instanceof Error ? error : new Error(String(error))
  const code = 'code' in details ? ` (${String(details.code)})` : ''
  console.error(`Microlink screenshot failed${code}: ${details.message}`)
  process.exitCode = 1
}
