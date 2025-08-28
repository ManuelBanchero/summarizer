/* global chrome */

import { useEffect, useState } from 'react'
import ReactMarkdown from "react-markdown"
import '../public/app.css'

function App() {
    const [summarize, setSummarize] = useState('')
    const [url, setUrl] = useState('')
    const [error, setError] = useState(null)
    const [isLoading, setIsLoading] = useState(false)

    async function getCurrentTab() {
        let queryOptions = { active: true, lastFocusedWindow: true}
        setIsLoading(true)
        try {
            let [tab] = await chrome.tabs.query(queryOptions)
            return tab
        } catch(error) {
            console.error('Unexpected error ocurred trying to get user url: ', error.message)
            setError(error.message)
        } finally {
            setIsLoading(false)
        }
    }

    async function getSummarize() {
        try {
            setIsLoading(true)
            const res = await fetch("http://localhost:8000/summarize", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ url })
            });

            if (!res.ok) {
                const text = await res.text()
                throw new Error(`HTTP ${res.status}: ${text}`)
            }

            const { textSummarized } = await res.json()
            setSummarize(textSummarized)
            console.log("Resumen:", textSummarized)

        } catch (err) {
            console.error("Error en fetch desde popup:", err)
            setError(err.message)

        } finally {
            setIsLoading(false)
        }
    }

    useEffect(() => {
        async function getUrl() {
            const currentTab = await getCurrentTab()
            if (currentTab?.url) {
                setUrl(currentTab.url)
            }
        }
        getUrl()
    }, [])

    return (
        <div className='container'>
            <h1>Summarizer</h1>
            {   summarize 
                    ? <p className='result'><ReactMarkdown>{summarize}</ReactMarkdown></p>
                    : <button 
                        onClick={getSummarize}
                        disabled={!url}
                        >{isLoading ? 'Running' : 'Run'}</button> 
            }
            { error && error }
        </div>
    )
}

export default App