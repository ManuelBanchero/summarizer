import express from 'express'
import cors from 'cors'
import { extract } from '@extractus/article-extractor'
import * as cheerio from 'cheerio'
import { summarize } from './summarizer.js'

const PORT = 8000
const app = express()

app.use(cors())
app.use(express.json())

app.post(('/summarize'), async (req, res) => {
    const { url } = req.body
    try {
        const scrap = await extract(url)
        const content = scrap?.content || 'Could not get any content'
        const title = scrap?.title || ''
        const text = cheerio.load(content).text()
        const fullText = `${title}\n${text}`

        const MAX_LENGTH = 15000
        const safeText = fullText.slice(0, MAX_LENGTH)

        const textSummarized = await summarize(safeText)

        res.json({ textSummarized })

    } catch(error) {
        console.error('An error has ocurred trying to summarize the URL: ', error)
        return res.json({ error })
    }
})

app.listen(PORT, () => console.log(`🚀 Server running on PORT ${PORT}`))