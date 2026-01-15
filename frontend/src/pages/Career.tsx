import { Award, TrendingUp, ArrowRight } from 'lucide-react';

const Career = () => {
    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
                <div>
                    <span className="text-accent-600 font-bold tracking-wider text-sm uppercase mb-2 block">Career Center</span>
                    <h1 className="text-3xl md:text-4xl font-bold text-slate-900">커리어 성장 가이드</h1>
                </div>
                <p className="text-slate-500 max-w-md text-right md:text-left">
                    성공적인 커리어를 위한 꿀팁과 최신 교육 트렌드를 만나보세요.
                </p>
            </div>

            {/* Featured Section */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
                <div className="md:col-span-2 bg-gradient-to-br from-primary-600 to-primary-800 rounded-3xl p-8 text-white flex flex-col justify-end min-h-[300px] relative overflow-hidden group cursor-pointer">
                    <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -mr-16 -mt-16 blur-2xl transition-transform group-hover:scale-110" />

                    <span className="relative inline-flex items-center gap-2 bg-white/20 backdrop-blur-md px-3 py-1 rounded-full text-xs font-bold mb-4 w-fit">
                        <Award className="w-3 h-3" /> BEST 콘텐츠
                    </span>
                    <h2 className="relative text-2xl md:text-3xl font-bold mb-2 leading-tight">
                        2026년 국공립 어린이집<br />면접 합격 필승전략
                    </h2>
                    <p className="relative text-primary-100 mb-6 max-w-lg">원장님이 선호하는 자기소개서 작성법부터 모의 면접 질문 리스트까지, 합격을 위한 모든 것을 공개합니다.</p>

                    <div className="relative flex items-center font-bold text-sm">
                        지금 읽어보기 <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                    </div>
                </div>

                <div className="bg-slate-50 rounded-3xl p-8 border border-slate-100 flex flex-col min-h-[300px] group cursor-pointer hover:border-accent-200 transition-colors">
                    <div className="w-12 h-12 bg-white rounded-2xl shadow-sm flex items-center justify-center text-accent-500 mb-auto">
                        <TrendingUp className="w-6 h-6" />
                    </div>
                    <h3 className="text-xl font-bold text-slate-900 mb-2">이달의 급여 가이드</h3>
                    <p className="text-slate-500 text-sm mb-4">2026년 보육교사 호봉표가 발표되었습니다. 내 경력에 맞는 급여를 확인해보세요.</p>
                    <div className="flex items-center font-bold text-sm text-slate-900 group-hover:text-accent-600 transition-colors">
                        자세히 보기 <ArrowRight className="w-4 h-4 ml-2" />
                    </div>
                </div>
            </div>

            {/* Article Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {[
                    '초임 교사를 위한 학부모 상담 꿀팁',
                    '평가제 준비, 이것만 알면 끝!',
                    '나에게 맞는 어린이집 고르는 법',
                    '보육교사 자격증 승급 교육 일정 안내'
                ].map((title, i) => (
                    <div key={i} className="group cursor-pointer">
                        <div className="aspect-[4/3] bg-slate-100 rounded-2xl mb-4 overflow-hidden relative">
                            {/* Placeholder generic pattern */}
                            <div className={`absolute inset-0 bg-gradient-to-br ${['from-orange-100 to-orange-50', 'from-blue-100 to-blue-50', 'from-purple-100 to-purple-50', 'from-green-100 to-green-50'][i]} opacity-50 group-hover:scale-105 transition-transform duration-500`}></div>
                            <div className="absolute top-4 left-4">
                                <span className="bg-white/90 backdrop-blur-sm px-2 py-1 rounded-md text-[10px] font-bold text-slate-500">CATEGORY</span>
                            </div>
                        </div>
                        <h4 className="font-bold text-slate-900 text-lg leading-snug mb-2 group-hover:text-primary-600 transition-colors">
                            {title}
                        </h4>
                        <span className="text-sm text-slate-400">2026.01.12</span>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Career;
