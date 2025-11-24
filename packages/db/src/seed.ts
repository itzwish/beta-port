import { consola } from 'consola'

import { db } from './db'

const main = async () => {
  try {
    consola.success('No data to seed - blog posts have been removed!')
  } catch (error) {
    consola.error('Error inserting data:\n', error)
  } finally {
    await db.$client.end()
  }
}

await main()
