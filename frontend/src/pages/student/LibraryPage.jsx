import { useEffect, useState } from 'react'
import { Search, Download, ExternalLink } from 'lucide-react'
import { bookService } from '../../services/api'
import { Card, Spinner, Badge } from '../../components/ui'

const CATS = ['all','html','css','bootstrap','javascript','general']
const CAT_COLORS = { html:'#E44D26', css:'#264DE4', bootstrap:'#7952B3', javascript:'#B8A000', general:'#64748B' }
const CAT_BG     = { html:'#FFF4F0', css:'#EEF0FF', bootstrap:'#F5F0FF', javascript:'#FFFDE8', general:'#F8FAFC' }
const EMOJIS     = { html:'📖', css:'🎨', bootstrap:'🅱️', javascript:'⚡', general:'📚' }

export default function LibraryPage() {
  const [books,   setBooks]   = useState([])
  const [loading, setLoading] = useState(true)
  const [cat,     setCat]     = useState('all')
  const [search,  setSearch]  = useState('')

  useEffect(() => {
    bookService.getAll({ category: cat, search })
      .then(r => setBooks(r.data.data))
      .catch(console.error)
      .finally(() => setLoading(false))
  }, [cat, search])

  return (
    <div>
      <div className="mb-6">
        <h1 className="font-display font-bold text-2xl text-slate-900 mb-1">My Library</h1>
        <p className="text-slate-500 text-sm">Download and study your PDF books.</p>
      </div>

      {/* Search */}
      <div className="relative mb-4 max-w-md">
        <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
        <input
          value={search}
          onChange={e => setSearch(e.target.value)}
          placeholder="Search books..."
          className="w-full pl-9 pr-4 py-2.5 rounded-xl border border-slate-200 bg-white text-sm outline-none focus:border-orange-400 focus:ring-2 focus:ring-orange-100"
        />
      </div>

      {/* Category filter */}
      <div className="flex gap-2 flex-wrap mb-6">
        {CATS.map(c => (
          <button key={c} onClick={() => setCat(c)}
            className="px-4 py-1.5 rounded-full text-xs font-bold capitalize transition-all border"
            style={cat === c
              ? { background: '#FF7A00', color: '#fff', borderColor: '#FF7A00' }
              : { background: '#fff', color: '#64748B', borderColor: '#E2E8F0' }
            }>
            {c}
          </button>
        ))}
      </div>

      {loading ? (
        <div className="flex items-center justify-center h-48"><Spinner size={32} /></div>
      ) : (
        <div className="grid grid-cols-3 gap-4">
          {books.length === 0 && (
            <p className="col-span-3 text-center text-slate-400 text-sm py-12">No books found.</p>
          )}
          {books.map(book => {
            const color = CAT_COLORS[book.category] || '#64748B'
            const bg    = CAT_BG[book.category]     || '#F8FAFC'
            const emoji = EMOJIS[book.category]     || '📄'
            return (
              <Card key={book.id} hover className="overflow-hidden">
                {/* Cover */}
                <div className="h-28 flex items-center justify-center text-4xl"
                  style={{ background: bg }}>
                  {emoji}
                </div>
                <div className="p-4">
                  <div className="flex items-start justify-between gap-2 mb-1">
                    <h3 className="font-semibold text-sm text-slate-900 leading-tight">{book.title}</h3>
                    <Badge color={color}>{book.category}</Badge>
                  </div>
                  <p className="text-xs text-slate-400 mb-3 leading-relaxed line-clamp-2">{book.description}</p>
                  <div className="flex items-center gap-2 text-xs text-slate-400 mb-3">
                    <span>{book.pages} pages</span>
                    {book.file_size && <><span>·</span><span>{book.file_size}</span></>}
                  </div>
                  <div className="flex gap-2">
                    <button className="flex-1 flex items-center justify-center gap-1.5 py-2 rounded-xl text-xs font-bold text-white transition-all"
                      style={{ background: color }}>
                      <ExternalLink size={12} /> Open
                    </button>
                    <button className="flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl text-xs font-medium border border-slate-200 text-slate-600 hover:bg-slate-50 transition-all">
                      <Download size={12} />
                    </button>
                  </div>
                </div>
              </Card>
            )
          })}
        </div>
      )}
    </div>
  )
}
