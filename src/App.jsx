import { useState } from 'react'

function App() {
  const [count, setCount] = useState(0)

  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-50 p-6">
      <div className="text-center">
        <h1 className="text-4xl font-bold text-slate-900">baewha</h1>
        <p className="mt-3 text-slate-600">
          React + Vite + Tailwind CSS 환경이 준비되었습니다.
           조재은이 만든 웹입니다.
        </p>
        <p className="mt-3 text-slate-600">
          안녕하세요 !
        </p>
        <button
          type="button"
          onClick={() => setCount((c) => c + 1)}
          className="mt-6 cursor-pointer rounded-lg bg-blue-600 px-5 py-2.5 font-medium text-white hover:bg-blue-700 active:bg-blue-800"
        >
          클릭 횟수: {count}
        </button>
      </div>
    </main>
  )
}

export default App
