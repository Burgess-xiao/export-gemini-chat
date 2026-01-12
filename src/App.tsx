import { useState } from 'react'
import './App.css'

function App() {
  const [url, setUrl] = useState('https://biz-discoveryengine.googleapis.com/v1alpha/locations/global/widgetGetSession')
  const [cookie, setCookie] = useState('')
  const [userAgent, setUserAgent] = useState('Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/143.0.0.0 Safari/537.36')
  const [loading, setLoading] = useState(false)
  const [response, setResponse] = useState<string | null>(null)

  const handleSendRequest = async () => {
    if (!url.trim()) {
      alert('请输入网址')
      return
    }

    setLoading(true)
    setResponse(null)

    try {
      const headers: HeadersInit = {}
      
      if (cookie.trim()) {
        headers['Cookie'] = cookie.trim()
      }
      
      if (userAgent.trim()) {
        headers['User-Agent'] = userAgent.trim()
      }

      headers['Authorization'] = 'Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCIsImtpZCI6IldBQS5BY2c4ZXVGVzJ5dHhiR2xXaVpFZHN6ci1DOW5RNEdILXJRX0EyN2pwRGNodkY1dFhuNFFVR2FwT1ZHWFVhZkJ4dllGZ3h2OUUxRjEtRENaMkgyN2pfMjBteGZNZ3YwZ3lLWGxmeVBKMXN6R2traTB6MHBEdmx5SHZMVGVoSEM1LWU3Yjd3TnJWYlVsVnowTG90clZpQTZPMlBqWHE0ME4wZXdTRjJhYVFlZTA3WWZXTUVyb1R5amVIRVhFZ04yZVdXY0p6aEpZSWh3WURhcVVqb2RqMVVzTGFzX1ZENHVhaHZhRGVFOF94TFc3M1N6b3NNMXdWakw5aHlobGFFQWNDOEN6aHlreGhQX1U3ZGRxbGJDQWItWklMZDVmZGgxcmZTT2szTWZTWk9fSkRBRnUtc2hYbFQwZkt1bG9neGdTWkpJRTBWUUVhdE1pZmxYS2Y5UU53dFRzeHowWlVBZGFhX0RqVmd1OGxSd0V2ZG81LW82MXEyTVVPVnZyaXlsVHJVenNBQ1RIV0wzUkdfMjVMbWxRYmhXTDBnbFBLdTV0OTJvaTMtQ0ZiMDZMMXVFQU16Y3ZWM3NLeEpQRUhwMVEzTmZ4WHNWSlRLU2p6c3VqU1pqVHQ4TW5oWmhZQURNOXNlMmIxQVEybk90Rk43RTdocnhMaVg5OCJ9.eyJpc3MiOiJodHRwczovL2J1c2luZXNzLmdlbWluaS5nb29nbGUiLCJhdWQiOiJodHRwczovL2Jpei1kaXNjb3ZlcnllbmdpbmUuZ29vZ2xlYXBpcy5jb20iLCJzdWIiOiJjc2VzaWR4LzM5Mzk0MzczNCIsImlhdCI6MTc2ODE4NzgwOSwiZXhwIjoxNzY4MTg4MTA5LCJuYmYiOjE3NjgxODc4MDl9.zbLwWz0K2tCalHembwQ1RRGJSTJ0t4TaMUHY7_or-ls'
      headers['Sec-Fetch-Mode'] = 'cors';
      headers['Sec-Fetch-Site'] = 'cross-site'

      const res = await fetch(url.trim(), {
        method: 'POST',
        headers,
      })

      const text = await res.text()
      setResponse(`状态码: ${res.status}\n\n响应内容:\n${text}`)
    } catch (error) {
      setResponse(`错误: ${error instanceof Error ? error.message : String(error)}`)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="app-container">
      <div className="form-container">
        <div className="form-row">
          <label className="form-label">网址：</label>
          <input
            type="text"
            className="form-input"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            placeholder="请输入网址（如：https://example.com）"
          />
        </div>

        <div className="form-row">
          <label className="form-label">Cookie：</label>
          <input
            type="text"
            className="form-input"
            value={cookie}
            onChange={(e) => setCookie(e.target.value)}
            placeholder="请输入 Cookie"
          />
        </div>

        <div className="form-row">
          <label className="form-label">User-Agent：</label>
          <input
            type="text"
            className="form-input"
            value={userAgent}
            onChange={(e) => setUserAgent(e.target.value)}
            placeholder="请输入 User-Agent"
          />
        </div>

        <div className="form-row">
          <button
            className="submit-button"
            onClick={handleSendRequest}
            disabled={loading}
          >
            {loading ? '发送中...' : '发送请求'}
          </button>
        </div>

        {response && (
          <div className="response-container">
            <h3>响应结果：</h3>
            <pre className="response-text">{response}</pre>
          </div>
        )}
      </div>
    </div>
  )
}

export default App
