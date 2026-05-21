import { useState } from 'react'
import axios from 'axios'

function App() {

  const [text, setText] = useState('')
  const [result, setResult] = useState('')
  const [confidence, setConfidence] = useState('')
  const [newsType, setNewsType] = useState('')
  const [newsConfidence, setNewsConfidence] = useState('')

  const analyze = async () => {

    const response = await axios.post(
      'http://localhost:3001/analyze',
      {
        text: text
      }
    )

    setResult(response.data.sentiment)
    setConfidence(response.data.confidence)
  }

  const detectFakeNews = async () => {

    const response = await axios.post(
      'http://localhost:3001/fake-news',
      {
        text: text
      }
    )

    setNewsType(response.data.news_type)
    setNewsConfidence(response.data.confidence)

  }

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center">

      <div className="bg-white p-8 rounded-xl shadow-lg w-125">

        <h1 className="text-3xl font-bold text-center mb-6">
          AI Sentiment Analyzer
        </h1>

        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Enter text..."
          className="w-full border p-3 rounded-lg h-32 outline-none"
        />

        <button
          onClick={analyze}
          className="w-full bg-blue-600 text-white p-3 rounded-lg mt-4"
        >
          Analyze
        </button>
        <button
          onClick={detectFakeNews}
          className="w-full bg-green-600 text-white p-3 rounded-lg mt-3"
        >
          Detect Fake News
        </button>
        {result && (
          <div className="mt-6 text-center">

            <h2 className="text-xl font-semibold">
              Sentiment: {result}
            </h2>

            <p className="mt-2 text-gray-600">
              Confidence: {confidence}%
            </p>

          </div>
        )}

        {newsType && (
  <div className="mt-6 text-center">

    <h2 className="text-xl font-semibold">
      News: {newsType}
    </h2>

    <p className="mt-2 text-gray-600">
      Confidence: {newsConfidence}%
    </p>

  </div>
)}

      </div>

    </div>
  )
}

export default App