import { MessageSquare, ThumbsUp, Eye } from 'lucide-react';

const Community = () => {
    // Mock Data for Preview
    const posts = Array.from({ length: 5 }).map((_, i) => ({
        id: i,
        category: i % 2 === 0 ? '자유게시판' : '정보공유',
        title: i % 2 === 0 ? '선생님들, 이번 추석 행사 어떻게 준비하시나요?' : '2026년 보육교사 호봉표 공유합니다.',
        author: '해바라기쌤',
        date: '2026.01.15',
        views: Math.floor(Math.random() * 500),
        likes: Math.floor(Math.random() * 50),
    }));

    return (
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <div className="text-center mb-12">
                <span className="text-accent-600 font-bold tracking-wider text-sm uppercase mb-2 block">Community</span>
                <h1 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">선생님들의 이야기</h1>
                <p className="text-slate-500 max-w-2xl mx-auto">
                    일하는 고민부터 소소한 일상까지, 동료 선생님들과 자유롭게 소통해보세요.
                </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
                {/* Sidebar */}
                <div className="lg:col-span-1 space-y-6">
                    <button className="w-full py-3 px-4 bg-primary-600 hover:bg-primary-700 text-white rounded-xl font-bold shadow-md shadow-primary-500/20 transition-all active:scale-95">
                        글쓰기
                    </button>

                    <nav className="bg-white rounded-2xl border border-slate-100 p-2 shadow-sm">
                        {['전체글', '자유게시판', '정보공유', '구인구직', '홍보마당'].map((item, idx) => (
                            <button key={item} className={`w-full text-left px-4 py-3 rounded-xl text-sm font-medium transition-colors ${idx === 0 ? 'bg-primary-50 text-primary-700' : 'text-slate-600 hover:bg-slate-50'}`}>
                                {item}
                            </button>
                        ))}
                    </nav>
                </div>

                {/* Main Feed */}
                <div className="lg:col-span-3 space-y-4">
                    {posts.map(post => (
                        <div key={post.id} className="bg-white p-6 rounded-2xl border border-slate-100 hover:border-primary-200 hover:shadow-lg hover:shadow-primary-900/5 transition-all cursor-pointer group">
                            <div className="flex items-center gap-2 mb-2">
                                <span className="px-2 py-1 rounded-md bg-slate-100 text-slate-600 text-xs font-bold">{post.category}</span>
                                <span className="text-slate-400 text-xs">{post.date}</span>
                            </div>
                            <h3 className="text-lg font-bold text-slate-900 group-hover:text-primary-600 transition-colors mb-4">{post.title}</h3>

                            <div className="flex items-center justify-between text-sm text-slate-400">
                                <span className="font-medium text-slate-500">{post.author}</span>
                                <div className="flex items-center gap-4">
                                    <span className="flex items-center gap-1"><Eye className="w-4 h-4" /> {post.views}</span>
                                    <span className="flex items-center gap-1"><ThumbsUp className="w-4 h-4" /> {post.likes}</span>
                                    <span className="flex items-center gap-1"><MessageSquare className="w-4 h-4" /> {Math.floor(Math.random() * 10)}</span>
                                </div>
                            </div>
                        </div>
                    ))}

                    {/* Pagination Placeholder */}
                    <div className="flex justify-center mt-8 pt-8 border-t border-slate-100 gap-2">
                        {[1, 2, 3, 4, 5].map(page => (
                            <button key={page} className={`w-10 h-10 rounded-xl flex items-center justify-center text-sm font-bold transition-colors ${page === 1 ? 'bg-primary-600 text-white' : 'text-slate-500 hover:bg-slate-100'}`}>
                                {page}
                            </button>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Community;
