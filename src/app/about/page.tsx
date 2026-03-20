export default function About() {
  return (
    <main className="min-h-screen pt-32 pb-20 px-6 bg-bg">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-4xl md:text-5xl font-black mb-8 text-white">Giới thiệu</h1>
        <div className="space-y-6 text-lg text-slate-400">
          <p>
            Đây là dự án Next.js 14 được khởi tạo thủ công với cấu trúc thư mục <code className="text-indigo-400 bg-indigo-400/10 px-2 py-1 rounded">src/</code> và <code className="text-indigo-400 bg-indigo-400/10 px-2 py-1 rounded">app/</code> router.
          </p>
          <div className="p-8 rounded-3xl bg-slate-900/50 border border-slate-800">
            <h2 className="text-xl font-bold text-slate-100 mb-4 flex items-center gap-2">
              <span className="text-indigo-500">◈</span> Danh sách công nghệ sử dụng:
            </h2>
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {[
                "Next.js 14 (App Router)",
                "Tailwind CSS 3.4+",
                "TypeScript 5+",
                "PostCSS 8+",
                "ESLint 8+",
                "Google Fonts (Inter)",
              ].map((tech) => (
                <li key={tech} className="flex items-center gap-3 text-slate-300">
                  <div className="w-1.5 h-1.5 rounded-full bg-indigo-500" />
                  {tech}
                </li>
              ))}
            </ul>
          </div>
          <p>
            Giao diện này hoàn toàn sử dụng các utility classes của Tailwind để tối ưu hóa kích thước CSS bundle và tăng tốc độ phát triển.
          </p>
          <div className="pt-8">
            <Link href="/" className="text-indigo-400 font-bold hover:underline">
              ← Quay lại trang chủ
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}

import Link from "next/link";
