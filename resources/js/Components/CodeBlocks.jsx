import { useRef, useEffect, useState } from 'react'
import hljs from 'highlight.js'
import 'highlight.js/styles/vs2015.css' // Ganti dengan tema lain jika mau

export default function CodeBlock({ code, language = 'javascript' }) {
    const codeRef = useRef(null)
    const [copied, setCopied] = useState(false)

    useEffect(() => {
        hljs.highlightElement(codeRef.current)
    }, [code, language])

    const handleCopy = async () => {
        await navigator.clipboard.writeText(code)
        setCopied(true)
        setTimeout(() => setCopied(false), 3000)
    }

    return (
        <div className="relative group bg-[#1e1e1e] rounded-md overflow-hidden">
            <div className="w-full h-[2.5rem] bg-gray-700 content-center ps-5">
                <h5 className='italic text-gray-50 text-[14px]'>{language}</h5>
            </div>
            <button
                onClick={handleCopy}
                className="absolute top-2 right-2 text-xs text-white bg-gray-600 hover:bg-gray-500 px-2 py-1 rounded z-10 transition"
            >
                {copied ? '✅ Copied!' : '📋 Copy'}
            </button>

            <pre className="m-0 p-2 overflow-auto text-sm">
                <code ref={codeRef} className={`language-${language} -mt-[20px]`}>
                {code}
                </code>
            </pre>
        </div>
    )
}